import os
import django
from pathlib import Path
from datetime import date
from django.core.files import File

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from products.models import Category, Product

BASE_DIR = Path(__file__).resolve().parent
ASSETS_DIR = BASE_DIR.parent / 'src' / 'assets'

# Category data
categories = [
    (1, "Fruits & Vegetables", "fruits-vegetables", "fruits.png"),
    (2, "Staples & Grains", "staples-grains", "staples.png"),
    (3, "Dairy & Eggs", "dairy-eggs", "dairy.png"),
    (4, "Snacks & Branded Foods", "snacks-branded-foods", "snacks.png"),
    (5, "Personal Care", "personal-care", "personal.png"),
    (6, "Home Care", "home-care", "home.png"),
    (7, "Baby Care", "baby-care", "baby.png"),
    (8, "Beverages", "beverages", "beverages.png"),
    (9, "Bakery & Breakfast", "bakery-breakfast", "bakeryandbreakfast.png"),
]

# Product data
products = [
    (1, 1, "Apple", None, "apple.png", 160, "1kg", 0, 0, "2026-11-11"),
    (2, 2, "India Gate Basmati Rice", "India Gate", "rice.png", 98, "1kg", 100, 0, "2026-11-11"),
    (3, 2, "Sunflower Oil", "Fortune", "oil.png", 110, "1L", 100, 10, "2026-10-20"),
    (4, 2, "Toor Dal", None, "dal.png", 112, "1kg", 100, 10, "2026-11-11"),
    (5, 3, "Aavin Milk", "aavin", "milk.png", 24, "500ml", 100, 10, "2026-10-20"),
    (6, 3, "Eggs", None, "eggs.png", 68, "12 pcs", 100, 10, "2026-10-20"),
    (7, 1, "Banana", None, "banana.png", 60, "1kg", 100, 0, "2026-11-11"),
    (8, 1, "Orange", None, "orange.png", 90, "1kg", 100, 10, "2026-09-25"),
    (9, 1, "Mango", None, "mango.png", 120, "1kg", 100, 10, "2026-09-25"),
    (10, 1, "Green Grapes", None, "greengrapes.png", 100, "500g", 100, 5, "2026-11-11"),
    (11, 1, "Black Grapes", None, "blackgrapes.png", 100, "500g", 100, 5, "2026-09-20"),
    (12, 2, "Wheat Flour", "svs", "svsWheatFlour.png", 130, "1kg", 100, 2, "2026-11-11"),
    (13, 2, "Rice Flour", "svs", "svsRiceFlour.png", 130, "1kg", 100, 2, "2026-10-20"),
    (14, 2, "Gram Flour", "svs", "svsGramFlour.png", 130, "1kg", 100, 2, "2026-11-11"),
    (15, 4, "Dark Fantacy", "ITC", "darkfantacy.png", 100, "1box", 100, 2, "2026-10-20"),
    (16, 4, "Marie Light", "ITC", "marielight.png", 10, "1 pack", 100, 1, "2026-11-11"),
    (17, 4, "Marie Gold", "ITC", "mariegold.png", 10, "1 pack", 100, 1, "2026-10-20"),
    (18, 4, "Milk bikis", "Britania", "milkbikis.png", 10, "1 pack", 100, 1, "2026-11-11"),
    (19, 4, "Jim Jam", "Britania", "jimjam.png", 10, "1 pack", 100, 1, "2026-10-20"),
    (20, 4, "Bourbon", "Britania", "bourbon.png", 10, "1 pack", 100, 1, "2026-11-11"),
    (21, 4, "50-50 Maska Chaka", "Britania", "fifty50MaskaChaska.png", 10, "1 pack", 100, 1, "2026-10-20"),
    (22, 4, "50-50 Sweet and Salt", "Britania", "fifty50SweetandSalt.png", 10, "1 pack", 100, 1, "2026-10-20"),
]

DELIVERY_TIME = "20 minutes"


def attach_image(instance, image_path, filename):
    if not image_path.exists():
        raise FileNotFoundError(f"Image not found: {image_path}")

    if not instance.image:
        with open(image_path, "rb") as image_file:
            instance.image.save(filename, File(image_file), save=True)


# Import categories
for category_id, name, slug, image_name in categories:
    category, created = Category.objects.update_or_create(
        id=category_id,
        defaults={
            "name": name,
            "slug": slug,
        }
    )

    attach_image(
        category,
        ASSETS_DIR / "categories" / image_name,
        image_name
    )

    print(f"Category: {name} - {'Created' if created else 'Updated'}")


# Import products
for product_data in products:
    (
        product_id,
        category_id,
        name,
        brand,
        image_name,
        price,
        unit,
        stock,
        offer,
        added_date
    ) = product_data

    product, created = Product.objects.update_or_create(
        id=product_id,
        defaults={
            "category_id": category_id,
            "name": name,
            "brand": brand,
            "price": price,
            "unit": unit,
            "stock": stock,
            "delivery_time": DELIVERY_TIME,
            "offer": offer,
            "added_date": date.fromisoformat(added_date),
        }
    )

    attach_image(
        product,
        ASSETS_DIR / "products" / image_name,
        image_name
    )

    print(f"Product: {name} - {'Created' if created else 'Updated'}")


print("\nJP Mart data import completed!")
print("Categories:", Category.objects.count())
print("Products:", Product.objects.count())
