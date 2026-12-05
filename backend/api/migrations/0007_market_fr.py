"""
Crea el mercado FR en BD.

`Market.seed()` solo se llama desde `importar_variantes`, tests y algunos
fallbacks, así que el mercado se crea aquí para que exista en cuanto se
despliega. Sale con un suelo de 24h en el scraper: Francia aún no tiene
afiliación aprobada en Awin (programa 25197) y no queremos scrapear más de
una vez al día un mercado que no genera comisión. Al aprobarse, bajar
`min_scrape_interval_hours` a 0 desde el admin.

Los datos van copiados aquí (no importados de `MARKET_SEED`) para que la
migración no cambie si el seed cambia en el futuro.
"""

from django.db import migrations

FR_MARKET = dict(
    code='FR',
    country_code='fr',
    currency='EUR',
    domain='backmarket.fr',
    language='fr',
    locale='fr-fr',
    min_scrape_interval_hours=24,
)


def create_market_fr(apps, schema_editor):
    Market = apps.get_model('api', 'Market')
    defaults = {k: v for k, v in FR_MARKET.items() if k != 'code'}
    Market.objects.get_or_create(code=FR_MARKET['code'], defaults=defaults)


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0006_spec_slug_fr'),
    ]

    operations = [
        # Reverse no-op: borrar el mercado arrastraría (PROTECT) ofertas y stats.
        migrations.RunPython(create_market_fr, migrations.RunPython.noop),
    ]
