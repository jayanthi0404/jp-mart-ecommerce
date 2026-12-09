import React from "react";
import Header from "../components/Header";
import ProductList from "../components/product/Productlist";
import { products } from "../data/products";
import { useSearch } from "../context/SearchContext";
import "../styles/newarrivals.css";
import PageTransition from "../components/PageTransition";

function NewArrival() {
  const { searchText } = useSearch();

  const newProducts = products
    .filter((product) => product.addedDate)
    .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
    .slice(0, 30)
    .filter((product) =>
      product.name.toLowerCase().includes(searchText.trim().toLowerCase()),
    );

  return (
    <div className="new-arrivals-page">
      <Header />
      <PageTransition>
        <div className="new-arrivals-header">
          <h2>New Arrivals</h2>
          <p>Recently added products</p>

          {newProducts.length > 0 ? (
            <ProductList products={newProducts} />
          ) : (
            <div className="no-products">
              <h2>
                {searchText.trim() ? "No Products Found" : "No New Arrivals"}
              </h2>
              <p>
                {searchText.trim()
                  ? `No new arrival products found for "${searchText}".`
                  : "No new products were added in the last 7 days."}
              </p>
            </div>
          )}
        </div>
      </PageTransition>
    </div>
  );
}

export default NewArrival;
