import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
// import "./ShippingPolicy.css";

const ShippingPolicy = () => {
  return (
    <>
      <Header />
      <PageTransition>
        <div className="shipping-page">
          <div className="shipping-heading">
            <h1>Shipping Policy</h1>
            <p>Everything you need to know about grocery delivery.</p>
          </div>

          <div className="shipping-content">
            <p className="shipping-intro">
              JP Mart aims to provide a convenient and reliable delivery
              experience for your grocery orders. Delivery availability and
              timing may depend on your location, product availability, and
              order status.
            </p>

            <section>
              <h2>1. Delivery Availability</h2>
              <p>
                Delivery is available only in locations supported by Digi Store.
                Please check whether your location is serviceable before placing
                an order.
              </p>
            </section>

            <section>
              <h2>2. Delivery Time</h2>
              <p>
                Estimated delivery times are displayed on the website when
                available. Actual delivery times may vary due to traffic,
                weather, product availability, or other unexpected
                circumstances.
              </p>
            </section>

            <section>
              <h2>3. Delivery Charges</h2>
              <p>
                Applicable delivery charges, if any, will be shown during
                checkout before the order is confirmed.
              </p>
            </section>

            <section>
              <h2>4. Order Processing</h2>
              <p>
                Orders are processed based on product availability and order
                confirmation. Some items may become unavailable after an order
                is placed.
              </p>
            </section>

            <section>
              <h2>5. Tracking Your Order</h2>
              <p>
                You can visit our Track Order page to check order tracking
                information when the tracking feature is available.
              </p>
              <Link to="/track-order" className="shipping-action">
                Track Your Order
              </Link>
            </section>

            <section>
              <h2>6. Delayed or Missing Orders</h2>
              <p>
                If your order is delayed or you have not received it within the
                estimated time, contact our support team with your order
                details.
              </p>
              <Link to="/contact-us" className="shipping-action">
                Contact Support
              </Link>
            </section>

            <section>
              <h2>7. Incorrect Delivery Details</h2>
              <p>
                Please provide accurate delivery information while placing your
                order. Incorrect or incomplete details may cause delivery
                delays.
              </p>
            </section>

            <p className="shipping-note">
              This is sample policy content for the Digi Store project. Update
              delivery timings, charges, and service areas according to your
              actual business rules.
            </p>
          </div>
        </div>
      </PageTransition>
      <Footer />
    </>
  );
};

export default ShippingPolicy;
