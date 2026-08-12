// components/Navbar.jsx

import {
  Moon,
  User,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Dropdown State
  const [open, setOpen] = useState(false);

  // Get User
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md px-10 py-4 flex items-center justify-between">

      {/* Logo */}
      <div className="flex items-center gap-2">

        <div className="w-7 h-7 rounded-full border border-blue-600 flex items-center justify-center text-blue-600">
          ✎
        </div>

        <h1 className="text-2xl font-semibold">
          Inkwell
        </h1>

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6 relative">

        {/* Theme Icon */}
        <button className="text-gray-700 hover:text-black transition">
          <Moon size={18} />
        </button>

        {/* If User NOT Logged In */}
        {!user ? (
          <>

            {/* Login */}
            <Link
              to="/login"
              className={`font-medium transition ${
                location.pathname === "/login"
                  ? "text-black"
                  : "text-gray-500 hover:text-black"
              }`}
            >
              Login
            </Link>

            {/* Signup */}
            <Link
              to="/register"
              className={`px-5 py-2 rounded-lg font-medium transition ${
                location.pathname === "/register"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              Sign Up
            </Link>

          </>
        ) : (

          /* User Profile */
          <div className="relative">

            {/* Profile Button */}
            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center"
            >
              <User size={18} />
            </button>

            {/* Dropdown */}
            {open && (

              <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">

                {/* User Info */}
                <div className="px-4 py-3 border-b">

                  <h3 className="font-semibold text-black">
                    {user.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {user.email}
                  </p>

                </div>

                {/* Dashboard */}
                <button
                  onClick={() => {
                    if (user.role === "author") {
                      navigate("/author");
                    } else {
                      navigate("/reader");
                    }

                    setOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-100 transition text-gray-700"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </button>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-3 text-red-600 hover:bg-red-50 transition"
                >
                  <LogOut size={16} />
                  Logout
                </button>

              </div>
            )}

          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;