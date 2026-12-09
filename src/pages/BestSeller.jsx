import React from "react";
import Header from "../components/Header";
import PageTransition from "../components/PageTransition";
import "../styles/bestseller.css";
const Bestseller = () => {
  return (
      <div className="bestseller-containe">
        <Header />
        <PageTransition>
          <div>
            <div className="bestseller-heading">
              <h2>Best Seller</h2>
            </div>
          </div>
        </PageTransition>
      </div>
    
  );
};

export default Bestseller;
