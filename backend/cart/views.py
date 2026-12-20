
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404

from .models import Cart
from .serializers import CartSerializer
from products.models import Product


class CartView(APIView):
    permission_classes = [IsAuthenticated]

    # Get logged-in user's cart
    def get(self, request):
        cart_items = Cart.objects.filter(user=request.user)
        serializer = CartSerializer(cart_items, many=True)
        return Response(serializer.data)

    # Add product to cart
    def post(self, request):
        product_id = request.data.get("product")
        quantity = request.data.get("quantity", 1)

        if not product_id:
            return Response(
                {"error": "Product ID is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        product = get_object_or_404(Product, id=product_id)

        cart_item, created = Cart.objects.get_or_create(
            user=request.user,
            product=product,
            defaults={"quantity": quantity}
        )

        if not created:
            cart_item.quantity += int(quantity)
            cart_item.save()

        serializer = CartSerializer(cart_item)
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    # Update cart quantity
    def patch(self, request, cart_id):
        cart_item = get_object_or_404(
            Cart,
            id=cart_id,
            user=request.user
        )

        quantity = request.data.get("quantity")

        if quantity is None or int(quantity) < 1:
            return Response(
                {"error": "Quantity must be at least 1"},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart_item.quantity = int(quantity)
        cart_item.save()

        serializer = CartSerializer(cart_item)
        return Response(serializer.data)

    # Remove product from cart
    def delete(self, request, cart_id):
        cart_item = get_object_or_404(
            Cart,
            id=cart_id,
            user=request.user
        )

        cart_item.delete()
        return Response(
            {"message": "Product removed from cart"},
            status=status.HTTP_200_OK
        )
