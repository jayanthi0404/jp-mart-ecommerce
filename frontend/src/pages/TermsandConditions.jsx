import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

const TermsandConditions = () => {
  return (
    <>
      <Header />
      <PageTransition>
        <div className="terms-page">
          <div className="terms-heading">
            <h1>Terms and Conditions</h1>
            <p>Please read these terms before using JP Mart.</p>
          </div>

          <div className="terms-content">
            <p className="terms-intro">
              Welcome to JP Mart. By accessing or using this website, you
              agree to follow the terms described below. If you do not agree
              with these terms, please do not use the website.
            </p>

            <section>
              <h2>1. Use of the Website</h2>
              <p>
                You agree to use JP Mart for lawful purposes and provide
                accurate information when creating an account or placing an
                order.
              </p>
            </section>

            <section>
              <h2>2. User Accounts</h2>
              <p>
                Users are responsible for maintaining the confidentiality of
                their account credentials and for activities carried out through
                their accounts.
              </p>
            </section>

            <section>
              <h2>3. Products and Pricing</h2>
              <p>
                Product descriptions, images, prices, offers, and availability
                are displayed for customer reference. Prices and availability
                may change. We aim to keep product information accurate.
              </p>
            </section>

            <section>
              <h2>4. Orders and Payments</h2>
              <p>
                Orders are subject to product availability and confirmation.
                Applicable charges and payment details should be displayed
                before an order is confirmed.
              </p>
            </section>

            <section>
              <h2>5. Cancellations and Refunds</h2>
              <p>
                Order cancellations and refund requests are handled according to
                the applicable policies.
              </p>
              <Link to="/refund-policy" className="terms-link">
                Read Refund Policy
              </Link>
            </section>

            <section>
              <h2>6. Delivery</h2>
              <p>
                Delivery times and availability may vary depending on location,
                product availability, and other circumstances.
              </p>
              <Link to="/shipping-policy" className="terms-link">
                Read Shipping Policy
              </Link>
            </section>

            <section>
              <h2>7. Privacy</h2>
              <p>
                User information should be handled according to our Privacy
                Policy and the actual data practices of JP Mart.
              </p>
              <Link to="/privacy-policy" className="terms-link">
                Read Privacy Policy
              </Link>
            </section>

            <section>
              <h2>8. Website Content</h2>
              <p>
                Website content, layout, and design should not be copied or
                reused without appropriate permission.
              </p>
            </section>

            <section>
              <h2>9. Changes to These Terms</h2>
              <p>
                JP Mart may update these terms when necessary. Updated terms
                should be published on this page.
              </p>
            </section>

            <section>
              <h2>10. Contact Us</h2>
              <p>
                If you have questions about these terms, contact our support
                team.
              </p>
              <Link to="/contact-us" className="terms-link">
                Contact Support
              </Link>
            </section>

            <p className="terms-note">
              This is sample content for a student project, not reviewed legal
              advice. Before launching a real ecommerce service, update these
              terms to reflect actual business practices and applicable laws.
            </p>
          </div>
        </div>
      </PageTransition>
      <Footer />
    </>
  );
};

export default TermsandConditions;
