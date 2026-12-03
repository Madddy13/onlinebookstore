function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        Online Book Store
      </h1>

      <div className="flex gap-6">
        <button className="cursor-pointer hover:text-gray-200">
          Home
        </button>

        <button className="cursor-pointer hover:text-gray-200">
          Books
        </button>

        <button className="cursor-pointer hover:text-gray-200">
          Cart
        </button>
      </div>

    </nav>
  );
}

export default Navbar;