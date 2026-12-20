import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../services/slices/cartSlices"
import wishlistReducer from "../services/slices/wishlistSlice"

export const store = configureStore({
  reducer: {
     cart : cartReducer,
     wishlist : wishlistReducer,

  },
});

store.subscribe(() => {
  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  const username = loggedInUser?.username;

  if (username) {
    const {cart, wishlist} = store.getState();

    localStorage.setItem(
      `cart_${username}`,
      JSON.stringify(cart)
    );

    localStorage.setItem(
      `wishlist_${username}`,
      JSON.stringify(wishlist)
    );
  }
});