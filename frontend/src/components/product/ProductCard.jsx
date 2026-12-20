
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import "../../styles/product.css";
import toast from "react-hot-toast";

import { addToCartAPI } from "../../services/cartServices";

import {
  getWishlist,
  addToWishlistAPI,
  removeFromWishlistAPI,
} from "../../services/wishlistServices";

function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistId, setWishlistId] = useState(null);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") ||
    sessionStorage.getItem("loggedInUser") ||
    "null"
  );

  const username = loggedInUser?.username;

  const offerPrice = Math.round(
    product.price - (product.price * product.offer) / 100
  );

  // Check wishlist status from Django
  useEffect(() => {
    const checkWishlist = async () => {
      if (!username) {
        setIsWishlisted(false);
        setWishlistId(null);
        return;
      }

      try {
        const data = await getWishlist();

        const existingItem = data.find(
          (item) => item.product === product.id
        );

        setIsWishlisted(!!existingItem);
        setWishlistId(existingItem?.id || null);
      } catch (error) {
        console.error("Wishlist status error:", error);
      }
    };

    checkWishlist();
  }, [username, product.id]);

  // Handle Wishlist
  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!username) {
      alert("Please login first");
      return;
    }

    if (wishlistLoading) return;

    setWishlistLoading(true);

    try {
      if (isWishlisted) {
        await removeFromWishlistAPI(wishlistId);

        setIsWishlisted(false);
        setWishlistId(null);

        toast.success("Removed from wishlist!");
      } else {
        const response = await addToWishlistAPI(product.id);

        setIsWishlisted(true);
        setWishlistId(response.id);

        toast.success("Added to wishlist!");
      }
    } catch (error) {
      console.error(
        "Wishlist error:",
        error.response?.data || error
      );

      toast.error("Unable to update wishlist!");
    } finally {
      setWishlistLoading(false);
    }
  };

  // Handle Add to Cart
  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!username) {
      alert("Please login first");
      return;
    }

    if (product.stock <= 0) {
      toast.error("Product is out of stock!");
      return;
    }

    try {
      await addToCartAPI(product.id, 1);
      toast.success("Added to Cart!");
    } catch (error) {
      console.error(
        "Add to cart error:",
        error.response?.data || error
      );

      toast.error("Unable to add product to cart!");
    }
  };

  return (
    <div className="product-card">
      <button
        className="wishlist-btn"
        onClick={handleWishlist}
        disabled={wishlistLoading}
        title={
          isWishlisted
            ? "Remove from wishlist"
            : "Add to wishlist"
        }
      >
        <FaHeart
          className="heart"
          style={{
            color: isWishlisted ? "red" : "gray",
          }}
        />
      </button>

      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>

      <Link
        to={`/product/${product.id}`}
        className="product-name"
      >
        <h4>{product.name}</h4>
      </Link>

      {product.offer > 0 ? (
        <div className="price-section">
          <p className="product-unit">{product.unit}</p>
          <span className="new-price">₹{offerPrice}</span>
          <del className="deleted-price">
            ₹{product.price}
          </del>
          <span className="offer">
            {product.offer}% OFF
          </span>
        </div>
      ) : (
        <div className="price-section">
          <p className="product-unit">{product.unit}</p>
          <span className="new-price">
            ₹{product.price}
          </span>
        </div>
      )}

      <button
        className="cart-btn"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
