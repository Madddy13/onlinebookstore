function Navbar() {
  return (
    <nav className="  w-full flex items-center gap-6
  bg-purple-950/90
  backdrop-blur-lg
  border-b border-cyan-400/20
  shadow-[0_4px_20px_rgba(34,211,238,0.15)]
  px-8 py-4 ">
      <h1 className="text-white text-6xl font-bold flex">
        Online Book Store
      </h1>
      <div className="flex gap-6 ml-auto text-lg font-semibold mr-4">
        <button className="cursor-pointer  text-white text-3xl hover:text-black">
          Home
        </button>
        <button className="cursor-pointer  text-white text-3xl hover:text-black">
          Books
        </button>
        <button className="cursor-pointer  text-white text-3xl hover:text-black">
          Cart
        </button>
      </div>

    </nav>
  );
}

export default Navbar;