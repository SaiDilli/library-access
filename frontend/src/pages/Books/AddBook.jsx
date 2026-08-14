import { useState } from "react";

import { createBook } from "./BookService";

function AddBook() {
  const [title, setTitle] = useState("");

  const [author, setAuthor] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await createBook({
        title,
        author,
      });

      alert("Book added successfully");

      setTitle("");

      setAuthor("");
    } catch (error) {
      console.error(error);

      alert("Failed to add book");
    }
  };

  return (
    <div className="book-form-card">
      <h2>Add New Book</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(event) =>
            setAuthor(event.target.value)
          }
        />

        <button type="submit">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;