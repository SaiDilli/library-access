import MainLayout from "../../layouts/MainLayout";
import CategoryList from "./CategoryList";

function Categories() {
  return (
    <MainLayout>
      <h1>Categories Page</h1>

      <CategoryList />
    </MainLayout>
  );
}

export default Categories;