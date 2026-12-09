import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import ProductCard from "../components/product/ProductCard";
import { useSearch } from "../context/SearchContext";
import { products } from "../data/products";
import PageTransition from "../components/PageTransition";
import "../styles/brand.css"

function Brand() {
  const { brandName } = useParams();
  const [searchBrand, setSearchBrand] = useState("");
  const { searchText } = useSearch();

  const brands = [
    ...new Set(
      products.map((product) => product.brand).filter((brand) => brand),
    ),
  ];

  const filteredBrands = brands.filter((brand) =>
    brand.toLowerCase().includes(searchBrand.toLowerCase()),
  );

  const brandProducts = products.filter(
    (product) =>
      product.brand?.toLowerCase() ===
        decodeURIComponent(brandName || "").toLowerCase() &&
      product.name.toLowerCase().includes(searchText.trim().toLowerCase()),
  );
  return (
    <div>
      <Header />
      <PageTransition>
        <div className="brand-page">
          <div className="brand-heading">
            <h1>Shop by Brand</h1>
            <p>Explore products from your favourite brands</p>
          </div>

          <div className="brand-search">
            <input
              type="text"
              placeholder="Search brands..."
              value={searchBrand}
              onChange={(e) => setSearchBrand(e.target.value)}
            />
          </div>

          <div className="brand-list">
            {filteredBrands.length > 0 ? (
              filteredBrands.map((brand) => {
                const brandProductCount = products.filter(
                  (product) =>
                    product.brand?.toLowerCase() === brand.toLowerCase(),
                ).length;

                return (
                  <Link
                    key={brand}
                    to={`/brand/${encodeURIComponent(brand)}`}
                    className={`brand-card ${
                      brandName?.toLowerCase() === brand.toLowerCase()
                        ? "active-brand"
                        : ""
                    }`}
                  >
                    <div className="brand-name">{brand}</div>

                    <span className="brand-count">
                      {brandProductCount} Products
                    </span>
                  </Link>
                );
              })
            ) : (
              <div className="no-brand">
                <p>No brands found</p>
              </div>
            )}
          </div>

          {brandName && (
            <section className="brand-products">
              <div className="brand-product-heading">
                <div>
                  <h2>{decodeURIComponent(brandName)}</h2>

                  <p>
                    Explore products from{" "}
                    <strong>{decodeURIComponent(brandName)}</strong>
                  </p>
                </div>

                <span className="product-count">
                  {brandProducts.length} Products
                </span>
              </div>

              {brandProducts.length > 0 ? (
                <div className="brand-product-list">
                  {brandProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="no-products">
                  <h3>No products available</h3>

                  <p>There are no products available for this brand.</p>
                </div>
              )}
            </section>
          )}
        </div>
      </PageTransition>
    </div>
  );
}

export default Brand;
