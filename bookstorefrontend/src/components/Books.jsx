
import { useEffect, useState } from "react";
import axios from "axios";

import BookCard from "./BookCard";
import AddBook from "./AddBook";
import Navbar from "./Navbar";

function Books() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all books from backend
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

  // Add book
  const handleBookAdded = (newBook) => {
    setBooks(prevBooks => [...prevBooks, newBook]);
  };

  // Delete book
  const handleBookDeleted = (deletedBookId) => {
    setBooks(prevBooks =>
      prevBooks.filter(book => book.id !== deletedBookId)
    );
  };

  // Update book
  const handleBookUpdated = (updatedBook) => {
    setBooks(prevBooks =>
      prevBooks.map(book =>
        book.id === updatedBook.id ? updatedBook : book
      )
    );
  };

  return (

    <div className="min-h-screen bg-[oklch(90.1%_0.076_70.697)]">
       <Navbar/>
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-4xl font-bold text-[#30221C]">
              Explore Books
            </h1>

            <p className="text-gray-600 mt-2">
              Find your next favourite read at Kitab Adda.
            </p>
          </div>

        </div>

        <AddBook onBookAdded={handleBookAdded} />

        {loading && (
          <p className="text-gray-600 text-lg">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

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
