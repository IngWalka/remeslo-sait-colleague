from rest_framework import serializers
from catalog.models import Category, Brand, Product, ProductImage, LeadRequest


class CategorySerializer(serializers.ModelSerializer):
    children_count = serializers.SerializerMethodField()
    products_count = serializers.SerializerMethodField()
    full_path = serializers.SerializerMethodField()
    level = serializers.IntegerField(read_only=True)

    class Meta:
        model = Category
        fields = (
            "id", "name", "slug", "parent", "level",
            "description", "image", "is_active",
            "children_count", "products_count", "full_path",
        )

    def get_children_count(self, obj):
        return obj.get_children().filter(is_active=True).count()

    def get_products_count(self, obj):
        return obj.products.filter(is_active=True).count()

    def get_full_path(self, obj):
        return obj.get_full_path()


class CategoryTreeSerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()
    products_count = serializers.SerializerMethodField()
    level = serializers.IntegerField(read_only=True)

    class Meta:
        model = Category
        fields = ("id", "name", "slug", "level", "image", "products_count", "children")

    def get_children(self, obj):
        children = obj.get_children().filter(is_active=True)
        return CategoryTreeSerializer(children, many=True, context=self.context).data

    def get_products_count(self, obj):
        return obj.products.filter(is_active=True).count()


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ("id", "name", "slug")


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ("id", "image", "alt", "is_main", "sort_order")


class ProductListSerializer(serializers.ModelSerializer):
    main_image = ProductImageSerializer(read_only=True)
    category_name = serializers.CharField(source="category.name", read_only=True)
    brand_name = serializers.CharField(source="brand.name", read_only=True, allow_null=True)
    price_display = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = (
            "id", "articul", "name", "category", "category_name",
            "brand_name", "main_image", "price_type", "price",
            "price_display", "unit", "in_stock", "is_featured",
            "length_mm", "width_mm", "thickness_mm", "steel_grade",
        )

    def get_price_display(self, obj):
        if obj.price_type == "request":
            return "По запросу"
        if obj.price:
            return f"{obj.price:,.0f} ₽ / {obj.unit}"
        return "—"


class ProductDetailSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)
    main_image = serializers.SerializerMethodField()
    category = CategorySerializer(read_only=True)
    brand = BrandSerializer(read_only=True)
    related_products = ProductListSerializer(many=True, read_only=True)
    price_display = serializers.SerializerMethodField()
    breadcrumbs = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = (
            "id", "articul", "name", "category", "brand", "prefix",
            "description", "images", "main_image",
            "length_mm", "width_mm", "thickness_mm", "diameter_mm",
            "weight_kg", "steel_grade", "coating", "specs",
            "price_type", "price", "price_display", "unit",
            "in_stock", "stock_info", "pdf_spec",
            "related_products", "breadcrumbs",
            "created_at", "updated_at",
        )

    def get_price_display(self, obj):
        if obj.price_type == "request":
            return "По запросу"
        if obj.price:
            return f"{obj.price:,.0f} ₽ / {obj.unit}"
        return "—"

    def get_breadcrumbs(self, obj):
        if not obj.category:
            return []
        ancestors = obj.category.get_ancestors(include_self=True)
        return [{"id": c.id, "name": c.name, "slug": c.slug} for c in ancestors]

    def get_main_image(self, obj):
        img = obj.main_image
        if img:
            return ProductImageSerializer(img, context=self.context).data
        return None


class LeadRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = LeadRequest
        fields = ("id", "name", "company", "phone", "email", "message", "product")
        read_only_fields = ("id",)

    def validate_phone(self, value):
        digits = "".join(c for c in value if c.isdigit())
        if len(digits) < 10:
            raise serializers.ValidationError("Введите корректный номер телефона.")
        return value
