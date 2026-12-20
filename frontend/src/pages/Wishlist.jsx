
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaEllipsisV } from "react-icons/fa";
import empty from "../assets/empty.png";
import Header from "../components/Header";
import ProductCard from "../components/product/ProductCard";
import { useSearch } from "../context/SearchContext";
import "../styles/wishlist.css";
import PageTransition from "../components/PageTransition";

import {
  getWishlist,
  removeFromWishlistAPI,
} from "../services/wishlistServices";

import { getProducts } from "../services/productServices";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState(null);

  const { searchText } = useSearch();

  // Fetch wishlist from Django
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const [wishlistData, products] = await Promise.all([
          getWishlist(),
          getProducts(),
        ]);

        const updatedWishlist = wishlistData
          .map((item) => {
            const product = products.find(
              (p) => p.id === item.product
            );

            if (!product) return null;

            return {
              ...product,
              wishlistId: item.id,
            };
          })
          .filter(Boolean);

        setWishlist(updatedWishlist);
      } catch (error) {
        console.error(
          "Wishlist fetching error:",
          error.response?.data || error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const filteredWishlist = wishlist.filter((product) =>
    product.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // Remove wishlist item
  const handleRemoveWishlist = async (wishlistId) => {
    try {
      await removeFromWishlistAPI(wishlistId);

      setWishlist((prevWishlist) =>
        prevWishlist.filter(
          (product) => product.wishlistId !== wishlistId
        )
      );

      setOpenMenu(null);
    } catch (error) {
      console.error("Wishlist remove error:", error);
      alert("Unable to remove product from wishlist.");
    }
  };

  const toggleMenu = (id) => {
    setOpenMenu(openMenu === id ? null : id);
  };

  return (
    <div className="wishlist-page">
      <Header />

      <PageTransition>
        <div className="wishlist-heading">
          <h2>My Wishlist</h2>

          <p>
            {wishlist.length > 0
              ? `You have ${wishlist.length} ${
                  wishlist.length === 1 ? "item" : "items"
                } in your wishlist`
              : "Save your favourite products here"}
          </p>
        </div>

        {loading ? (
          <p>Loading wishlist...</p>
        ) : wishlist.length === 0 ? (
          <div className="empty">
            <img
              src={empty}
              alt="Empty wishlist"
              className="empty-image"
            />

            <h2>Your Wishlist is Empty</h2>

            <p>You haven't added any products to your wishlist yet.</p>

            <Link to="/home" className="continue-shopping">
              Continue Shopping...
            </Link>
          </div>
        ) : filteredWishlist.length === 0 ? (
          <div className="empty-wishlist">
            <h2>No Products Found</h2>
            <p>No wishlist products match "{searchText}".</p>
          </div>
        ) : (
          <div className="wishlist-product-details">
            {filteredWishlist.map((product) => (
              <div
                className="wishlist-product-card"
                key={product.wishlistId}
              >
                <div className="wishlist-menu">
                  <button
                    className="wishlist-menu-btn"
                    onClick={() =>
                      toggleMenu(product.wishlistId)
                    }
                    title="More options"
                  >
                    <FaEllipsisV />
                  </button>

                  {openMenu === product.wishlistId && (
                    <div className="wishlist-dropdown">
                      <button
                        onClick={() =>
                          handleRemoveWishlist(product.wishlistId)
                        }
                      >
                        Delete Item
                      </button>
                    </div>
                  )}
                </div>

                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </PageTransition>
    </div>
  );
}

export default Wishlist;
