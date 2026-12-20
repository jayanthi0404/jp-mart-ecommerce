import { useEffect, useState } from "react";
import { addToCartAPI } from "../../services/cartServices";
import { useParams } from "react-router-dom";
import { getProducts } from "../../services/productServices";
import "../../styles/productdetails.css";

function ProductDetails() {
  const { id } = useParams();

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

  const product = products.find((item) => item.id === Number(id));

  const [isWishlisted, setIsWishlisted] = useState(false);

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const username = loggedInUser?.username;

  // Check wishlist status
  useEffect(() => {
    if (!username || !product) {
      setIsWishlisted(false);
      return;
    }

    const wishlist =
      JSON.parse(localStorage.getItem(`wishlist_${username}`)) || [];

    const exists = wishlist.some((item) => item.id === product.id);
    setIsWishlisted(exists);
  }, [username, product]);
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  // Loading
  if (loading) {
    return <h2>Loading product...</h2>;
  }

  // Product not found
  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  // Calculate offer price
  const offerPrice = Math.round(
    product.price - (product.price * product.offer) / 100,
  );

  const hasOffer = product.offer > 0;

  // Handle wishlist
  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!username) {
      alert("Please login first");
      return;
    }

    const wishlist =
      JSON.parse(localStorage.getItem(`wishlist_${username}`)) || [];

    if (isWishlisted) {
      const updatedWishlist = wishlist.filter((item) => item.id !== product.id);

      localStorage.setItem(
        `wishlist_${username}`,
        JSON.stringify(updatedWishlist),
      );

      setIsWishlisted(false);
    } else {
      const updatedWishlist = [...wishlist, product];

      localStorage.setItem(
        `wishlist_${username}`,
        JSON.stringify(updatedWishlist),
      );

      setIsWishlisted(true);
    }
  };

  // Handle add to cart

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!username) {
      alert("Please login first");
      return;
    }

    if (product.stock <= 0) {
      alert("Product is out of stock");
      return;
    }

    try {
      await addToCartAPI(product.id, 1);

      alert("Product added to cart successfully!");
    } catch (error) {
      console.error("Add to cart error:", error.response?.data || error);
      alert("Unable to add product to cart. Please try again.");
    }
  };

  return (
    <div className="product-details">
      <div className="product-details-header">
        {/* Product Image */}
        {/* <div className="product-img">
          <img src={product.image} alt={product.name} />
        </div> */}

        <div className="product-img">
          <img
            src={product.image}
            alt={product.name}
            onClick={() => setIsImageZoomed(true)}
            title="Click to zoom"
          />
          <p className="zoom-hint">Click image to zoom ⤢</p>
        </div>

        {isImageZoomed && (
          <div
            className="image-zoom-overlay"
            onClick={() => setIsImageZoomed(false)}
          >
            <button
              className="zoom-close"
              onClick={() => setIsImageZoomed(false)}
              aria-label="Close image preview"
            >
              &times;
            </button>

            <img
              src={product.image}
              alt={product.name}
              className="zoomed-product-image"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}

        {/* Product Information */}
        <div className="product-content">
          <h1>{product.name}</h1>

          {/* Price and Offer */}
          <div className="product-main-price">
            <h2>
              ₹{hasOffer ? offerPrice : product.price}
              {hasOffer && (
                <>
                  <span className="old-price">
                    <del>₹{product.price}</del>
                  </span>

                  <span className="offer-price">{product.offer}% OFF</span>
                </>
              )}
            </h2>

            <p>({product.unit})</p>
            <p>Inclusive of all taxes</p>
          </div>

          {/* Stock and Delivery */}
          <div className="product-availability">
            <span className={product.stock > 0 ? "in-stock" : "out-stock"}>
              {product.stock > 0 ? "✔ In Stock" : "❌ Out of Stock"}
            </span>

            <span className="delivery">Delivery in {product.deliveryTime}</span>
          </div>

          {/* Add to Cart */}
          <button
            className="cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            {product.stock > 0 ? "Add To Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
