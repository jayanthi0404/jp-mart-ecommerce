import React, {useState, useEffect} from 'react'
import {Link, useParams } from 'react-router-dom'
import { categories } from '../data/categories';
import {getProducts} from '../services/productServices';
import { getCategories } from '../services/categoryService';
import ProductCard from '../components/product/ProductCard';

const CategoryPage = () => {
  const {slug} = useParams();
  
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoryData, productData] = await Promise.all([
          getCategories(),
          getProducts(),
        ]);

        setCategories(categoryData);
        setProducts(productData);
      } catch (error) {
        console.error("Error fetching category data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <h2>Loading category...</h2>;
  }

  const category = categories.find((item)=>item.slug === slug);
  if(!category){
    return <h2>Category not found</h2>
  }

  const categoryProducts = products.filter((item) => item.categoryId == category.id);

  return (
    <div className="categorypage-container">
      <h1>{category.name}</h1>
      <div className="categorypage-product-container">
        {categoryProducts.length > 0 ? (
          categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products available in this category.</p>
        )}
      </div>
    </div>
  )
}

export default CategoryPage;