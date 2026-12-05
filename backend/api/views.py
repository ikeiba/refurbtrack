from rest_framework import viewsets, generics, permissions
from rest_framework.response import Response
from django.db.models import Prefetch
from django.utils import timezone
from datetime import timedelta
# Añade F para comparar columnas
from django.db.models import F 

from django.shortcuts import get_object_or_404, redirect
from django.views.decorators.http import require_GET

# Para el unsuscribe seguro
from django.core.signing import TimestampSigner, BadSignature, SignatureExpired
from rest_framework.views import APIView
from rest_framework import status

from rest_framework.decorators import api_view, permission_classes


from .models import Alert, Product, Spec, Offer, PriceHistory, Subscriber, Offer, ClickEvent, Market, ProductMarketStats, SpecMarketStats
from .serializers import (
    AlertSerializer,
    ProductListSerializer, 
    ProductDetailSerializer, 
    PriceHistorySerializer,
    HistoricalLowOfferSerializer, 
    UserRegistrationSerializer,
    ContactMessageSerializer,
    SearchLogSerializer,
)
from . import i18n
from .services import send_contact_email, build_model_hub, get_featured_history, market_offer_q, market_language, email_template, build_outbound_url, record_click, record_search
from .throttles import SearchLogThrottle
from .bot_detection import is_bot_user_agent

from django.contrib.auth.tokens import default_token_generator
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.utils.encoding import force_bytes, force_str
from django.contrib.auth import get_user_model

from django.contrib.auth.models import User
from rest_framework.permissions import AllowAny

from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.conf import settings

from django.http import JsonResponse
from django.db import connection

from google.oauth2 import id_token
from google.auth.transport import requests
from rest_framework_simplejwt.tokens import RefreshToken # Ajusta esto si no usas SimpleJWT
import os


# --- 1. VIEWSET PRINCIPAL (Catálogo) ---

def resolve_market(request):
    """
    Resuelve el Market a partir de los query params `?market=ES|UK` o
    `?locale=es-es|en-gb`. Fallback al mercado ES (sembrándolo si no existe).
    """
    code = request.query_params.get('market')
    locale = request.query_params.get('locale')

    market = None
    if code:
        market = Market.objects.filter(code__iexact=code).first()
    if market is None and locale:
        market = Market.objects.filter(locale__iexact=locale).first()
    if market is None:
        market = Market.objects.filter(code='ES').first()
    if market is None:
        market = Market.seed().get('ES')
    return market


