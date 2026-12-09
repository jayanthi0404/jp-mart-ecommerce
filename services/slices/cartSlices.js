import { createSlice } from "@reduxjs/toolkit";

// Get logged-in user's cart from LocalStorage
const getInitialCart = () => {
  try {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    const username = loggedInUser?.username;

    if (!username) return [];

    return JSON.parse(localStorage.getItem(`cart_${username}`)) || [];
  } catch {
    return [];
  }
};

const cartSlice = createSlice({
  name: "cart",

  initialState: getInitialCart(),

  reducers: {
    // Load cart
    loadCart: (state, action) => {
      return action.payload;
    },

    // Add product
    addToCart: (state, action) => {
      const product = action.payload;

      const existingProduct = state.find((item) => item.id === product.id);

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.push({
          ...product,
          quantity: 1,
        });
      }
    },

    // Remove product
    removeFromCart: (state, action) => {
      return state.filter((product) => product.id !== action.payload);
    },

    // Increase quantity
    increaseQuantity: (state, action) => {
      const product = state.find((item) => item.id === action.payload);

      if (product) {
        product.quantity += 1;
      }
    },

    // Decrease quantity
    decreaseQuantity: (state, action) => {
      const product = state.find((item) => item.id === action.payload);

      if (product) {
        // product.quantity -= 1;
        // if (product.quantity <= 0) {
        //   // return state.filter((item) => item.id !== action.payload);
        //   return state.filter((product) => product.quantity > 0);
        // }
        if (product.quantity === 1) {
          return state.filter((item) => item.id !== action.payload);
        }

        product.quantity -= 1;
      }
    },
  },
});

export const {
  loadCart,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
