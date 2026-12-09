import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [message, setMessage] = useState("");

  const handleTrack = (e) => {
    e.preventDefault();

    if (!orderId.trim()) {
      setMessage("Please enter your order ID.");
      return;
    }

    setMessage(
      "Order tracking is not available yet. Please contact customer support for assistance.",
    );
  };

  return (
    <>
      <Header />
      <PageTransition>
        <div className="track-page">
          <section className="track-hero">
            <h1>Track Your Order</h1>
            <p>Check your order status with your order ID.</p>
          </section>

          <section className="track-content">
            <div className="track-card">
              <div className="track-icon">📦</div>

              <h2>Where Is My Order?</h2>

              <p className="track-description">
                Enter your order ID below to check your delivery status.
              </p>

              <form onSubmit={handleTrack}>
                <label htmlFor="orderId">Order ID</label>

                <input
                  id="orderId"
                  type="text"
                  placeholder="Enter your order ID"
                  value={orderId}
                  onChange={(e) => {
                    setOrderId(e.target.value);
                    setMessage("");
                  }}
                />

                <button type="submit">Track Order</button>
              </form>

              {message && (
                <p className="track-message" role="status">
                  {message}
                </p>
              )}

              <div className="track-help">
                <p>Need help with your order?</p>
                <a href="/contact-us">Contact Us</a>
              </div>
            </div>
          </section>
        </div>
      </PageTransition>
      <Footer />
    </>
  );
};

export default TrackOrder;
