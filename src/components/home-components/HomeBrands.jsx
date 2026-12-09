import React from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";

function HomeBrands() {

  const brands = [
    ...new Set(
      products.map((product) => product.brand).filter(Boolean)
    ),
  ];

  return (
    <section className="home-brands">

      <div className="home-brands-heading">
        <div>
          <h2>Shop by Brand</h2>
          <p>Explore your favourite brands</p>
        </div>

        <Link to="/brand">See All →</Link>
      </div>

      <div className="home-brand-list">
        {brands.slice(0, 6).map((brand) => (

          <Link
            to={`/brand/${encodeURIComponent(brand)}`}
            className="home-brand-card"
            key={brand}
          >
            <h3 className="brands">{brand}</h3>
            <span>Explore Products →</span>
          </Link>

        ))}
      </div>

    </section>
  );
}

export default HomeBrands;