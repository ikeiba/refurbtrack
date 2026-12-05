from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0009_market_de'),
    ]

    operations = [
        migrations.AddField(
            model_name='spec',
            name='slug_it',
            field=models.SlugField(blank=True, null=True),
        ),
    ]
