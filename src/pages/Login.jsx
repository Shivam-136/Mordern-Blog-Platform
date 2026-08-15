// src/pages/Login.jsx

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Edit3, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Check if redirected from SignUp with registered email or success message
  useEffect(() => {
    if (location.state?.registeredEmail) {
      setEmail(location.state.registeredEmail);
    }
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
    }
  }, [location.state]);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    const authenticatedUser = login(email, password);

    if (authenticatedUser) {
      // Direct user to their appropriate dashboard after successful login
      if (authenticatedUser.role === "author") {
        navigate("/author");
      } else {
        navigate("/reader");
      }
    } else {
      setError("Invalid email or password. Please check your credentials or create a new account.");
    }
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
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-1 mb-6">
          Sign in to your account to continue
        </p>

        {/* Success Banner from Signup */}
        {successMessage && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Error Banner */}
        {error && (
          <div className="mb-4 p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-medium text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-1.5">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSuccessMessage("");
              }}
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setSuccessMessage("");
              }}
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#0f172a] rounded-lg px-3.5 py-2.5 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-blue-600 transition"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#0062cc] hover:bg-[#0052ad] text-white py-2.5 rounded-lg text-sm font-medium transition cursor-pointer mt-2"
          >
            Sign In
          </button>
        </form>

        {/* Bottom */}
        <p className="text-center text-gray-500 dark:text-gray-400 text-xs mt-6">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;