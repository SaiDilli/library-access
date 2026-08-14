import { useEffect, useState } from "react";
import { getCategories } from "./CategoryService";

function CategoryList() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();

        setCategories(data.categories || data || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div>
      <h2>Book Categories</h2>

      <div className="category-grid">
        {categories.length === 0 ? (
          <p>No categories available</p>
        ) : (
          categories.map((category) => (
            <div
              className="category-card"
              key={category.id}
            >
              <h3>{category.name}</h3>

              <p>
                Total Books:
                {" "}
                {category._count?.books || 0}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CategoryList;