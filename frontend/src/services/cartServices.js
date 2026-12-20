import API from "./api";

// Get cart items
export const getCart = async () => {
  const response = await API.get("cart/");
  return response.data;
};

// Add product to cart
export const addToCartAPI = async (productId, quantity = 1) => {
  const response = await API.post("cart/", {
    product: productId,
    quantity: quantity,
  });

  return response.data;
};

// Update cart quantity
export const updateCartAPI = async (cartId, quantity) => {
  const response = await API.patch(`cart/${cartId}/`, {
    quantity: quantity,
  });

  return response.data;
};

// Remove product from cart
export const removeFromCartAPI = async (cartId) => {
  const response = await API.delete(`cart/${cartId}/`);
  return response.data;
};
