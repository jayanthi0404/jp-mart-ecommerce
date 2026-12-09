import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../../services/slices/cartSlices";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import "../../styles/product.css";
import toast from "react-hot-toast";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../../services/slices/wishlistSlice";

function ProductCard({ product }) {
  const wishlist = useSelector((state) => state.wishlist);
  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const dispatch = useDispatch();
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const username = loggedInUser?.username;

  const offerPrice = Math.round(
    product.price - (product.price * product.offer) / 100,
  );

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!username) {
      alert("Please login first");
      return;
    }
    
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id))
      toast.success("Removed from wishlist!");
    } else {
      dispatch(addToWishlist(product));
      toast.success("Added to wishlist!");
    }
  };
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("ADD TO CART CLICKED");

    if (!username) {
      alert("Please login first");
      return;
    }

    dispatch(addToCart(product));

    toast.success("Added to Cart!");
  };

  return (
    <div className="product-card">
      <button
        className="wishlist-btn"
        onClick={handleWishlist}
        title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <FaHeart
          className="heart"
          style={{ color: isWishlisted ? "red" : "gray" }}
        />
      </button>
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>
      <Link to={`/product/${product.id}`} className="product-name">
        <h4>{product.name}</h4>
      </Link>

      {product.offer > 0 ? (
        <div className="price-section">
          <p className="product-unit">{product.unit}</p>
          <span className="new-price">₹{offerPrice}</span>
          <del className="deleted-price">₹{product.price}</del>
          <span className="offer">{product.offer}% OFF</span>
        </div>
      ) : (
        <div className="price-section">
          <p className="product-unit">{product.unit}</p>
          <span className="new-price">₹{product.price}</span>
        </div>
      )}
      {/* <button className="cart-btn" onClick={()=>{console.log("clicked")}}> Add to Cart </button> */}
      <button className="cart-btn" onClick={handleAddToCart}>
        {" "}
        Add to Cart{" "}
      </button>
      {/* <button className="cart-btn" onClick={handleAddToCart}> Add to Cart </button> */}
    </div>
  );
}

export default ProductCard;
