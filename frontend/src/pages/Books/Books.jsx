import MainLayout from "../../layouts/MainLayout";
import BookList from "./BookList";
import AddBook from "./AddBook";

function Books() {
  return (
    <MainLayout>
      <h1>Books Page</h1>
      <AddBook />
      <BookList />
    </MainLayout>
  );
}

export default Books;