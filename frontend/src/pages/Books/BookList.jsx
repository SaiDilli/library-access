import { useEffect, useState } from "react";
import { getBooks } from "./BookService";

function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
       const data = await getBooks(search);

        setBooks(data.books || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchBooks();
  },[search]);

  return (
    <div>
      <h2>Book List</h2>
      <input
  type="text"
  placeholder="Search books..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

      {books.length === 0 ? (
        <p>No books available</p>
      ) : (
        books.map((book) => (
          <div key={book.id}>
            <div key={book.id}>
  <h3>{book.title}</h3>

  <p>Author: {book.author}</p>

  <hr />
</div>
          </div>
        ))
      )}
    </div>
  );
}

export default BookList;