import Header from "../components/Header";
import ProductList from "../components/product/Productlist";
import ProductDetails from "../components/product/ProductDetails";
import { products } from "../data/products";
import PageTransition from "../components/PageTransition";
function ProductPage() {
  return (
    <div className="product-main">
      <Header />
      <PageTransition>
        <div>
          <ProductDetails />
          <div>
            <h2>You may also like</h2>
            <ProductList products={products} />
          </div>
        </div>
      </PageTransition>
    </div>
  );
}

export default ProductPage;
