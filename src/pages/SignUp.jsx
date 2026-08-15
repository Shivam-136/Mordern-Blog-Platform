// src/pages/SignUp.jsx

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Edit3 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  // Form States
  const [accountType, setAccountType] = useState("reader");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  // Signup Submit Handler
  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 3) {
      setError("Password must be at least 3 characters.");
      return;
    }

    // Register user in database/localStorage
    const result = signup(name, email, password, accountType);

    if (!result.success) {
      setError(result.message || "Failed to create account.");
      return;
    }

    // Redirect user to Login page so they can enter their credentials and sign in
    navigate("/login", {
      state: {
        registeredEmail: email.trim().toLowerCase(),
        message: "Account created successfully! Please sign in to continue.",
      },
    });
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-10 bg-white dark:bg-[#0b0f19] transition-colors">
      {/* Card */}
      <div className="w-full max-w-md border border-gray-200 dark:border-gray-800 rounded-2xl p-8 bg-white dark:bg-[#151c2e] shadow-xs">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 rounded-full bg-[#0062cc] text-white flex items-center justify-center shadow-xs">
            <Edit3 size={20} className="text-white" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
          Create an Account
        </h1>

        <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-1 mb-6">
          Join Inkwell to start reading or writing
        </p>

        {error && (
          <div className="mb-4 p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-medium text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSignup} className="space-y-4">
          {/* Name */}
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-1.5">
              Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#0f172a] rounded-lg px-3.5 py-2.5 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-blue-600 transition"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-1.5">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#0f172a] rounded-lg px-3.5 py-2.5 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-blue-600 transition"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-1.5">
              Password
            </label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#0f172a] rounded-lg px-3.5 py-2.5 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-blue-600 transition"
              required
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-1.5">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#0f172a] rounded-lg px-3.5 py-2.5 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-blue-600 transition"
              required
            />
          </div>

          {/* Account Type */}
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-1.5">
              Account Type
            </label>

            <div className="grid grid-cols-2 gap-3">
              {/* Reader */}
              <button
                type="button"
                onClick={() => setAccountType("reader")}
                className={`rounded-xl py-3 px-3 transition text-center cursor-pointer ${
                  accountType === "reader"
                    ? "border-2 border-blue-600 bg-blue-50/60 dark:bg-blue-950/40"
                    : "border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#0f172a] hover:border-gray-400 dark:hover:border-gray-600"
                }`}
              >
                <div className="font-semibold text-sm text-gray-900 dark:text-white">
                  Reader
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                  Read articles
                </div>
              </button>

              {/* Author */}
              <button
                type="button"
                onClick={() => setAccountType("author")}
                className={`rounded-xl py-3 px-3 transition text-center cursor-pointer ${
                  accountType === "author"
                    ? "border-2 border-blue-600 bg-blue-50/60 dark:bg-blue-950/40"
                    : "border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#0f172a] hover:border-gray-400 dark:hover:border-gray-600"
                }`}
              >
                <div className="font-semibold text-sm text-gray-900 dark:text-white">
                  Author
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                  Write & publish
                </div>
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#0062cc] hover:bg-[#0052ad] text-white py-2.5 rounded-lg text-sm font-medium transition cursor-pointer mt-2"
          >
            Create Account
          </button>
        </form>

        {/* Bottom */}
        <p className="text-center text-gray-500 dark:text-gray-400 text-xs mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;