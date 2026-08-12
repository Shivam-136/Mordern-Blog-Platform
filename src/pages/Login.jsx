// pages/Login.jsx

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = ({ darkMode }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  // Login Function
  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("user")
    );

    if (
      savedUser &&
      email === savedUser.email &&
      password === savedUser.password
    ) {
      if (savedUser.role === "author") {
        navigate("/author");
      } else {
        navigate("/reader");
      }
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div
      className={`flex items-center justify-center min-h-screen px-4 transition ${
        darkMode
          ? "bg-black"
          : "bg-[#fafafa]"
      }`}
    >

      {/* Card */}
      <div
        className={`w-full max-w-sm border rounded-2xl p-6 shadow-sm ${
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
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 text-sm mt-2 mb-6">
          Sign in to continue
        </p>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >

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
              className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 ${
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
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 ${
                darkMode
                  ? "bg-black border-gray-700 text-white"
                  : "bg-white border-gray-300 text-black"
              }`}
            />

          </div>

          {/* Button */}
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-medium transition">
            Sign In
          </button>

        </form>

        {/* Bottom */}
        <p className="text-center text-gray-500 text-sm mt-5">
          Don&apos;t have an account?{" "}

          <Link
            to="/register"
            className="text-blue-600 font-medium"
          >
            Sign up
          </Link>

        </p>

      </div>
    </div>
  );
};

export default Login;