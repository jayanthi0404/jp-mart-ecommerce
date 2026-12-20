import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

const OurStore = () => {
  const categories = [
    "Fruits & Vegetables",
    "Staples & Grains",
    "Dairy & Eggs",
    "Snacks & Branded Foods",
    "Personal Care",
    "Home Care",
    "Baby Care",
    "Beverages",
    "Bakery & Breakfast",
  ];

  return (
    <>
      <Header />
      <PageTransition>
        <div className="our-store-page">
          <section className="store-hero">
            <h1>Our Store</h1>
            <p>
              Everything you need for your everyday shopping, all in one place.
            </p>
          </section>

          <section className="store-content">
            <div className="store-intro">
              <h2>Explore Our Products</h2>
              <p>
                Discover a wide range of grocery products and household
                essentials. Browse our categories and find the products you need
                with ease.
              </p>
            </div>

            <div className="store-category-list">
              {categories.map((category, index) => (
                <div className="store-category" key={index}>
                  <span className="category-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{category}</h3>

                  <span className="category-arrow">→</span>
                </div>
              ))}
            </div>

            <div className="store-note">
              <h2>Easy Shopping Experience</h2>
              <p>
                Search for products, check prices, add items to your cart, and
                save your favourites to your wishlist.
              </p>
            </div>
          </section>
        </div>
      </PageTransition>
      <Footer />
    </>
  );
};

export default OurStore;
