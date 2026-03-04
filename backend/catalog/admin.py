from django.contrib import admin
from django.utils.html import format_html
from import_export import resources, fields
from import_export.admin import ImportExportModelAdmin
from import_export.widgets import ForeignKeyWidget
from mptt.admin import DraggableMPTTAdmin

from .models import Category, Brand, Product, ProductImage, LeadRequest


class CategoryResource(resources.ModelResource):
    class Meta:
        model = Category
        fields = ("id", "name", "slug", "parent__name")
        export_order = ("id", "name", "slug", "parent__name")


@admin.register(Category)
class CategoryAdmin(DraggableMPTTAdmin, ImportExportModelAdmin):
    resource_class = CategoryResource
    list_display = ("tree_actions", "indented_title", "slug", "is_active", "sort_order")
    list_display_links = ("indented_title",)
    list_editable = ("is_active", "sort_order")
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ("name", "slug")
    list_filter = ("is_active",)


@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ("name",)


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1
    fields = ("image", "alt", "is_main", "sort_order", "preview")
    readonly_fields = ("preview",)

    def preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="max-height:60px;"/>', obj.image.url)
        return "—"
    preview.short_description = "Предпросмотр"


class ProductResource(resources.ModelResource):
    category_path = fields.Field(column_name="category_path", attribute="category_path")
    brand_name = fields.Field(
        column_name="brand",
        attribute="brand",
        widget=ForeignKeyWidget(Brand, "name"),
    )

    class Meta:
        model = Product
        fields = (
            "id", "articul", "name", "category_path", "brand_name",
            "description", "price_type", "price", "unit",
            "length_mm", "width_mm", "thickness_mm", "steel_grade", "coating",
            "in_stock", "is_active",
        )
        export_order = fields
        import_id_fields = ("articul",)
        skip_unchanged = True
        report_skipped = True

    def before_import_row(self, row, row_number=None, **kwargs):
        """Автоматически создаёт иерархию категорий из пути «A/B/C/D»."""
        path_str = row.get("category_path", "").strip()
        if not path_str:
            row["category_path"] = None
            return

        parts = [p.strip() for p in path_str.split("/") if p.strip()]
        parent = None
        for part in parts:
            from django.utils.text import slugify
            import transliterate
            try:
                slug = transliterate.translit(part, "ru", reversed=True)
                slug = slugify(slug)[:250]
            except Exception:
                slug = slugify(part)[:250]
            if not slug:
                slug = f"cat-{hash(part) % 100000}"

            cat, _ = Category.objects.get_or_create(
                name=part,
                parent=parent,
                defaults={"slug": slug},
            )
            parent = cat
        row["category_path"] = parent.pk if parent else None

    def get_instance(self, instance_loader, row):
        try:
            return self.get_queryset().get(articul=row.get("articul"))
        except Product.DoesNotExist:
            return None

    def import_field(self, field, obj, data, is_m2m=False, **kwargs):
        if field.attribute == "category_path":
            cat_pk = data.get("category_path")
            if cat_pk:
                try:
                    obj.category = Category.objects.get(pk=int(cat_pk))
                except (Category.DoesNotExist, (ValueError, TypeError)):
                    pass
            return
        super().import_field(field, obj, data, is_m2m, **kwargs)


@admin.register(Product)
class ProductAdmin(ImportExportModelAdmin):
    resource_class = ProductResource
    inlines = [ProductImageInline]
    list_display = (
        "articul", "name", "category", "price_type", "price_display",
        "in_stock", "is_active", "is_featured",
    )
    list_editable = ("is_active", "is_featured", "in_stock")
    list_filter = ("is_active", "is_featured", "in_stock", "price_type", "category")
    search_fields = ("articul", "name", "description")
    autocomplete_fields = ("category", "brand")
    filter_horizontal = ("related_products",)
    readonly_fields = ("created_at", "updated_at", "search_vector")
    fieldsets = (
        ("Основное", {"fields": ("articul", "name", "category", "brand", "prefix", "description")}),
        ("Размеры", {"fields": ("length_mm", "width_mm", "thickness_mm", "diameter_mm", "weight_kg")}),
        ("Материал", {"fields": ("steel_grade", "coating")}),
        ("Цена", {"fields": ("price_type", "price", "unit")}),
        ("Наличие", {"fields": ("in_stock", "stock_info")}),
        ("Дополнительно", {"fields": ("specs", "pdf_spec", "related_products", "is_active", "is_featured")}),
        ("Системные", {"fields": ("created_at", "updated_at", "search_vector"), "classes": ("collapse",)}),
    )

    def price_display(self, obj):
        if obj.price_type == "request":
            return "По запросу"
        if obj.price:
            return f"{obj.price:,.0f} ₽ / {obj.unit}"
        return "—"
    price_display.short_description = "Цена"


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ("product", "preview", "is_main", "sort_order")
    list_filter = ("is_main",)
    search_fields = ("product__articul", "product__name")

    def preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="max-height:50px;"/>', obj.image.url)
        return "—"
    preview.short_description = "Превью"


@admin.register(LeadRequest)
class LeadRequestAdmin(admin.ModelAdmin):
    list_display = ("name", "company", "phone", "email", "product", "status", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("name", "company", "phone", "email")
    list_editable = ("status",)
    readonly_fields = ("created_at", "updated_at")
    date_hierarchy = "created_at"
