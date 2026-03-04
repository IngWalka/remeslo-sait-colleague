from django.contrib.postgres.search import SearchQuery, SearchRank, SearchVector
from django.db.models import F, Q
from rest_framework import generics, filters, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.views import APIView
from django_filters.rest_framework import DjangoFilterBackend
import django_filters

from catalog.models import Category, Brand, Product, LeadRequest
from .serializers import (
    CategorySerializer,
    CategoryTreeSerializer,
    BrandSerializer,
    ProductListSerializer,
    ProductDetailSerializer,
    LeadRequestSerializer,
)


# ──────────────────────────────────────────────
# Категории
# ──────────────────────────────────────────────

class CategoryListView(generics.ListAPIView):
    serializer_class = CategorySerializer
    queryset = Category.objects.filter(is_active=True).select_related("parent")


class CategoryTreeView(APIView):
    """Дерево корневых категорий."""

    def get(self, request):
        roots = Category.objects.filter(parent=None, is_active=True)
        serializer = CategoryTreeSerializer(roots, many=True, context={"request": request})
        return Response(serializer.data)


class CategoryDetailView(generics.RetrieveAPIView):
    serializer_class = CategorySerializer
    queryset = Category.objects.filter(is_active=True)
    lookup_field = "slug"


# ──────────────────────────────────────────────
# Бренды
# ──────────────────────────────────────────────

class BrandListView(generics.ListAPIView):
    serializer_class = BrandSerializer
    queryset = Brand.objects.all().order_by("name")


# ──────────────────────────────────────────────
# Товары: фильтры
# ──────────────────────────────────────────────

class ProductFilter(django_filters.FilterSet):
    category = django_filters.CharFilter(method="filter_category")
    brand = django_filters.CharFilter(field_name="brand__slug")
    in_stock = django_filters.BooleanFilter(field_name="in_stock")
    price_type = django_filters.CharFilter(field_name="price_type")
    price_min = django_filters.NumberFilter(field_name="price", lookup_expr="gte")
    price_max = django_filters.NumberFilter(field_name="price", lookup_expr="lte")
    length_min = django_filters.NumberFilter(field_name="length_mm", lookup_expr="gte")
    length_max = django_filters.NumberFilter(field_name="length_mm", lookup_expr="lte")
    width_min = django_filters.NumberFilter(field_name="width_mm", lookup_expr="gte")
    width_max = django_filters.NumberFilter(field_name="width_mm", lookup_expr="lte")
    thickness_min = django_filters.NumberFilter(field_name="thickness_mm", lookup_expr="gte")
    thickness_max = django_filters.NumberFilter(field_name="thickness_mm", lookup_expr="lte")
    steel_grade = django_filters.CharFilter(field_name="steel_grade", lookup_expr="icontains")

    class Meta:
        model = Product
        fields = [
            "category", "brand", "in_stock", "price_type",
            "price_min", "price_max",
            "length_min", "length_max",
            "width_min", "width_max",
            "thickness_min", "thickness_max",
            "steel_grade",
        ]

    def filter_category(self, queryset, name, value):
        """Фильтрует по slug категории, включая все дочерние."""
        try:
            cat = Category.objects.get(slug=value, is_active=True)
            descendants = cat.get_descendants(include_self=True)
            return queryset.filter(category__in=descendants)
        except Category.DoesNotExist:
            return queryset.none()


# ──────────────────────────────────────────────
# Товары: views
# ──────────────────────────────────────────────

class ProductListView(generics.ListAPIView):
    serializer_class = ProductListSerializer
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_class = ProductFilter
    ordering_fields = ["name", "price", "created_at", "articul"]
    ordering = ["name"]

    def get_queryset(self):
        return (
            Product.objects.filter(is_active=True)
            .select_related("category", "brand")
            .prefetch_related("images")
        )


class ProductDetailView(generics.RetrieveAPIView):
    serializer_class = ProductDetailSerializer
    lookup_field = "articul"

    def get_queryset(self):
        return (
            Product.objects.filter(is_active=True)
            .select_related("category__parent__parent__parent__parent", "brand")
            .prefetch_related("images", "related_products__images")
        )


class ProductSearchView(generics.ListAPIView):
    """Полнотекстовый поиск по названию и артикулу (PostgreSQL FTS + русская морфология)."""

    serializer_class = ProductListSerializer

    def get_queryset(self):
        q = self.request.query_params.get("q", "").strip()
        if not q:
            return Product.objects.none()

        # Попытка FTS с русским конфигом
        try:
            search_query = SearchQuery(q, config="russian")
            qs = (
                Product.objects.filter(is_active=True, search_vector=search_query)
                .annotate(rank=SearchRank(F("search_vector"), search_query))
                .order_by("-rank")
                .select_related("category", "brand")
                .prefetch_related("images")
            )
            if qs.exists():
                return qs
        except Exception:
            pass

        # Fallback: icontains по названию и артикулу
        return (
            Product.objects.filter(
                is_active=True
            ).filter(
                Q(name__icontains=q) | Q(articul__icontains=q)
            )
            .select_related("category", "brand")
            .prefetch_related("images")
        )


class FeaturedProductsView(generics.ListAPIView):
    serializer_class = ProductListSerializer

    def get_queryset(self):
        return (
            Product.objects.filter(is_active=True, is_featured=True)
            .select_related("category", "brand")
            .prefetch_related("images")[:12]
        )


# ──────────────────────────────────────────────
# Заявки
# ──────────────────────────────────────────────

class LeadRequestCreateView(generics.CreateAPIView):
    serializer_class = LeadRequestSerializer
    queryset = LeadRequest.objects.all()

    def perform_create(self, serializer):
        lead = serializer.save()
        # TODO: отправить в CRM (amoCRM / Bitrix24)
        return lead


# ──────────────────────────────────────────────
# Системный эндпоинт
# ──────────────────────────────────────────────

@api_view(["GET"])
def health_check(request):
    return Response({"status": "ok", "service": "remeslo-api"})
