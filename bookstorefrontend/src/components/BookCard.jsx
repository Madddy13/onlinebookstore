import { useState } from "react";
import axios from "axios";

function BookCard({ book, onBookDeleted, onBookUpdated }) {

  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [price, setPrice] = useState(book.price);

  const handleDelete = async () => {
    try {

      await axios.delete(
        `http://localhost:8080/api/books/${book.id}`
      );

      onBookDeleted(book.id);

    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const handleUpdate = async () => {

    const updatedBook = {
      title: title,
      author: author,
      price: Number(price)
    };

    try {

      const response = await axios.put(
        `http://localhost:8080/api/books/${book.id}`,
        updatedBook
      );

      setIsEditing(false);
      onBookUpdated(response.data);
        

    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">

        <h3 className="text-xl font-bold mb-4">
          Edit Book
        </h3>

        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="text"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="number"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          className="border p-2 w-full mb-4 rounded"
        />

        <button
          onClick={handleUpdate}
          className="bg-green-600 text-white px-4 py-2 rounded mr-2 cursor-pointer hover:bg-green-700"
        >
          Save
        </button>

        <button
          onClick={() => setIsEditing(false)}
          className="bg-gray-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-gray-600"
        >
          Cancel
        </button>

      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">

      <h3 className="text-xl font-semibold">
        {book.title}
      </h3>

      <p className="text-gray-600 mt-2">
        {book.author}
      </p>

      <p className="text-lg font-bold mt-4">
        ₹{book.price}
      </p>

      <button
        onClick={() => setIsEditing(true)}
        className="bg-yellow-500 text-white px-4 py-2 rounded mt-4 mr-2 cursor-pointer hover:bg-yellow-600"
      >
        Edit
      </button>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4 mr-2 cursor-pointer hover:bg-blue-700"
      >
        Buy Now
      </button>

      <button
        onClick={handleDelete}
        className="bg-red-600 text-white px-4 py-2 rounded mt-4 cursor-pointer hover:bg-red-700"
      >
        Delete
      </button>

    </div>
  );
}

export default BookCard;