from django.urls import path
from . import views

urlpatterns = [
    # Health
    path("health/", views.health_check, name="health"),

    # Категории
    path("categories/", views.CategoryListView.as_view(), name="category-list"),
    path("categories/tree/", views.CategoryTreeView.as_view(), name="category-tree"),
    path("categories/<slug:slug>/", views.CategoryDetailView.as_view(), name="category-detail"),

    # Бренды
    path("brands/", views.BrandListView.as_view(), name="brand-list"),

    # Товары
    path("products/", views.ProductListView.as_view(), name="product-list"),
    path("products/search/", views.ProductSearchView.as_view(), name="product-search"),
    path("products/featured/", views.FeaturedProductsView.as_view(), name="product-featured"),
    path("products/<str:articul>/", views.ProductDetailView.as_view(), name="product-detail"),

    # Заявки
    path("leads/", views.LeadRequestCreateView.as_view(), name="lead-create"),
]
