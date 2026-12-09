import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

const PrivacyPolicy = () => {
  return (
    <>
      <Header />
      <PageTransition>
        <div className="privacy-page">
          <div className="privacy-heading">
            <h1>Privacy Policy</h1>
            <p>Your privacy matters to us.</p>
          </div>

          <div className="privacy-content">
            <p className="privacy-intro">
              At JP Mart, we respect your privacy and aim to protect the
              personal information you provide while using our website.
            </p>

            <section>
              <h2>1. Information We Collect</h2>
              <p>
                We may collect information such as your name, email address,
                contact details, and account information when you register or
                use our services.
              </p>
            </section>

            <section>
              <h2>2. How We Use Your Information</h2>
              <p>We may use your information to:</p>
              <ul>
                <li>Create and manage your account.</li>
                <li>Provide product and shopping information.</li>
                <li>Manage your cart and wishlist.</li>
                <li>Respond to your questions and support requests.</li>
                <li>Improve our website and user experience.</li>
              </ul>
            </section>

            <section>
              <h2>3. Information Security</h2>
              <p>
                We aim to protect user information from unauthorized access.
                However, no online system can guarantee complete security.
              </p>
            </section>

            <section>
              <h2>4. Cookies and Local Storage</h2>
              <p>
                JP Mart may use browser storage to remember account details,
                cart items, and wishlist items. Information stored in your
                browser may remain there until it is removed.
              </p>
            </section>

            <section>
              <h2>5. Sharing of Information</h2>
              <p>
                Personal information should only be shared with third parties
                when necessary to provide a service or when required by
                applicable law.
              </p>
            </section>

            <section>
              <h2>6. Your Choices</h2>
              <p>
                You can review the information you provide and contact us if you
                have questions about your privacy or wish to request changes to
                your information.
              </p>
            </section>

            <section>
              <h2>7. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, please contact
                our support team.
              </p>
              <a href="/contact-us" className="privacy-contact-link">
                Contact Us
              </a>
            </section>
          </div>
        </div>
      </PageTransition>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
