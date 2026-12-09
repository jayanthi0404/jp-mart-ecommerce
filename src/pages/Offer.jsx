import React from "react";
import Header from "../components/Header";
import ProductList from "../components/product/Productlist";
import { products } from "../data/products";
import "../styles/offerpage.css";
import { useSearch } from "../context/SearchContext";
import PageTransition from "../components/PageTransition";

function Offer() {
  const { searchText } = useSearch();

  const offerProducts = products
    .filter((product) => product.offer > 0)
    .filter((product) =>
      product.name.toLowerCase().includes(searchText.trim().toLowerCase()),
    );

  return (
    <div className="offers-page">
      <Header />
      <PageTransition>
        <div>
          <div className="offer-header">
            <h2>Offers</h2>
            <p>Special offers and discounts</p>
          </div>

          {offerProducts.length > 0 ? (
            <ProductList products={offerProducts} />
          ) : (
            <div className="no-offers">
              <h2>No Products Found</h2>
              <p>
                {searchText.trim()
                  ? `No offer products found for "${searchText}".`
                  : "Currently there are no products on offer."}
              </p>
            </div>
          )}
        </div>
      </PageTransition>
    </div>
  );
}

export default Offer;
