import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
// import "./RefundPolicy.css";

const RefundPolicy = () => {
  return (
    <>
      <Header />
      <PageTransition>
        <div className="refund-page">
          <div className="refund-heading">
            <h1>Refund Policy</h1>
            <p>Our policy for refunds and order-related issues.</p>
          </div>

          <div className="refund-content">
            <p className="refund-intro">
              At JP Mart, we aim to provide a smooth and convenient grocery
              shopping experience. If you face any issues with your order,
              please contact our support team for assistance.
            </p>

            <section>
              <h2>1. Eligibility for Refunds</h2>
              <p>A refund request may be considered in situations such as:</p>
              <ul>
                <li>You received a damaged or defective product.</li>
                <li>You received an incorrect item.</li>
                <li>Your order was cancelled but payment was collected.</li>
                <li>You were charged more than the correct order amount.</li>
              </ul>
            </section>

            <section>
              <h2>2. How to Request a Refund</h2>
              <p>To request a refund, follow these steps:</p>
              <ol>
                <li>Keep your order details available.</li>
                <li>Contact our support team with the issue.</li>
                <li>Provide product details and photos if necessary.</li>
                <li>Wait for the support team to review your request.</li>
              </ol>
            </section>

            <section>
              <h2>3. Refund Processing</h2>
              <p>
                Approved refunds will be processed according to the payment
                method and applicable payment-provider procedures. The actual
                processing time may vary.
              </p>
            </section>

            <section>
              <h2>4. Perishable Products</h2>
              <p>
                For fresh fruits, vegetables, dairy products, and other
                perishable items, please report quality or delivery issues as
                soon as possible after receiving the order.
              </p>
            </section>

            <section>
              <h2>5. Order Cancellation</h2>
              <p>
                Cancellation requests depend on the order status. If an order
                has already been prepared or dispatched, cancellation may not be
                possible.
              </p>
            </section>

            <section>
              <h2>6. Need Help?</h2>
              <p>
                If you have questions about a refund or an order issue, please
                contact us.
              </p>
              <Link to="/contactus" className="refund-contact-btn">
                Contact Support
              </Link>
            </section>

            <p className="refund-note">
              This is sample policy content for the Digi Store project. Update
              it according to your actual refund, cancellation, and payment
              procedures before publishing.
            </p>
          </div>
        </div>
      </PageTransition>
      <Footer />
    </>
  );
};

export default RefundPolicy;
