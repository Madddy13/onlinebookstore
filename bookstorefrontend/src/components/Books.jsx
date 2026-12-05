
import { useState, useEffect } from "react";
import axios from "axios";

import BookCard from "./BookCard";
import AddBook from "./AddBook";

function Books() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch books from Spring Boot backend
  useEffect(() => {

    axios
      .get("http://localhost:8080/api/books")

      .then(response => {
        setBooks(response.data);
      })

      .catch(error => {
        console.error(error);
        setError("Failed to load books.");
      })

      .finally(() => {
        setLoading(false);
      });

  }, []);

  // Add a new book
  const handleBookAdded = (newBook) => {
    setBooks(prevBooks => [...prevBooks, newBook]);
  };

  // Delete a book
  const handleBookDeleted = (deletedBookId) => {
    setBooks(prevBooks =>
      prevBooks.filter(book => book.id !== deletedBookId)
    );
  };

  // Update a book
  const handleBookUpdated = (updatedBook) => {
    setBooks(prevBooks =>
      prevBooks.map(book =>
        book.id === updatedBook.id ? updatedBook : book
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#F7EFE3] px-8 py-10">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-bold mb-6 text-[#30221C]">
          Explore Books
        </h2>

        <AddBook onBookAdded={handleBookAdded} />

        {loading && (
          <p className="text-lg text-gray-600">
            Loading books...
          </p>
        )}

        {error && (
          <p className="text-red-600 text-lg">
            {error}
          </p>
        )}

        {!loading && !error && books.length === 0 && (
          <p className="text-gray-600 text-lg">
            No books available.
          </p>
        )}

        {!loading && !error && books.length > 0 && (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {books.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onBookDeleted={handleBookDeleted}
                onBookUpdated={handleBookUpdated}
              />
            ))}

          </div>

        )}

      </div>
    </div>
  );
}

export default Books;
