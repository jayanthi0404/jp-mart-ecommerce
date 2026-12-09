import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEllipsisV } from "react-icons/fa";
import empty from "../assets/empty.png";
import Header from "../components/Header";
import ProductCard from "../components/product/ProductCard";
import { useSearch } from "../context/SearchContext";
import "../styles/wishlist.css";
import PageTransition from "../components/PageTransition";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../../services/slices/wishlistSlice";

function Wishlist() {
  const wishlist = useSelector((state)=>state.wishlist);
  const dispatch = useDispatch();
  const [openMenu, setOpenMenu] = useState(null);
  const { searchText } = useSearch();
  
  const filteredWishlist = wishlist.filter((product) =>
    product.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleRemoveWishlist = (id) => {
    dispatch(removeFromWishlist(id))
    setOpenMenu(null);
  };

  const toggleMenu = (id) => {
    if (openMenu === id) {
      setOpenMenu(null);
    } else {
      setOpenMenu(id);
    }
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

        {/* ================= EMPTY WISHLIST ================= */}

        {wishlist.length === 0 ? (
          <div className="empty">
            <img src={empty} alt="Empty wishlist" className="empty-image" />

            <h2>Your Wishlist is Empty</h2>

            <p>You haven't added any products to your wishlist yet.</p>

            <Link to="/home" className="continue-shopping">
              Continue Shopping...
            </Link>
          </div>
        ) : filteredWishlist.length === 0 ? (
          /* ================= NO SEARCH RESULT ================= */

          <div className="empty-wishlist">
            <h2>No Products Found</h2>

            <p>No wishlist products match "{searchText}".</p>
          </div>
        ) : (
          /* ================= WISHLIST PRODUCTS ================= */

          <div className="wishlist-product-details">
            {filteredWishlist.map((product) => (
              <div className="wishlist-product-card" key={product.id}>
                {/* ================= 3 DOT MENU ================= */}

                <div className="wishlist-menu">
                  <button
                    className="wishlist-menu-btn"
                    onClick={() => toggleMenu(product.id)}
                    title="More options"
                  >
                    <FaEllipsisV />
                  </button>

                  {openMenu === product.id && (
                    <div className="wishlist-dropdown">
                      <button onClick={() => handleRemoveWishlist(product.id)}>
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
