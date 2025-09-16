import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

export default function Navbar() {
  const { isAdmin, logout } = useAuthContext();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <h1 className="font-extrabold text-3xl tracking-wide">
           <AutoAwesomeIcon/> Testimonials
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            {/* Show only when not admin */}
            {!isAdmin && (
              <>
                <Link
                  to="/"
                  className="hover:text-yellow-300 transition duration-300 font-medium"
                >
                  Home
                </Link>
                <Link
                  to="/submit"
                  className="hover:text-yellow-300 transition duration-300 font-medium"
                >
                  Submit
                </Link>
              </>
            )}

            {isAdmin ? (
              <button
                onClick={handleLogout}
                className="bg-red-500 px-5 py-2 rounded-full shadow hover:bg-red-600 transition duration-300"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/admin/login"
                className="bg-yellow-400 text-black px-5 py-2 rounded-full shadow hover:bg-yellow-500 transition duration-300"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3 bg-gradient-to-r from-blue-800 via-purple-700 to-pink-600">
          {/* Show only when not admin */}
          {!isAdmin && (
            <>
              <Link
                to="/"
                className="block hover:text-yellow-300 transition duration-300 font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/submit"
                className="block hover:text-yellow-300 transition duration-300 font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Submit
              </Link>
            </>
          )}

          {isAdmin ? (
            <button
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="w-full text-left bg-red-500 px-5 py-2 rounded-full shadow hover:bg-red-600 transition duration-300"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/admin/login"
              className="block bg-yellow-400 text-black px-5 py-2 rounded-full shadow hover:bg-yellow-500 transition duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
