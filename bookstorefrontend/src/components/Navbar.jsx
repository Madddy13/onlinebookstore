
import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  return (
    <nav className="w-full flex items-center gap-6
      bg-[oklch(27.9%_0.077_45.635)]
      backdrop-blur-lg
      border-b border-black/40
      px-4 py-2">

      <div className="flex items-center gap-3">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-10 h-10 text-white shrink-0"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
          />
        </svg>

        <div className="flex flex-col">
          <h1 className="text-white text-3xl font-bold leading-none">
            KitabAdda
          </h1>

          <p className="text-white text-xs uppercase tracking-widest mt-1">
            The Readers Hangout
          </p>
        </div>

      </div>

      <div className="flex gap-6 ml-auto text-lg font-semibold mr-4">

        <button
          onClick={() => navigate("/")}
          className="cursor-pointer font-normal text-white text-2xl hover:text-[oklch(90.1%_0.076_70.697)]"
        >
          Home
        </button>

        <button
          onClick={() => navigate("/books")}
          className="cursor-pointer font-normal text-white text-2xl hover:text-[oklch(90.1%_0.076_70.697)]"
        >
          Books
        </button>

        <button
          onClick={() => navigate("/cart")}
          className="cursor-pointer font-normal text-white text-2xl hover:text-[oklch(90.1%_0.076_70.697)]"
        >
          Cart
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
