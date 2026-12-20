import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import empty from "../assets/empty.png";
import "../styles/cart.css";
import Header from "../components/Header";
import PageTransition from "../components/PageTransition";

import {
  getCart,
  updateCartAPI,
  removeFromCartAPI,
} from "../services/cartServices";

import { getProducts } from "../services/productServices";

function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch cart items from Django
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const [cartData, products] = await Promise.all([
          getCart(),
          getProducts(),
        ]);

        const updatedCart = cartData
          .map((item) => {
            const product = products.find((p) => p.id === item.product);

            if (!product) return null;

            return {
              ...product,
              cartId: item.id,
              quantity: item.quantity,
            };
          })
          .filter(Boolean);

        setCart(updatedCart);
      } catch (error) {
        console.error("Cart fetching error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // Update quantity
  const handleQuantity = async (item, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await updateCartAPI(item.cartId, newQuantity);

      setCart((prevCart) =>
        prevCart.map((product) =>
          product.cartId === item.cartId
            ? { ...product, quantity: newQuantity }
            : product,
        ),
      );
    } catch (error) {
      console.error("Quantity update error:", error);
      alert("Unable to update quantity.");
    }
  };

  // Remove product
  const handleRemove = async (cartId) => {
    try {
      await removeFromCartAPI(cartId);

      setCart((prevCart) => prevCart.filter((item) => item.cartId !== cartId));
    } catch (error) {
      console.error("Remove cart error:", error);
      alert("Unable to remove product.");
    }
  };

  const totalPrice = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  return (
    <div>
      <Header />

      <PageTransition>
        <div>
          <div className="cart-header">
            <h2>My Cart</h2>
          </div>

          {loading ? (
            <p>Loading cart...</p>
          ) : cart.length === 0 ? (
            <div className="empty">
              <img src={empty} alt="Empty cart" className="empty-image" />

              <h2>Your cart is empty</h2>
              <p>You haven't added any products to your cart yet.</p>

              <Link to="/home" className="continue-shopping">
                Continue Shopping...
              </Link>
            </div>
          ) : (
            <div className="cart-content">
              <div className="cart-items">
                {cart.map((product) => (
                  <div className="cart-item" key={product.cartId}>
                    <div className="cart-image">
                      <img src={product.image} alt={product.name} />
                    </div>

                    <div className="cart-product-details">
                      <h3>{product.name}</h3>
                      <p>{product.unit}</p>

                      <span className="cart-price">₹{product.price}</span>
                    </div>

                    <div className="quantity">
                      <button
                        onClick={() =>
                          handleQuantity(product, product.quantity - 1)
                        }
                        disabled={product.quantity <= 1}
                      >
                        -
                      </button>

                      <span>{product.quantity}</span>

                      <button
                        onClick={() =>
                          handleQuantity(product, product.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <div className="item-total">
                      ₹{product.price * product.quantity}
                    </div>

                    <button
                      className="remove-cart"
                      onClick={() => handleRemove(product.cartId)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <h2>Cart Summary</h2>

                <div className="summary-row">
                  <span>Items</span>
                  <span>{cart.length}</span>
                </div>

                <div className="summary-row">
                  <span>Total</span>
                  <span className="total-price">₹{totalPrice}</span>
                </div>

                <button className="checkout-btn">Proceed to Checkout</button>
              </div>
            </div>
          )}
        </div>
      </PageTransition>
    </div>
  );
}

export default Cart;
