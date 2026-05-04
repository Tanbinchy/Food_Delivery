import { Link } from "react-router-dom";
import { useCartState } from "../context/contextReducer";

const Navbar = () => {
  const cart = useCartState();
  return (
    <nav className="w-full bg-linear-to-tr from-blue-600 via-purple-600 to-indigo-600 text-white fixed top-0 left-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-5 px-6">
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-widest">FAAHH...</div>

        {/* Main Links */}
        <ul className="flex space-x-8 font-medium">
          <li>
            <Link
              to="/"
              className="relative px-1 hover:text-gray-200 transition-colors before:absolute before:bottom-0 before:left-0 before:h-0.5 before:w-0 before:bg-white before:transition-all hover:before:w-full"
            >
              Home
            </Link>
          </li>
          {localStorage.getItem("authToken") && (
            <li>
              <Link
                to="/myorders"
                className="relative px-1 hover:text-gray-200 transition-colors before:absolute before:bottom-0 before:left-0 before:h-0.5 before:w-0 before:bg-white before:transition-all hover:before:w-full"
              >
                My Order
              </Link>
            </li>
          )}
          <li className="relative">
            <Link
              to="/cart"
              className="relative px-1 hover:text-gray-200 transition-colors before:absolute before:bottom-0 before:left-0 before:h-0.5 before:w-0 before:bg-white before:transition-all hover:before:w-full"
            >
              My Cart
            </Link>

            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 text-white font-bold text-sm">
                {cart.length}
              </span>
            )}
          </li>
        </ul>

        {/* Auth Buttons */}
        <ul className="flex space-x-4">
          {!localStorage.getItem("authToken") ? (
            <>
              <li>
                <Link
                  to="/signin"
                  className="px-5 py-2 border border-white text-white rounded-full hover:bg-white hover:text-blue-600 transition-all shadow-md"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="px-5 py-2 border border-white text-white rounded-full hover:bg-white hover:text-blue-600 transition-all shadow-md"
                >
                  Sign Up
                </Link>
              </li>
            </>
          ) : (
            <li>
              <Link
                to="/signin"
                className="px-5 py-2 bg-gray-50 text-gray-800 rounded-full hover:bg-gray-300 transition-all shadow-md"
                onClick={() => {
                  localStorage.removeItem("authToken");
                }}
              >
                Sign Out
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
