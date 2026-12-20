import API from "./api";

// Get wishlist items
export const getWishlist = async () => {
  const response = await API.get("wishlist/");
  return response.data;
};

// Add product to wishlist
export const addToWishlistAPI = async (productId) => {
  const response = await API.post("wishlist/", {
    product: productId,
  });

  return response.data;
};

// Remove product from wishlist
export const removeFromWishlistAPI = async (wishlistId) => {
  const response = await API.delete(`wishlist/${wishlistId}/`);
  return response.data;
};
