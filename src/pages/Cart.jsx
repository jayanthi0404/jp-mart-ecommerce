import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../../services/slices/cartSlices";
import { FaTrash } from "react-icons/fa";
import empty from "../assets/empty.png";
import "../styles/cart.css";
import Header from "../components/Header";
import PageTransition from "../components/PageTransition";

function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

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

          {cart.length === 0 ? (
            <div className="empty">
              <img src={empty} alt="Empty wishlist" className="empty-image" />

              <h2>
                {cart.length > 0
                  ? `You have ${cart.length} items in your cart`
                  : "Your cart is empty"}
              </h2>
              <p>You haven't added any products to your cart yet.</p>

              <Link to="/home" className="continue-shopping">
                Continue Shopping...
              </Link>
            </div>
          ) : (
            <div className="cart-content">
              <div className="cart-items">
                {cart.map((product) => (
                  <div className="cart-item" key={product.id}>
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
                        onClick={() => dispatch(decreaseQuantity(product.id))}
                      >
                        -
                      </button>

                      <span>{product.quantity}</span>

                      <button
                        onClick={() => dispatch(increaseQuantity(product.id))}
                      >
                        +
                      </button>
                    </div>

                    <div className="item-total">
                      ₹{product.price * product.quantity}
                    </div>

                    <button
                      className="remove-cart"
                      onClick={() => dispatch(removeFromCart(product.id))}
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
