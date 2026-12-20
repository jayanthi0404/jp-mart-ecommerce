import { createSlice } from "@reduxjs/toolkit";
import { loadCart } from "./cartSlices";

const getInitialWishlist = () => {
    try{
        const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
        const username = loggedInUser?.username;
        if(!username) return [];
        return JSON.parse(localStorage.getItem(`wishlist_${username}`)) || [];
    }
    catch{
        return [];
    }
};

const wishlistSlice =createSlice({
    name: "wishlist",
    initialState: getInitialWishlist(),
    reducers: {
        loadwishlist: (state,action) => {
            return action.payload;
        },

        removeFromWishlist: (state,action) => {
            return state.filter((product) => product.id !== action.payload);
        },

        addToWishlist: (state,action) => {
            const product = action.payload;
            const exists = state.find((item) => item.id === product.id) ;

            if (!exists){
                state.push(product)
            }
        },

    }
});

export const {loadwishlist, removeFromWishlist, addToWishlist} = wishlistSlice.actions;
export default wishlistSlice.reducer;