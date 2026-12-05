"""
Crea el mercado IT en BD.

Igual que `0007_market_fr`: el mercado se crea aquí para que exista en cuanto
se despliega. Sale con un suelo de 24h en el scraper porque Italia aún no
tiene afiliación aprobada en Awin. Al aprobarse, bajar
`min_scrape_interval_hours` a 0 desde el admin.

Los datos van copiados aquí (no importados de `MARKET_SEED`) para que la
migración no cambie si el seed cambia en el futuro.
"""

from django.db import migrations

IT_MARKET = dict(
    code='IT',
    country_code='it',
    currency='EUR',
    domain='backmarket.it',
    language='it',
    locale='it-it',
    min_scrape_interval_hours=24,
)


def create_market_it(apps, schema_editor):
    Market = apps.get_model('api', 'Market')
    defaults = {k: v for k, v in IT_MARKET.items() if k != 'code'}
    Market.objects.get_or_create(code=IT_MARKET['code'], defaults=defaults)


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0010_spec_slug_it'),
    ]

    operations = [
        # Reverse no-op: borrar el mercado arrastraría (PROTECT) ofertas y stats.
        migrations.RunPython(create_market_it, migrations.RunPython.noop),
    ]
