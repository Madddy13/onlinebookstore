import { useState } from "react";
import axios from "axios";

function AddBook({ onBookAdded }) {

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (event) => {

    event.preventDefault();

    const newBook = {
      title: title,
      author: author,
      price: Number(price)
    };

    axios
      .post("http://localhost:8080/api/books", newBook)
      .then(response => {
        onBookAdded(response.data);

        setTitle("");
        setAuthor("");
        setPrice("");
      })
      .catch(error => {
        console.error(error);
      });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md mb-8"
    >

      <h2 className="text-2xl font-bold mb-4">
        Add Book
      </h2>

      <input
        type="text"
        placeholder="Book title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="border p-2 w-full mb-3 rounded"
      />

      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(event) => setAuthor(event.target.value)}
        className="border p-2 w-full mb-3 rounded"
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        className="border p-2 w-full mb-3 rounded"
      />

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Add Book
      </button>

    </form>
  );
}

export default AddBook;