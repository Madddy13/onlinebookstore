import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "./components/BookCard";
import AddBook from "./components/AddBook";
import Navbar from "./components/Navbar";

function App() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const handleBookAdded = (newBook) => {
    setBooks(prevBooks => [...prevBooks, newBook]);
  };

  const handleBookDeleted = (deletedBookId) => {
    setBooks(prevBooks =>
      prevBooks.filter(book => book.id !== deletedBookId)
    );
  };
  const handleBookUpdated = (updatedBook) => {

  setBooks(prevBooks =>
    prevBooks.map(book =>
      book.id === updatedBook.id
        ? updatedBook
        : book
    )
  );

};

  return (
    <div className="min-h-screen bg-purple-100">

      {/* <header className="bg-blue-600 text-white p-5">
        <h1 className="text-2xl font-bold">
          Online Book Store
        </h1>
      </header> */}
      <Navbar />

      <main className="p-8 max-w-6xl mx-auto">

        <AddBook onBookAdded={handleBookAdded} />

        <h2 className="text-3xl font-bold mb-6">
          Books
        </h2>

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

      </main>

    </div>
  );
}

export default App;