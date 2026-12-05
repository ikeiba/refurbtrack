"""Lista los términos más buscados que no devolvieron ningún producto.

Uso: python manage.py missed_searches [--days 30] [--market ES] [--trigger submit] [--limit 50]
"""
from datetime import timedelta

from django.core.management.base import BaseCommand
from django.utils import timezone

from api.models import SearchQuery


class Command(BaseCommand):
    help = 'Términos buscados sin resultados, de más a menos frecuente.'

    def add_arguments(self, parser):
        parser.add_argument('--days', type=int, default=30)
        parser.add_argument('--market', help='Código de mercado (ES, UK...)')
        parser.add_argument('--trigger', choices=SearchQuery.Trigger.values)
        parser.add_argument('--limit', type=int, default=50)

    def handle(self, *args, **options):
        qs = SearchQuery.objects.since(timezone.now() - timedelta(days=options['days'])).zero_results()
        if options['market']:
            qs = qs.filter(market_code=options['market'].upper())
        if options['trigger']:
            qs = qs.filter(trigger=options['trigger'])

        rows = list(qs.top_terms(limit=options['limit']))
        if not rows:
            self.stdout.write('Sin búsquedas fallidas en el periodo.')
            return
        for row in rows:
            self.stdout.write(
                f"{row['searches']:>5}  {row['market_code']}  {row['term']}"
                f"  (última: {row['last_searched']:%Y-%m-%d})"
            )
