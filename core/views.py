from django.shortcuts import render
from django.db.models import Count, Q
from products.models import Category, Product

# Create your views here.

def home(request):
    popular_categories = Category.objects.filter(
        is_active=True,
    ).annotate(
        product_count=Count(
            "products",
            filter=Q(
                products__is_active=True,
                products__is_available=True,
            ),
            distinct=True,   
        )
    ).filter(
        product_count__gt=0,
    ).order_by(
        "-product_count",
        "name",
    )[0:6]
    
    latest_products = Product.objects.filter(
        is_active=True,
        is_available=True,
    ).select_related(
        "category",
        "brand",
    ).prefetch_related(
        "images"
    ).order_by("-created_at",)[:20]
    
    special_offers = Product.objects.filter(
        is_active=True,
        is_available=True,
        discount_percent__gt=0,
    ).select_related(
        "category",
        "brand"
    ).prefetch_related(
        "images",
    ).order_by(
        "-discount_percent",
        "-created_at",
    )[:30]
    
    return render(
        request, 
        "core/home.html",
        {
            "popular_categories":popular_categories,
            "latest_products":latest_products,
            "special_offers": special_offers,
        }
    )