from django.db import models
from django.contrib.postgres.indexes import GinIndex
from django.contrib.postgres.search import SearchVectorField
from mptt.models import MPTTModel, TreeForeignKey


class Category(MPTTModel):
    """Иерархия категорий (до 5 уровней) через MPTT."""

    name = models.CharField("Название", max_length=255)
    slug = models.SlugField("Slug", max_length=255, unique=True)
    parent = TreeForeignKey(
        "self",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="children",
        verbose_name="Родительская категория",
    )
    description = models.TextField("Описание", blank=True)
    image = models.ImageField("Изображение", upload_to="categories/", null=True, blank=True)
    is_active = models.BooleanField("Активна", default=True)
    sort_order = models.PositiveIntegerField("Порядок сортировки", default=0)

    class MPTTMeta:
        order_insertion_by = ["sort_order", "name"]

    class Meta:
        verbose_name = "Категория"
        verbose_name_plural = "Категории"

    def __str__(self):
        return self.name

    def get_full_path(self):
        ancestors = self.get_ancestors(include_self=True)
        return " / ".join(a.name for a in ancestors)


class Brand(models.Model):
    """Торговая марка (ТМ)."""

    name = models.CharField("Название ТМ", max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)
    description = models.TextField("Описание", blank=True)

    class Meta:
        verbose_name = "Торговая марка"
        verbose_name_plural = "Торговые марки"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Product(models.Model):
    """Товарная позиция каталога."""

    PRICE_TYPE_CHOICES = [
        ("request", "По запросу"),
        ("fixed", "Фиксированная"),
        ("price_list", "Прайс-лист"),
    ]

    articul = models.CharField("Артикул", max_length=100, unique=True, db_index=True)
    name = models.CharField("Название", max_length=500)
    category = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        null=True,
        related_name="products",
        verbose_name="Категория",
    )
    brand = models.ForeignKey(
        Brand,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="products",
        verbose_name="Торговая марка",
    )
    prefix = models.CharField("Префикс", max_length=50, blank=True)
    description = models.TextField("Описание", blank=True)

    # Размеры
    length_mm = models.DecimalField("Длина (мм)", max_digits=10, decimal_places=2, null=True, blank=True)
    width_mm = models.DecimalField("Ширина (мм)", max_digits=10, decimal_places=2, null=True, blank=True)
    thickness_mm = models.DecimalField("Толщина (мм)", max_digits=10, decimal_places=2, null=True, blank=True)
    diameter_mm = models.DecimalField("Диаметр (мм)", max_digits=10, decimal_places=2, null=True, blank=True)
    weight_kg = models.DecimalField("Вес (кг)", max_digits=10, decimal_places=3, null=True, blank=True)

    # Материал
    steel_grade = models.CharField("Марка стали / толщина", max_length=100, blank=True)
    coating = models.CharField("Покрытие / цвет", max_length=100, blank=True)

    # Дополнительные характеристики (гибкое хранилище)
    specs = models.JSONField("Доп. характеристики", default=dict, blank=True)

    # Цена
    price_type = models.CharField("Тип цены", max_length=20, choices=PRICE_TYPE_CHOICES, default="request")
    price = models.DecimalField("Цена (руб.)", max_digits=12, decimal_places=2, null=True, blank=True)
    unit = models.CharField("Единица измерения", max_length=20, default="шт.", blank=True)

    # Наличие
    in_stock = models.BooleanField("В наличии", default=True)
    stock_info = models.CharField("Склады / наличие", max_length=255, blank=True)

    # PDF
    pdf_spec = models.FileField("PDF спецификация", upload_to="specs/", null=True, blank=True)

    # Связанные товары
    related_products = models.ManyToManyField(
        "self", blank=True, verbose_name="Связанные товары", symmetrical=False
    )

    # Флаги
    is_active = models.BooleanField("Активен", default=True)
    is_featured = models.BooleanField("Рекомендуемый", default=False)

    # Полнотекстовый поиск (PostgreSQL tsvector)
    search_vector = SearchVectorField(null=True, blank=True)

    created_at = models.DateTimeField("Создан", auto_now_add=True)
    updated_at = models.DateTimeField("Обновлён", auto_now=True)

    class Meta:
        verbose_name = "Товар"
        verbose_name_plural = "Товары"
        ordering = ["name"]
        indexes = [
            GinIndex(fields=["search_vector"], name="product_search_gin_idx"),
            models.Index(fields=["articul"], name="product_articul_idx"),
            models.Index(fields=["category", "is_active"], name="product_category_active_idx"),
        ]

    def __str__(self):
        return f"{self.articul} — {self.name}"

    @property
    def main_image(self):
        img = self.images.filter(is_main=True).first()
        if img:
            return img
        return self.images.first()


class ProductImage(models.Model):
    """Изображения товара (галерея)."""

    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, related_name="images", verbose_name="Товар"
    )
    image = models.ImageField("Изображение", upload_to="products/")
    alt = models.CharField("Alt-текст", max_length=255, blank=True)
    is_main = models.BooleanField("Главное фото", default=False)
    sort_order = models.PositiveIntegerField("Порядок", default=0)

    class Meta:
        verbose_name = "Фото товара"
        verbose_name_plural = "Фотографии товара"
        ordering = ["-is_main", "sort_order"]

    def __str__(self):
        return f"Фото: {self.product.articul} #{self.pk}"


class LeadRequest(models.Model):
    """Заявка с сайта (форма «Запросить цену»)."""

    STATUS_CHOICES = [
        ("new", "Новая"),
        ("in_work", "В работе"),
        ("done", "Закрыта"),
    ]

    name = models.CharField("Имя", max_length=100)
    company = models.CharField("Компания", max_length=200, blank=True)
    phone = models.CharField("Телефон", max_length=30)
    email = models.EmailField("Email", blank=True)
    message = models.TextField("Сообщение", blank=True)
    product = models.ForeignKey(
        Product,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="leads",
        verbose_name="Товар",
    )
    status = models.CharField("Статус", max_length=20, choices=STATUS_CHOICES, default="new")
    created_at = models.DateTimeField("Создана", auto_now_add=True)
    updated_at = models.DateTimeField("Обновлена", auto_now=True)

    class Meta:
        verbose_name = "Заявка"
        verbose_name_plural = "Заявки"
        ordering = ["-created_at"]

    def __str__(self):
        return f"Заявка от {self.name} ({self.phone}) — {self.created_at.strftime('%d.%m.%Y')}"
