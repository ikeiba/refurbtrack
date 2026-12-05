from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0007_market_fr'),
    ]

    operations = [
        migrations.AddField(
            model_name='spec',
            name='slug_de',
            field=models.SlugField(blank=True, null=True),
        ),
    ]
