import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import ProductList from "../components/product/Productlist";
import { getProducts } from "../services/productServices";
import { useSearch } from "../context/SearchContext";
import "../styles/newarrivals.css";
import PageTransition from "../components/PageTransition";

function NewArrival() {
  const { searchText } = useSearch();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const newProducts = [...products]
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
          <p>Explore our latest products added in the last 30 days.</p>

          {loading ? (
            <h2>Loading new arrivals...</h2>
          ) : newProducts.length > 0 ? (
            <ProductList products={newProducts} />
          ) : (
            <div className="no-products">
              <h2>
                {searchText.trim() ? "No Products Found" : "No New Arrivals"}
              </h2>
              <p>
                {searchText.trim()
                  ? `No new arrival products found for "${searchText}".`
                  : "No new products were added recently."}
              </p>
            </div>
          )}
        </div>
      </PageTransition>
    </div>
  );
}

export default NewArrival;
