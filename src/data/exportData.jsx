
import { categories } from "./categories";
import { products } from "./products";

// Find the original image paths
const categoryImages = import.meta.glob(
  "../assets/categories/*",
  { eager: true, query: "?url", import: "default" }
);

const productImages = import.meta.glob(
  "../assets/products/*",
  { eager: true, query: "?url", import: "default" }
);

function getImagePath(image, imageList) {
  const found = Object.entries(imageList).find(
    ([path, url]) => url === image
  );

  return found ? found[0].replace("../", "src/") : null;
}

// Prepare category data
const categoryData = categories.map(category => ({
  ...category,
  image: getImagePath(category.image, categoryImages)
}));

// Prepare product data
const productData = products.map(product => ({
  ...product,
  image: getImagePath(product.image, productImages)
}));

// Export both datasets as JSON
window.exportJPMartData = () => {
  const data = {
    categories: categoryData,
    products: productData
  };

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "jp_mart_data.json";
  link.click();

  URL.revokeObjectURL(url);
};
