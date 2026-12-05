from django.core.management.base import BaseCommand
from django_celery_beat.models import PeriodicTask, CrontabSchedule

class Command(BaseCommand):
    help = 'Configura el reloj de Celery Beat: tick horario del scraper'

    def handle(self, *args, **kwargs):
        # 1. Tick cada hora en punto. Qué se scrapea en cada tick lo decide el
        #    orquestador según el intervalo de cada producto/mercado.
        schedule, _ = CrontabSchedule.objects.get_or_create(
            minute='0',
            hour='*',
            day_of_week='*',
            day_of_month='*',
            month_of_year='*',
            timezone='Europe/Madrid',
        )

        # 2. update_or_create: si la tarea ya existía con el horario antiguo
        #    (0,6,12,18), se migra al tick horario en el siguiente despliegue.
        #    `enabled` no se toca: si se desactivó a mano en el admin, sigue así
        #    (al crearla, PeriodicTask ya nace activada).
        task, created = PeriodicTask.objects.update_or_create(
            name='Run Spiders Manager',
            defaults={
                'task': 'api.tasks.run_spiders_manager',
                'crontab': schedule,
            }
        )

        action = 'creada' if created else 'actualizada'
        self.stdout.write(self.style.SUCCESS(f'✅ Tarea periódica {action} (cada hora en punto)'))
