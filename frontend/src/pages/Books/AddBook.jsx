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
    <div>
      <h2>Add Book</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
        />

        <br />
        <br />

        <button type="submit">
          Add
        </button>
      </form>
    </div>
  );
}

export default AddBook;