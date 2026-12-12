
import json
import shutil
from pathlib import Path

from django.conf import settings
from django.db import transaction

from products.models import Category, Product


# Project folders
BASE_DIR = Path(settings.BASE_DIR)
FRONTEND_DIR = BASE_DIR.parent

# Read exported React data
json_file = BASE_DIR / "jp_mart_data.json"

with open(json_file, "r", encoding="utf-8") as file:
    data = json.load(file)


def copy_image(image_path, folder):
    if not image_path:
        return None

    source = FRONTEND_DIR / image_path

    if not source.exists():
        raise FileNotFoundError(f"Image not found: {source}")

    destination_folder = Path(settings.MEDIA_ROOT) / folder
    destination_folder.mkdir(parents=True, exist_ok=True)

    destination = destination_folder / source.name
    shutil.copy2(source, destination)

    return f"{folder}/{source.name}"


@transaction.atomic
def import_data():

    # Import categories
    for category in data["categories"]:

        image_name = copy_image(
            category["image"], "categories"
        )

        Category.objects.update_or_create(
            id=category["id"],
            defaults={
                "name": category["name"],
                "slug": category["slug"],
                "image": image_name,
            }
        )

    print("Categories imported successfully!")

    # Import products
    for product in data["products"]:

        image_name = copy_image(
            product["image"], "products"
        )

        Product.objects.update_or_create(
            id=product["id"],
            defaults={
                "category_id": product["categoryId"],
                "name": product["name"],
                "brand": product.get("brand"),
                "image": image_name,
                "price": product["price"],
                "unit": product["unit"],
                "stock": product["stock"],
                "delivery_time": product["deliveryTime"],
                "offer": product["offer"],
                "added_date": product["addedDate"],
            }
        )

    print("Products imported successfully!")


import_data()

print("JP Mart data import completed!")
