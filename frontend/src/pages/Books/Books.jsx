import MainLayout from "../../layouts/MainLayout";

import AddBook from "./AddBook";

import BookList from "./BookList";

function Books() {
  return (
    <MainLayout>
      <h1 className="page-title">
        Book Management
      </h1>

      <AddBook />

      <BookList />
    </MainLayout>
  );
}

export default Books;