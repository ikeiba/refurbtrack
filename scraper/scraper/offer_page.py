# scraper/scraper/offer_page.py
"""
Lectura VALIDADA de los precios de una ficha de producto de Back Market.

Por qué no basta con el JSON-LD ni con mirar `l=` en la URL final:
cuando una spec no tiene stock en el estado pedido, Back Market sirve OTRO estado
(o incluso otro producto) manteniendo `?l=<estado>` y el UUID en la URL, sin
redirigir. El JSON-LD describe lo servido, así que guardaríamos un precio falso.

La página trae el estado de los selectores en `__NUXT_DATA__` (formato devalue:
un array plano donde objetos y listas apuntan a otros índices). De ahí leemos:

- Selector `grades`: el item `selected` es lo que se está sirviendo de verdad.
  Solo es válido si su `productId` es nuestro UUID y su estado y tipo de oferta
  son los pedidos. Los items NO seleccionados apuntan casi siempre a otros
  productos (el más barato en ese estado), así que nunca se usan.
- Selector `battery`: trae, para el estado servido, el precio con batería
  estándar y con batería nueva. Así una sola petición cubre las dos ofertas.
  El item de batería nueva también se valida (a veces apunta a otro producto,
  lo que significa que nuestra spec no tiene batería nueva en ese estado).
"""

import json
import re
from dataclasses import dataclass
from decimal import Decimal, InvalidOperation

STANDARD_OFFER = 0
NEW_BATTERY_OFFER = 7

# Tipos especiales de devalue que envuelven un único valor.
_WRAPPERS = {"Reactive", "ShallowReactive", "Ref", "ShallowRef", "EmptyRef", "EmptyShallowRef"}

_PAYLOAD_RE = re.compile(
    r'<script[^>]*id="__NUXT_DATA__"[^>]*>(.*?)</script>', re.S
)

# Estados posibles de una lectura.
OK = "ok"                    # Se sirve lo pedido: precios válidos.
MISMATCH = "mismatch"        # Se sirve otro estado/producto: sin oferta en lo pedido.
NO_SELECTION = "no_selection"  # Página sin selector de estado (sin stock).
NO_PAYLOAD = "no_payload"    # No hay __NUXT_DATA__: la página ha cambiado o no es una ficha.


@dataclass(frozen=True)
class GradeQuote:
    status: str
    standard: Decimal | None = None
    new_battery: Decimal | None = None
    served: str = ""  # Qué se sirvió realmente (para logs) cuando no es lo pedido.


def load_payload(html: str):
    """Devuelve el array plano de `__NUXT_DATA__`, o None si no está o no es JSON."""
    match = _PAYLOAD_RE.search(html)
    if not match:
        return None
    try:
        data = json.loads(match.group(1))
    except json.JSONDecodeError:
        return None
    return data if isinstance(data, list) else None


def _revive(arr, index, memo):
    """Reconstruye el valor de `arr[index]` siguiendo las referencias de devalue."""
    if not isinstance(index, int) or index < 0 or index >= len(arr):
        return None  # Negativos = undefined/null/NaN... en devalue.
    if index in memo:
        return memo[index]
    value = arr[index]
    if isinstance(value, dict):
        out = {}
        memo[index] = out
        for key, ref in value.items():
            out[key] = _revive(arr, ref, memo)
        return out
    if isinstance(value, list):
        if value and isinstance(value[0], str):
            # Tipo especial: ["Reactive", ref], ["Date", "..."], ...
            out = _revive(arr, value[1], memo) if value[0] in _WRAPPERS and len(value) > 1 else None
            memo[index] = out
            return out
        out = []
        memo[index] = out
        out.extend(_revive(arr, ref, memo) for ref in value)
        return out
    memo[index] = value
    return value


def find_picker_items(arr, picker_id: str):
    """
    Items del primer selector cuyo `id` sea `picker_id` ('grades', 'battery'...),
    o None si la página no lo tiene.
    """
    for value in arr:
        if not (isinstance(value, dict) and "items" in value and "id" in value):
            continue
        ref = value["id"]
        if isinstance(ref, int) and 0 <= ref < len(arr) and arr[ref] == picker_id:
            items = _revive(arr, value["items"], {})
            return [it for it in items or [] if isinstance(it, dict)]
    return None


def _offer_key(item):
    """(productId, estado, tipo de oferta) de un item de selector."""
    params = item.get("parameters") or {}
    grade = (params.get("grade") or {}).get("value")
    offer_type = (params.get("specialOfferType") or {}).get("value")
    return item.get("productId"), grade, offer_type


def _price(item):
    if not item.get("available"):
        return None
    amount = (item.get("price") or {}).get("amount")
    try:
        price = Decimal(str(amount))
    except (InvalidOperation, TypeError, ValueError):
        return None
    return price if price > 0 else None


def read_grade_quote(html: str, uuid: str, grade: int) -> GradeQuote:
    """
    Lee los precios (batería estándar y nueva) de `uuid` en el estado `grade`
    de una página pedida con `?l=<grade>` (sin `offerType`).
    """
    arr = load_payload(html)
    if arr is None:
        return GradeQuote(NO_PAYLOAD)

    grades = find_picker_items(arr, "grades")
    selected = next((it for it in grades or [] if it.get("selected")), None)
    if selected is None:
        return GradeQuote(NO_SELECTION)

    served = _offer_key(selected)
    if served != (uuid, grade, STANDARD_OFFER):
        pid, served_grade, served_offer = served
        who = "nuestro producto" if pid == uuid else f"otro producto ({pid})"
        return GradeQuote(MISMATCH, served=f"{who}, estado {served_grade}, oferta {served_offer}")

    new_battery = None
    for item in find_picker_items(arr, "battery") or []:
        if _offer_key(item) == (uuid, grade, NEW_BATTERY_OFFER):
            new_battery = _price(item)
            break

    return GradeQuote(OK, standard=_price(selected), new_battery=new_battery)