def resolve_market_from_request(request):
    """
    Resuelve el Market a partir de `market`/`locale` presentes en el body o en
    los query params (fallback ES). Para endpoints POST como el reset de
    contraseña, donde el locale llega en el body.
    """
    code = request.data.get('market') or request.query_params.get('market')
    locale = request.data.get('locale') or request.query_params.get('locale')

    market = None
    if code:
        market = Market.objects.filter(code__iexact=code).first()
    if market is None and locale:
        market = Market.objects.filter(locale__iexact=locale).first()
    if market is None:
        market = Market.objects.filter(code='ES').first()
    if market is None:
        market = Market.seed().get('ES')
    return market


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Maneja el listado de productos (Home) y el detalle (Configurador).
    """
    # Queryset base (se sobrescribe abajo para optimizar)
    queryset = Product.objects.all()

    def get_market(self):
        return resolve_market(self.request)

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['market'] = self.get_market()
        return context

    def get_serializer_class(self):
        """
        ¡Polimorfismo! 
        Usamos un serializer ligero para listar y uno pesado para el detalle.
        """
        if self.action == 'retrieve':
            return ProductDetailSerializer
        return ProductListSerializer

    def get_queryset(self):
        """
        Optimización de Consultas (Solving N+1 Problem), con prefetch de
        ofertas y caches de stats filtradas por mercado.
        """
        market = self.get_market()
        # AÑADIMOS EL .order_by('id') AQUÍ
        # Si prefieres que salgan de más nuevo a más viejo, cámbialo por '-id'
        queryset = Product.objects.all().order_by('id')

        offers_qs = Offer.objects.filter(market_offer_q(market))
        specs_qs = Spec.objects.prefetch_related(
            Prefetch('offers', queryset=offers_qs),
            Prefetch('market_stats', queryset=SpecMarketStats.objects.filter(market=market)),
        )

        if self.action == 'retrieve':
            # Si estamos viendo el detalle, necesitamos traer TODO el árbol de golpe.
            queryset = queryset.prefetch_related(
                Prefetch('specs', queryset=specs_qs),
                Prefetch('market_stats', queryset=ProductMarketStats.objects.filter(market=market)),
            )
        else:
            # Para el listado, traemos las specs (con sus stats de mercado) para
            # evitar N+1 al calcular default_spec_slug, available_colors, etc.
            queryset = queryset.prefetch_related(
                Prefetch('specs', queryset=specs_qs),
                Prefetch('market_stats', queryset=ProductMarketStats.objects.filter(market=market)),
            )

        return queryset

# --- 2. VISTA DE HISTÓRICO (Gráfica) ---
class OfferHistoryView(generics.ListAPIView):
    """
    Endpoint específico para la gráfica de precios.
    URL esperada: /api/offers/{id}/history/?days=30
    """
    serializer_class = PriceHistorySerializer

    def get_queryset(self):
        # 1. Capturamos el ID de la oferta desde la URL
        offer_id = self.kwargs['pk']
        
        # 2. Capturamos el parámetro ?days=30 (opcional)
        days = self.request.query_params.get('days', None)

        # 3. Filtramos
        queryset = PriceHistory.objects.filter(offer_id=offer_id).order_by('timestamp')

        if days:
            try:
                days_int = int(days)
                start_date = timezone.now() - timedelta(days=days_int)
                queryset = queryset.filter(timestamp__gte=start_date)
            except ValueError:
                pass # Si pasan basura en ?days, ignoramos el filtro

        return queryset
    

# CAMBIO IMPORTANTE: Usamos ListCreateAPIView en lugar de CreateAPIView
class AlertListCreateView(generics.ListCreateAPIView):
    serializer_class = AlertSerializer
    # Mantenemos AllowAny para que el POST funcione desde el modal (invitados)
    # PERO filtramos en get_queryset quién ve qué.
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        """
        Lógica de seguridad:
        - Si hay usuario logueado -> Devuelve SUS alertas.
        - Si es anónimo -> Devuelve lista vacía (pero no falla, devuelve []).
        """
        user = self.request.user
        if user.is_authenticated:
            return Alert.objects.filter(
                subscriber__email=user.email
            ).select_related(
                'product__category', 'product__brand'
            ).prefetch_related(
                'product__specs'
            ).order_by('-id')
        
        # Si es GET y no está logueado, devolvemos nada
        return Alert.objects.none()


# --- NUEVA CLASE PARA EL CARRUSEL (Estilo Class-Based) ---
class HistoricalLowOffersView(generics.ListAPIView):
    """
    Devuelve las ofertas 'TOP' (Deal Score >= 90) detectadas en las últimas 24 horas.
    """
    serializer_class = HistoricalLowOfferSerializer

    def get_market(self):
        return resolve_market(self.request)

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['market'] = self.get_market()
        return context

    def get_queryset(self):
        market = self.get_market()
        # 1. Calculamos el momento de corte (hace 24 horas)
        time_threshold = timezone.now() - timedelta(hours=24)

        return Offer.objects.filter(
            # CONDICIÓN 1: Calidad del chollo (0-100)
            deal_score__gte=90, 
            
            # CONDICIÓN 2: Frescura (actualizado hoy)
            last_updated__gte=time_threshold,
            
            # Seguridad extra: que tenga precio
            current_price__isnull=False 
        ).filter(
            market_offer_q(market)
        ).select_related(
            'spec', 'spec__product'
        ).order_by('?'
            #'-deal_score' # Primero los de mayor puntuación (100, 99...)
            #'current_price' # En caso de empate, el más barato primero
        )[:15] # Limitamos a 15 para el carrusel
    

#? TAMBIEN SE PODRIA HACER CON VIEWSET (FUNCTION BASED VIEW)
'''
@api_view(['GET'])
def get_historical_low_offers(request):
    # LÓGICA: Dame ofertas donde el precio actual sea <= al mínimo de 30 días
    # Usamos select_related para traer los datos del Producto y Spec de una sola vez (optimización SQL)
    offers = Offer.objects.filter(
        current_price__lte=F('min_price_30d'),
        current_price__isnull=False
    ).select_related('spec', 'spec__product').order_by('deal_score', 'current_price')[:15] # Top 15 mejores

    data = []
    for offer in offers:
        product = offer.spec.product
        
        # Lógica de imagen: Preferimos la de la Spec, si no, la del Producto
        image_url = None
        if offer.spec.image:
            image_url = request.build_absolute_uri(offer.spec.image.url)
        elif product.image:
            image_url = request.build_absolute_uri(product.image.url)

        data.append({
            'id': offer.id,
            'product_id': product.id, # Para el link
            'name': product.name,
            'storage': offer.spec.storage,
            'color': offer.spec.color,
            'condition': offer.get_condition_display(), # Convierte 'Fair' en 'Correcto' si usas choices
            'battery_new': offer.battery_new,
            'current_price': offer.current_price,
            'old_price': offer.max_price_30d, # Usamos el máximo del mes como referencia de "antes"
            'image': image_url,
        })

    return Response(data)

'''

class UserRegistrationView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserRegistrationSerializer
    permission_classes = [AllowAny] # Cualquiera puede registrarse sin estar logueado

class AlertDetailView(generics.RetrieveDestroyAPIView):
    serializer_class = AlertSerializer
    # Solo usuarios logueados pueden borrar
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        """
        Seguridad: Filtramos para que un usuario solo pueda 
        acceder o borrar alertas vinculadas a su email.
        """
        return Alert.objects.filter(
            subscriber__email=self.request.user.email
        ).select_related(
            'product__category', 'product__brand'
        ).prefetch_related(
            'product__specs'
        )
    

class AlertUnsubscribeView(APIView):
    permission_classes = [] # Pública, porque la seguridad está en el token

    def post(self, request):
        token = request.data.get('token')
        signer = TimestampSigner()

        try:
            # 1. Intentamos descifrar el token (Validez: 30 días para borrar)
            # Esto devuelve el ID de la alerta si la firma es correcta
            alert_id = signer.unsign(token, max_age=60 * 60 * 24 * 30) 
            
            # 2. Borramos la alerta
            alert = Alert.objects.get(id=alert_id)
            alert.delete()
            
            return Response({"status": "deleted"}, status=status.HTTP_200_OK)

        except (BadSignature, SignatureExpired):
            return Response({"error": "Link inválido o caducado"}, status=status.HTTP_400_BAD_REQUEST)
        except Alert.DoesNotExist:
            # Si ya estaba borrada, decimos que ok para no confundir
            return Response({"status": "deleted"}, status=status.HTTP_200_OK)
        

# backend/api/views.py

class SubscriberUnsubscribeView(APIView):
    """
    Borra al suscriptor completo y todas sus alertas en cascada.
    Requiere confirmación en frontend, pero aquí ejecutamos la acción.
    """
    permission_classes = []

    def post(self, request):
        token = request.data.get('token')
        signer = TimestampSigner()

        try:
            # 1. Validamos el token (usamos un "namespace" diferente para no mezclar tokens)
            # El token debe contener el ID del SUSCRIPTOR, no de la alerta.
            subscriber_id = signer.unsign(token, max_age=60 * 60 * 24 * 60) # 60 días de validez
            
            # 2. Borramos al suscriptor
            # Al tener on_delete=models.CASCADE en el modelo Alert, esto borra TODAS sus alertas.
            subscriber = Subscriber.objects.get(id=subscriber_id)
            subscriber.delete()
            
            return Response({"status": "deleted"}, status=status.HTTP_200_OK)

        except (BadSignature, SignatureExpired):
            return Response({"error": "Link inválido o caducado"}, status=status.HTTP_400_BAD_REQUEST)
        except Subscriber.DoesNotExist:
            # Si ya no existe, damos el OK igual (idempotencia)
            return Response({"status": "deleted"}, status=status.HTTP_200_OK)


# 1. VISTA PARA DARSE DE BAJA DE ALERTAS (Mantiene la cuenta de usuario)
class UnsubscribeUserView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):
        email = request.user.email
        try:
            # Buscamos al suscriptor por el email del usuario logueado
            subscriber = Subscriber.objects.get(email=email)
            subscriber.delete() # Esto borra todas las alertas en cascada
            return Response({"message": "Alertas eliminadas"}, status=status.HTTP_200_OK)
        except Subscriber.DoesNotExist:
            return Response({"message": "No tenías suscripciones activas"}, status=status.HTTP_200_OK)

# 2. VISTA PARA ELIMINAR CUENTA (Borra Usuario + Suscriptor + Alertas)
class DeleteAccountView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):
        user = request.user
        email = user.email
        
        # A. Borramos datos de suscripción si existen
        Subscriber.objects.filter(email=email).delete()
        
        # B. Borramos el usuario de login
        user.delete()
        
        return Response({"message": "Cuenta eliminada permanentemente"}, status=status.HTTP_200_OK)
    
User = get_user_model()

# 1. SOLICITAR EL LINK (Lo que llama tu página actual)
class PasswordResetRequestView(APIView):
    permission_classes = [] # Pública

    def post(self, request):
        email = request.data.get('email')
        try:
            user = User.objects.get(email=email)
            
            # Generamos los componentes del link seguro
            # uid: ID del usuario encriptado en base64
            # token: Token temporal que caduca y usa la contraseña vieja como "salt"
            uid = urlsafe_base64_encode(force_bytes(user.pk))
            token = default_token_generator.make_token(user)
            
            # URL del Frontend (Ajusta localhost:3000 si es necesario)
            base_url = getattr(settings, 'FRONTEND_URL', 'http://localhost:3000')

            # Prefijo de locale dinámico (ej. /es-es/ o /en-gb/) para evitar 404 en Next.js
            market = resolve_market_from_request(request)
            locale = market.locale if market and market.locale else 'es-es'
            reset_link = f"{base_url}/{locale}/reset-password/{uid}/{token}"
            
            # Renderizamos el email
            context = {
                'user': user,
                'reset_link': reset_link
            }
            template = email_template('emails/password_reset', market)
            subject = i18n.email_subject('password_reset', market_language(market))
            html_msg = render_to_string(template, context)
            plain_msg = strip_tags(html_msg)
            
            send_mail(
                subject=subject,
                message=plain_msg,
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[email],
                html_message=html_msg,
                fail_silently=False
            )
            
            return Response({"message": "Email enviado"}, status=status.HTTP_200_OK)
            
        except User.DoesNotExist:
            # POR SEGURIDAD: En producción, deberías devolver 200 OK aunque no exista
            # para no revelar qué emails están registrados. Pero en desarrollo devolvemos 404 para ayudarte.
            return Response({"error": "Usuario no encontrado"}, status=status.HTTP_404_NOT_FOUND)

# 2. CONFIRMAR EL CAMBIO (Cuando el usuario envía la nueva pass)
class PasswordResetConfirmView(APIView):
    permission_classes = []

    def post(self, request):
        uidb64 = request.data.get('uid')
        token = request.data.get('token')
        password = request.data.get('password')

        try:
            # Decodificamos el ID
            uid = force_str(urlsafe_base64_decode(uidb64))
            user = User.objects.get(pk=uid)
            
            # Verificamos si el token es válido
            if default_token_generator.check_token(user, token):
                user.set_password(password)
                user.save()
                return Response({"message": "Contraseña cambiada exitosamente"}, status=status.HTTP_200_OK)
            else:
                return Response({"error": "El enlace ha caducado o es inválido"}, status=status.HTTP_400_BAD_REQUEST)
                
        except (TypeError, ValueError, OverflowError, User.DoesNotExist):
            return Response({"error": "Enlace inválido"}, status=status.HTTP_400_BAD_REQUEST)
        

def health_check(request):
    """
    Endpoint de healthcheck para Docker.
    Verifica que Django está corriendo y puede conectar a la DB.
    """
    try:
        # Intenta hacer una query simple a la DB
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
        
        return JsonResponse({
            'status': 'healthy',
            'database': 'connected'
        }, status=200)
    
    except Exception as e:
        return JsonResponse({
            'status': 'unhealthy',
            'error': str(e)
        }, status=503)  # 503 = Service Unavailable
    
def _outbound_redirect(url):
    """Redirección a la tienda que ni se cachea ni indexan los buscadores."""
    response = redirect(url)
    response['Cache-Control'] = 'no-store, no-cache, must-revalidate, max-age=0'
    response['X-Robots-Tag'] = 'noindex, nofollow'
    return response

@require_GET
def redirect_to_store(request, offer_uuid):
    # 1. Buscamos la oferta usando el UUID seguro, no el ID autoincremental
    offer = get_object_or_404(Offer, uuid=offer_uuid)
    
    # 2. Si la oferta no tiene URL por algún motivo, redirigimos a una fallback
    if not offer.url:
        market = offer.market or Market.objects.filter(code=offer.country).first()
        if market is None:
            market = Market.objects.filter(code='ES').first() or Market.seed().get('ES')
        return redirect(f"https://www.{market.domain}")

    # 3. Bots inequívocos (se declaran como bot o no envían User-Agent): ni se
    #    registran ni pasan por Awin, para no inflar sus clics. El criterio es
    #    estricto a propósito: mandar a un humano por aquí perdería la comisión.
    if is_bot_user_agent(request.META.get('HTTP_USER_AGENT', '')):
        return _outbound_redirect(offer.url)

    # 4. Resto: se registra (marcando los sospechosos) y pasa por Awin,
    #    independientemente del consentimiento de cookies en nuestra web.
    source = 'email' if request.GET.get('src') == 'email' else 'web'
    click = None
    try:
        click = record_click(request, offer, source)
    except Exception as e:
        # Si falla la BD por algo raro, imprimimos pero NO cortamos la redirección
        print(f"Error registrando clic: {e}")

    return _outbound_redirect(build_outbound_url(offer, click=click, source=source))

class ProductResolveBySlugView(APIView):
    """
    Cerebro del SEO: Resuelve la jerarquía de slugs y devuelve el detalle.
    URL: /api/products/resolve/?cat=...&brand=...&prod=...&spec=...
    Acepta `?market=ES|UK|FR|DE|IT` (o `?locale=es-es|en-gb|fr-fr|de-de|it-it`) y `?lang=es|en|fr|de|it` para
    resolver el Spec por el slug de ese idioma (ver api.i18n.SPEC_SLUG_FIELDS).
    """
    permission_classes = []  # Pública para SEO

    def get(self, request):
        market = resolve_market(request)
        category_slug = request.query_params.get('cat')
        brand_slug = request.query_params.get('brand')
        product_slug = request.query_params.get('prod')
        spec_slug = request.query_params.get('spec')
        lang = request.query_params.get('lang') or market.language

        slug_filter = {i18n.spec_slug_field(lang): spec_slug}

        spec = get_object_or_404(
            Spec.objects.select_related(
                'product',
                'product__brand',
                'product__category'
            ),
            product__slug=product_slug,
            product__brand__slug=brand_slug,
            product__category__slug=category_slug,
            **slug_filter
        )

        # Re-fetch del producto con el árbol prefetcheado y filtrado por mercado.
        product = Product.objects.prefetch_related(
            Prefetch('specs', queryset=Spec.objects.prefetch_related(
                Prefetch('offers', queryset=Offer.objects.filter(market_offer_q(market))),
                Prefetch('market_stats', queryset=SpecMarketStats.objects.filter(market=market)),
            )),
            Prefetch('market_stats', queryset=ProductMarketStats.objects.filter(market=market)),
        ).get(pk=spec.product_id)

        serializer = ProductDetailSerializer(product, context={'market': market})
        data = serializer.data
        data['current_spec_id'] = spec.id

        return Response(data)


class ModelHubView(APIView):
    """
    Agregación SEO por modelo (hub).
    URL: /api/products/model-hub/?cat=...&brand=...&prod=...
    """
    permission_classes = []

    def get(self, request):
        market = resolve_market(request)
        category_slug = request.query_params.get('cat')
        brand_slug = request.query_params.get('brand')
        product_slug = request.query_params.get('prod')

        product = get_object_or_404(
            Product.objects.select_related('category', 'brand'),
            slug=product_slug,
            brand__slug=brand_slug,
            category__slug=category_slug,
        )

        return Response(build_model_hub(product, market))


class FeaturedHistoryView(APIView):
    """
    Selección dinámica del modelo con más historial para la landing.
    URL: /api/offers/featured/
    """
    permission_classes = []

    def get(self, request):
        market = resolve_market(request)
        return Response(get_featured_history(market))


@api_view(['GET'])
def sitemap_data(request):
    market = resolve_market(request)
    slug_field = i18n.spec_slug_field(market.language)

    # Solo specs con al menos una oferta en el mercado solicitado.
    market_offers = Offer.objects.filter(market_offer_q(market))
    # Sin slug en el idioma del mercado no hay URL que publicar (ej. una spec
    # nueva antes de pasar por `importar_variantes`).
    specs = Spec.objects.filter(offers__in=market_offers).exclude(
        **{f'{slug_field}__isnull': True}
    ).distinct().select_related(
        'product', 'product__category', 'product__brand'
    ).values(
        'product__category__slug',
        'product__brand__slug',
        'product__slug',
        slug_field,
        'last_updated'
    )

    data = [
        {
            'product__category__slug': s['product__category__slug'],
            'product__brand__slug': s['product__brand__slug'],
            'product__slug': s['product__slug'],
            'slug': s[slug_field],
            'last_updated': s['last_updated'],
        }
        for s in specs
    ]
    return Response(data)


@api_view(['GET'])
@permission_classes([AllowAny])
def top_specs_for_build(request):
    """
    Endpoint ultraligero para el SSG de Next.js.
    Devuelve solo los slugs de las 50 especificaciones más relevantes.
    """
    market = resolve_market(request)
    slug_field = i18n.spec_slug_field(market.language)

    market_offers = Offer.objects.filter(market_offer_q(market))
    # Sin slug en el idioma del mercado no hay URL que publicar (ej. una spec
    # nueva antes de pasar por `importar_variantes`).
    specs = Spec.objects.filter(offers__in=market_offers).exclude(
        **{f'{slug_field}__isnull': True}
    ).distinct().select_related(
        'product', 'product__category', 'product__brand'
    ).order_by('-last_updated')[:50].values(
        'product__category__slug',
        'product__brand__slug',
        'product__slug',
        slug_field
    )

    data = [
        {
            'product__category__slug': s['product__category__slug'],
            'product__brand__slug': s['product__brand__slug'],
            'product__slug': s['product__slug'],
            'slug': s[slug_field],
        }
        for s in specs
    ]
    return Response(data)



class GoogleLoginView(APIView):
    permission_classes = [] # El endpoint debe ser público para que puedan loguearse

    def post(self, request):
        token = request.data.get('token')
        if not token:
            return Response({"error": "Token no proveído"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            # 1. El portero comprueba el token con Google Cloud
            CLIENT_ID = os.environ.get("GOOGLE_CLIENT_ID", "TU_CLIENT_ID_AQUÍ")
            
            idinfo = id_token.verify_oauth2_token(
                token, 
                requests.Request(), 
                CLIENT_ID
            )

            # 2. El token es válido. Sacamos los datos seguros de Google.
            email = idinfo['email']
            first_name = idinfo.get('given_name', '')
            last_name = idinfo.get('family_name', '')

            # 3. ¿El usuario existe? Si no, lo creamos.
            # Como tu app necesita que los usuarios sean suscriptores para las alertas,
            # te recomiendo importar y crear tu modelo Subscriber aquí también si hiciera falta.
            user, created = User.objects.get_or_create(
                email=email,
                defaults={
                    'username': email,
                    'first_name': first_name,
                    'last_name': last_name,
                }
            )

            # Si el usuario no tenía contraseña (porque se acaba de crear), 
            # Django le pone una inutilizable por defecto (set_unusable_password).
            # Esto es perfecto para que no puedan entrar por el login tradicional si no la cambian.
            if created:
                user.set_unusable_password()
                user.save()

            if created:
                    user.set_unusable_password()
                    user.save()

            # ---- ESTO ES A LO QUE ME REFERÍA ----
            # 3.5. Sincronizamos creando también su perfil de Suscriptor para tu negocio
            # Asegúrate de importar el modelo: from tu_app.models import Subscriber
            Subscriber.objects.get_or_create(email=email)

            # 4. Generamos los tokens de sesión de TU aplicación (SimpleJWT)
            refresh = RefreshToken.for_user(user)
            
            return Response({
                'access_token': str(refresh.access_token),
                'refresh_token': str(refresh),
                'user': {
                    'email': user.email,
                    'name': user.first_name,
                    'is_new': created
                }
            })

        except ValueError:
            # El token estaba falsificado o caducado
            return Response({"error": "Token de Google inválido"}, status=status.HTTP_401_UNAUTHORIZED)


class ContactMessageView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data

        try:
            send_contact_email(
                name=data['name'],
                email=data['email'],
                subject=data['subject'],
                message=data['message'],
            )
        except Exception as e:
            print(f"❌ Error enviando mensaje de contacto: {e}")
            return Response(
                {"error": "No se pudo enviar el mensaje. Inténtalo de nuevo más tarde."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        return Response({"message": "Mensaje enviado correctamente"}, status=status.HTTP_200_OK)


class SearchLogView(APIView):
    """Registra una búsqueda del buscador (POST /api/search-log/).

    Anónimo: sin autenticación ni cookies, y no se guarda nada que identifique
    al visitante. Los bots inequívocos se descartan sin registrar. Siempre
    responde 204 salvo datos inválidos (400) o exceso de peticiones (429).
    """
    authentication_classes = []
    permission_classes = [AllowAny]
    throttle_classes = [SearchLogThrottle]

    def post(self, request):
        if is_bot_user_agent(request.META.get('HTTP_USER_AGENT', '')):
            return Response(status=status.HTTP_204_NO_CONTENT)

        serializer = SearchLogSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        record_search(
            raw_term=data['term'],
            market_code=data['market'],
            results_count=data['results_count'],
            trigger=data['trigger'],
        )
        return Response(status=status.HTTP_204_NO_CONTENT)
