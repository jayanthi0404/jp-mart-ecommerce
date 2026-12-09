import { categories } from "../../data/categories";
import CategoryCard from "./CategoryCard";

function Categories() {
  
  return (
    <div className="categories-container">

      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
        />
      ))}

    </div>
  );
}

export default Categories;