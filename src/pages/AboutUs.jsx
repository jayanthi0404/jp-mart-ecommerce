import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

const AboutUs = () => {
  return (
    
      <>
        <Header />

        <PageTransition>
          <div className="about-page">
          <section className="about-hero">
            <h1>About Digi Store</h1>
            <p>Your everyday grocery shopping, made simple and convenient.</p>
          </section>

          <section className="about-content">
            <h2>Who We Are</h2>
            <p>
              Digi Store is an online grocery shopping platform designed to make
              everyday shopping simple and convenient. Customers can explore
              grocery products, compare prices, and manage their shopping cart
              with ease.
            </p>

            <h2>Our Mission</h2>
            <p>
              Our mission is to provide a simple, convenient, and user-friendly
              online grocery shopping experience.
            </p>

            <h2>Our Vision</h2>
            <p>
              Our vision is to make everyday grocery shopping easier through
              technology and a well-organized digital platform.
            </p>

            <h2>What We Offer</h2>
            <ul>
              <li>Easy product browsing</li>
              <li>Organized product categories</li>
              <li>Convenient search functionality</li>
              <li>Shopping cart and wishlist features</li>
              <li>A user-friendly interface</li>
            </ul>
          </section>
        </div>
        </PageTransition>

        <Footer />
      </>
    
  );
};

export default AboutUs;
