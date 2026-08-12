// pages/Signup.jsx

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { BookOpen, PenSquare } from "lucide-react";

const Signup = ({ darkMode }) => {
  const navigate = useNavigate();

  // States
  const [accountType, setAccountType] =
    useState("reader");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Signup Function
  const handleSignup = (e) => {
    e.preventDefault();

    // Password Check
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // User Object
    const user = {
      name,
      email,
      password,
      role: accountType,
    };

    // Save User
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    alert("Account Created Successfully");

    navigate("/login");
  };

  return (
    <div
      className={`min-h-screen flex items-start justify-center pt-10 px-4 transition-all duration-300 ${
        darkMode
          ? "bg-black"
          : "bg-[#fafafa]"
      }`}
    >

      {/* Card */}
      <div
        className={`w-full max-w-sm border rounded-2xl p-6 shadow-sm transition-all duration-300 ${
          darkMode
            ? "bg-[#111111] border-gray-800"
            : "bg-white border-gray-200"
        }`}
      >

        {/* Logo */}
        <div className="flex justify-center mb-4">

          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl">
            ✎
          </div>

        </div>

        {/* Heading */}
        <h1
          className={`text-3xl font-bold text-center ${
            darkMode
              ? "text-white"
              : "text-black"
          }`}
        >
          Create Account
        </h1>

        <p className="text-center text-gray-500 text-sm mt-2 mb-6">
          Join Inkwell to start reading or writing
        </p>

        {/* Form */}
        <form
          onSubmit={handleSignup}
          className="space-y-4"
        >

          {/* Name */}
          <div>

            <label
              className={`text-sm font-medium block mb-2 ${
                darkMode
                  ? "text-white"
                  : "text-black"
              }`}
            >
              Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 transition ${
                darkMode
                  ? "bg-black border-gray-700 text-white"
                  : "bg-white border-gray-300 text-black"
              }`}
            />

          </div>

          {/* Email */}
          <div>

            <label
              className={`text-sm font-medium block mb-2 ${
                darkMode
                  ? "text-white"
                  : "text-black"
              }`}
            >
              Email
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 transition ${
                darkMode
                  ? "bg-black border-gray-700 text-white"
                  : "bg-white border-gray-300 text-black"
              }`}
            />

          </div>

          {/* Password */}
          <div>

            <label
              className={`text-sm font-medium block mb-2 ${
                darkMode
                  ? "text-white"
                  : "text-black"
              }`}
            >
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 transition ${
                darkMode
                  ? "bg-black border-gray-700 text-white"
                  : "bg-white border-gray-300 text-black"
              }`}
            />

          </div>

          {/* Confirm Password */}
          <div>

            <label
              className={`text-sm font-medium block mb-2 ${
                darkMode
                  ? "text-white"
                  : "text-black"
              }`}
            >
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
              className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 transition ${
                darkMode
                  ? "bg-black border-gray-700 text-white"
                  : "bg-white border-gray-300 text-black"
              }`}
            />

          </div>

          {/* Account Type */}
          <div>

            <label
              className={`text-sm font-medium block mb-3 ${
                darkMode
                  ? "text-white"
                  : "text-black"
              }`}
            >
              Account Type
            </label>

            <div className="grid grid-cols-2 gap-3">

              {/* Reader */}
              <button
                type="button"
                onClick={() =>
                  setAccountType("reader")
                }
                className={`border rounded-xl py-3 px-3 transition text-left ${
                  accountType === "reader"
                    ? "border-blue-600 bg-blue-50"
                    : darkMode
                    ? "border-gray-700"
                    : "border-gray-300"
                }`}
              >

                <BookOpen
                  size={20}
                  className={`mb-2 ${
                    accountType === "reader"
                      ? "text-blue-600"
                      : "text-gray-500"
                  }`}
                />

                <h3
                  className={`font-semibold text-base ${
                    darkMode
                      ? "text-white"
                      : "text-black"
                  }`}
                >
                  Reader
                </h3>

                <p className="text-xs text-gray-500">
                  Read articles
                </p>

              </button>

              {/* Author */}
              <button
                type="button"
                onClick={() =>
                  setAccountType("author")
                }
                className={`border rounded-xl py-3 px-3 transition text-left ${
                  accountType === "author"
                    ? "border-blue-600 bg-blue-50"
                    : darkMode
                    ? "border-gray-700"
                    : "border-gray-300"
                }`}
              >

                <PenSquare
                  size={20}
                  className={`mb-2 ${
                    accountType === "author"
                      ? "text-blue-600"
                      : "text-gray-500"
                  }`}
                />

                <h3
                  className={`font-semibold text-base ${
                    darkMode
                      ? "text-white"
                      : "text-black"
                  }`}
                >
                  Author
                </h3>

                <p className="text-xs text-gray-500">
                  Write & publish
                </p>

              </button>

            </div>
          </div>

          {/* Submit */}
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-medium transition">
            Create Account
          </button>

        </form>

        {/* Bottom */}
        <p className="text-center text-gray-500 text-sm mt-5">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-blue-600 font-medium hover:underline"
          >
            Sign in
          </Link>

        </p>

      </div>
    </div>
  );
};

export default Signup;