import React from "react";
import Header from "../components/Header";
import Categories from "../components/category/Categories";
import ProductList from "../components/product/Productlist";
import Footer from "../components/Footer";
import "../index.css";
import { products } from "../data/products";
import { useSearch } from "../context/SearchContext";
import PageTransition from "../components/PageTransition";
import { Link } from "react-router-dom";
import HomeBrands from "../components/home-components/HomeBrands";

const Home = () => {
  const { searchText } = useSearch();

  const newArrivals = [...products]
    .filter((product) => product.addedDate)
    .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
    .slice(0, 6)
    .filter((product) =>
      product.name.toLowerCase().includes(searchText.trim().toLowerCase()),
    );

  const offerProducts = products
    .filter((product) => product.offer > 0)
    .slice(0, 6)
    .filter((product) =>
      product.name.toLowerCase().includes(searchText.trim().toLowerCase()),
    );


  const brands = [
    ...new Set(
      products.map((product) => product.brand).filter(Boolean)
    ),
  ];
  return (
    <div>
      <Header />
      <PageTransition>
        <main>
          <h2 className="category-heading">Categories</h2>
          <Categories />
          <HomeBrands/>

          <div className="home-newarrival">
            <div className="home-newarrivals-heading">
              <h2>New Arrivals</h2>
              <div className="see-more-container">
                <Link to="/newarrival" className="see-more-btn">
                  See More →
                </Link>
              </div>
            </div>

            <ProductList products={newArrivals} />
          </div>

          <div className="home-offer">
            <div className="home-offer-heading">
              <h2>Offers</h2>
              <div className="see-more-container">
                <Link to="/offer" className="see-more-btn">
                  See More →
                </Link>
              </div>
            </div>
            <ProductList products={offerProducts} />
          </div>
        </main>
      </PageTransition>
      <Footer />
    </div>
  );
};

export default Home;
