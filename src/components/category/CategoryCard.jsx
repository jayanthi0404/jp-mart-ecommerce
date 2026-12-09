import {Link} from "react-router-dom"

function CategoryCard({ category }) {
  return (
    <Link 
      to={`/category/${category.slug}`} 
      className="category-card"
    >
      <img src={category.image} alt={category.name} />

      <h4>{category.name}</h4>
    </Link>
  );
}

export default CategoryCard;




