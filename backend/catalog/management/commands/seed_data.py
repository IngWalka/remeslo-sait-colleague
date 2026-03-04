"""
Импорт тестовых товаров из CSV и создание суперпользователя.
Запуск: python manage.py seed_data
"""
import csv
import os
from django.core.management.base import BaseCommand
from django.utils.text import slugify
from django.contrib.auth import get_user_model
from catalog.models import Category, Brand, Product

User = get_user_model()


def get_or_create_slug(name, model):
    """Генерирует уникальный slug для модели."""
    base = slugify(name, allow_unicode=True)[:200]
    if not base:
        base = f"item-{abs(hash(name)) % 99999}"
    slug = base
    counter = 1
    while model.objects.filter(slug=slug).exists():
        slug = f"{base}-{counter}"
        counter += 1
    return slug


def get_or_create_category_path(path_str):
    """Создаёт иерархию категорий из строки «A/B/C/D»."""
    if not path_str:
        return None
    parts = [p.strip() for p in path_str.split("/") if p.strip()]
    parent = None
    for part in parts:
        try:
            cat = Category.objects.get(name=part, parent=parent)
        except Category.DoesNotExist:
            slug = get_or_create_slug(part, Category)
            cat = Category.objects.create(name=part, slug=slug, parent=parent)
        parent = cat
    return parent


class Command(BaseCommand):
    help = "Импортирует тестовые товары из CSV и создаёт суперпользователя admin/admin"

    def handle(self, *args, **options):
        self._create_superuser()
        self._seed_brand()
        self._import_csv()
        self._update_search_vectors()

    def _create_superuser(self):
        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser("admin", "admin@remeslo.local", "admin")
            self.stdout.write(self.style.SUCCESS("✓ Суперпользователь admin/admin создан"))
        else:
            self.stdout.write("  Суперпользователь admin уже существует")

    def _seed_brand(self):
        brand, created = Brand.objects.get_or_create(
            name="МГ",
            defaults={"slug": "mg", "description": "Торговая марка МГ"},
        )
        if created:
            self.stdout.write(self.style.SUCCESS("✓ Бренд «МГ» создан"))

    def _import_csv(self):
        csv_path = os.path.join("/app", "seed_content", "data", "products_sample.csv")
        if not os.path.exists(csv_path):
            self.stdout.write(self.style.WARNING(f"CSV не найден: {csv_path}"))
            return

        brand_mg = Brand.objects.filter(name="МГ").first()
        created_count = 0
        updated_count = 0

        with open(csv_path, newline="", encoding="utf-8") as f:
            reader = csv.DictReader(f, delimiter=";")
            for row in reader:
                articul = row.get("articul", "").strip()
                name = row.get("name", "").strip()
                if not articul or not name:
                    continue

                category = get_or_create_category_path(row.get("category_path", ""))

                def parse_decimal(val):
                    v = (val or "").strip()
                    if not v:
                        return None
                    try:
                        return float(v)
                    except ValueError:
                        return None

                defaults = {
                    "name": name,
                    "category": category,
                    "brand": brand_mg,
                    "description": row.get("description", "").strip(),
                    "price_type": row.get("price_type", "request").strip() or "request",
                    "length_mm": parse_decimal(row.get("length_mm")),
                    "width_mm": parse_decimal(row.get("width_mm")),
                    "thickness_mm": parse_decimal(row.get("thickness_mm")),
                    "steel_grade": row.get("steel_grade", "").strip(),
                    "is_active": True,
                }

                product, created = Product.objects.update_or_create(
                    articul=articul, defaults=defaults
                )
                if created:
                    created_count += 1
                else:
                    updated_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"✓ Товары импортированы: создано {created_count}, обновлено {updated_count}"
            )
        )

    def _update_search_vectors(self):
        from django.contrib.postgres.search import SearchVector
        Product.objects.update(
            search_vector=SearchVector("name", weight="A", config="russian")
            + SearchVector("articul", weight="B", config="russian")
            + SearchVector("description", weight="C", config="russian")
        )
        self.stdout.write(self.style.SUCCESS("✓ Search vectors обновлены"))
