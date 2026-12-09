import React from 'react'
import {Link, useParams } from 'react-router-dom'
import { categories } from '../data/categories';
import {products} from '../data/products';
import ProductCard from '../components/product/ProductCard';

const CategoryPage = () => {
  const {slug} = useParams();
  const category = categories.find((item)=>item.slug === slug);
  if(!category){
    return <h2>Category not found</h2>
  }
  const categoryProducts = products.filter((item) => item.categoryId == category.id);
  return (
    <div className="categorypage-container">
      <h1>{category.name}</h1>
      <div className="categorypage-product-container">
        {categoryProducts.map((product) => (

          <ProductCard key={product.id} product={product}/> 

        ))}
      </div>
    </div>
  )
}

export default CategoryPage;