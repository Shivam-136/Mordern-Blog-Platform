// src/components/Navbar.jsx

import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogOut, LayoutDashboard, PenSquare, Edit3, Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { darkMode, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/login");
  };

  const userInitial = (user?.name || "S")[0].toUpperCase();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md px-6 sm:px-12 py-3 flex items-center justify-between transition-colors">
      {/* Logo */}
      <Link to="/reader" className="flex items-center gap-2 group">
        <Edit3 className="text-[#0062cc] dark:text-blue-400" size={20} />
        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          Inkwell
        </h1>
      </Link>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle Button */}
        <button
          type="button"
          onClick={toggleTheme}
          className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition cursor-pointer p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle Theme"
        >
          {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
        </button>

        {/* If User NOT Logged In */}
        {!user ? (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className={`text-sm font-medium transition ${
                location.pathname === "/login"
                  ? "text-black dark:text-white font-semibold"
                  : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
              }`}
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-[#0062cc] hover:bg-[#0052ad] text-white text-sm font-medium px-4 py-1.5 rounded-lg transition"
            >
              Sign Up
            </Link>
          </div>
        ) : (
          /* User Profile with Avatar & Name */
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 hover:opacity-90 transition cursor-pointer py-1 px-1 rounded-full"
            >
              <div className="w-8 h-8 rounded-full bg-[#0062cc] text-white font-bold flex items-center justify-center text-xs">
                {userInitial}
              </div>
              <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                {user.name || "shivam"}
              </span>
            </button>

            {/* Dropdown Menu */}
            {open && (
              <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-[#1e293b] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg overflow-hidden py-1.5 animate-fade-in z-50">
                <div className="px-4 py-2.5 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm truncate">
                    {user.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                  <span className="inline-block mt-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase">
                    {user.role || "Reader"}
                  </span>
                </div>

                <button
                  onClick={() => {
                    navigate(user.role === "author" ? "/author" : "/reader");
                    setOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 text-sm font-medium transition cursor-pointer"
                >
                  <LayoutDashboard size={15} className="text-gray-400" />
                  <span>Dashboard</span>
                </button>

                {user.role === "author" && (
                  <button
                    onClick={() => {
                      navigate("/create");
                      setOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 text-sm font-medium transition cursor-pointer"
                  >
                    <PenSquare size={15} className="text-gray-400" />
                    <span>Create Article</span>
                  </button>
                )}

                <div className="border-t border-gray-100 dark:border-gray-700 mt-1 pt-1">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 text-sm font-medium transition cursor-pointer"
                  >
                    <LogOut size={15} />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;