from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.postgres.search import SearchVector


@receiver(post_save, sender="catalog.Product")
def update_search_vector(sender, instance, **kwargs):
    """Обновляет tsvector после сохранения товара."""
    sender.objects.filter(pk=instance.pk).update(
        search_vector=(
            SearchVector("name", weight="A", config="russian")
            + SearchVector("articul", weight="B", config="russian")
            + SearchVector("description", weight="C", config="russian")
        )
    )
