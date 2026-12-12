from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=150, unique=True)

    image = models.ImageField(
        upload_to='categories/',
        blank=True,
        null=True
    )

    def __str__(self):
        return self.name


class Product(models.Model):
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name='products'
    )

    name = models.CharField(max_length=200)
    brand = models.CharField(max_length=100, blank=True, null=True)

    image = models.ImageField(
        upload_to='products/',
        blank=True,
        null=True
    )

    price = models.DecimalField(max_digits=10, decimal_places=2)
    unit = models.CharField(max_length=50)

    stock = models.PositiveIntegerField(default=0)
    delivery_time = models.CharField(max_length=50)

    offer = models.PositiveIntegerField(default=0)
    added_date = models.DateField()

    def __str__(self):
        return self.name
