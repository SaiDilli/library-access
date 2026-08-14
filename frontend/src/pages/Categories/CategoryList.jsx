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
      <h2>Category List</h2>

      {categories.length === 0 ? (
        <p>No categories available</p>
      ) : (
        categories.map((category) => (
          <div key={category.id}>
            <p>{category.name}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CategoryList;