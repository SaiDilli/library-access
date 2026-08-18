import { useEffect, useState } from "react";

import {
  getBooks,
  issueBook,
  updateBook,
  deleteBook,
} from "./BookService";

import api from "../../services/api";

import ConfirmModal from "../../components/ConfirmModal";

function BookList() {
  const [books, setBooks] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [selectedBook, setSelectedBook] =
    useState(null);

  const [message, setMessage] =
    useState("");

  const fetchBooks = async () => {
    try {
      const data = await getBooks(
        search,
        page
      );

      setBooks(data.books || []);

      setTotalPages(
        data.pagination?.totalPages ||
          1
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [search, page]);

  const handleEdit = async (
    book
  ) => {
    const title = prompt(
      "Edit title",
      book.title
    );

    if (!title) {
      return;
    }

    const author = prompt(
      "Edit author",
      book.author
    );

    if (!author) {
      return;
    }

    try {
      await updateBook(book.id, {
        title,
        author,
      });

      setMessage(
        "Book updated successfully."
      );

      fetchBooks();
    } catch (error) {
      setMessage(
        "Failed to update book."
      );

      console.error(error);
    }
  };

  const handleIssue = async (
    book
  ) => {
    try {
      const dueDate = new Date();

      dueDate.setDate(
        dueDate.getDate() + 7
      );

      await issueBook({
        bookId: book.id,
        dueDate:
          dueDate.toISOString(),
      });

      setMessage(
        "Book issued successfully."
      );

      fetchBooks();
    } catch (error) {
      setMessage(
        error.response?.data
          ?.message ||
          "Failed to issue book."
      );

      console.error(error);
    }
  };

  const handleReserve =
    async (bookId) => {
      try {
        await api.post(
          "/reservations",
          {
            bookId,
          }
        );

        setMessage(
          "Book reserved successfully."
        );
      } catch (error) {
        setMessage(
          error.response?.data
            ?.message ||
            "Failed to reserve book."
        );
      }
    };

  const openDeleteModal = (
    book
  ) => {
    setSelectedBook(book);

    setIsModalOpen(true);
  };

  const handleDelete =
    async () => {
      try {
        await deleteBook(
          selectedBook.id
        );

        setMessage(
          "Book deleted successfully."
        );

        fetchBooks();
      } catch (error) {
        setMessage(
          "Failed to delete book."
        );

        console.error(error);
      }

      setIsModalOpen(false);
    };

  const getStatus = (book) => {
    if (
      book.availableCopies <= 0
    ) {
      return (
        <span className="status out-of-stock">
          Out of Stock
        </span>
      );
    }

    if (
      book.availableCopies <
      book.totalCopies
    ) {
      return (
        <span className="status issued">
          Issued
        </span>
      );
    }

    return (
      <span className="status available">
        Available
      </span>
    );
  };

  const totalBooks =
    books.length;

  const availableBooks =
    books.filter(
      (book) =>
        book.availableCopies ===
        book.totalCopies
    ).length;

  const issuedBooks =
    books.filter(
      (book) =>
        book.availableCopies >
          0 &&
        book.availableCopies <
          book.totalCopies
    ).length;

  const outOfStockBooks =
    books.filter(
      (book) =>
        book.availableCopies ===
        0
    ).length;

  return (
    <div>
      <h2>
        Library Collection
      </h2>

      {message && (
        <div className="notification">
          {message}
        </div>
      )}

      <div className="book-stats">
        <div className="stat-card">
          <h3>{totalBooks}</h3>

          <p>Total Books</p>
        </div>

        <div className="stat-card">
          <h3>
            {availableBooks}
          </h3>

          <p>Available</p>
        </div>

        <div className="stat-card">
          <h3>{issuedBooks}</h3>

          <p>Issued</p>
        </div>

        <div className="stat-card">
          <h3>
            {outOfStockBooks}
          </h3>

          <p>
            Out of Stock
          </p>
        </div>
      </div>

      <input
        className="search-box"
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(event) => {
          setSearch(
            event.target.value
          );

          setPage(1);
        }}
      />

      <div className="book-grid">
        {books.map((book) => (
          <div
            className="book-card"
            key={book.id}
          >
            <h3>
              {book.title}
            </h3>

            <p>
              Author:
              {" "}
              {book.author}
            </p>

            {getStatus(book)}

            <p>
              Copies:
              {" "}
              {
                book.availableCopies
              }
              /
              {book.totalCopies}
            </p>

            <div className="book-actions">
              <button
                onClick={() =>
                  handleEdit(book)
                }
              >
                ✏️ Edit
              </button>

              <button
                className="delete-button"
                onClick={() =>
                  openDeleteModal(
                    book
                  )
                }
              >
                🗑️ Delete
              </button>

              {book.availableCopies >
              0 ? (
                <button
                  onClick={() =>
                    handleIssue(
                      book
                    )
                  }
                >
                  📚 Issue
                </button>
              ) : (
                <button
                  onClick={() =>
                    handleReserve(
                      book.id
                    )
                  }
                >
                  🔖 Reserve
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          disabled={
            page === 1
          }
          onClick={() =>
            setPage(page - 1)
          }
        >
          Previous
        </button>

        <span>
          Page {page} of{" "}
          {totalPages}
        </span>

        <button
          disabled={
            page === totalPages
          }
          onClick={() =>
            setPage(page + 1)
          }
        >
          Next
        </button>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        title="Delete Book"
        message="Are you sure you want to delete this book?"
        onConfirm={
          handleDelete
        }
        onCancel={() =>
          setIsModalOpen(false)
        }
      />
    </div>
  );
}

export default BookList;