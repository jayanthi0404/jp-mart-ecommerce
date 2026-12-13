import API from "./api";

export const getProducts = async () => {
  const response = await API.get("products/");

  return response.data.map((product) => ({
    ...product,
    categoryId: product.category,
    price: Number(product.price),
    offer: Number(product.offer),
    stock: Number(product.stock),
    deliveryTime: product.delivery_time,
    addedDate: product.added_date,
  }));
};
