// src/App.jsx

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import AuthorDashboard from "./Dashboard/AuthorDashboard";
import ReaderDashboard from "./Dashboard/ReaderDashboard";
import CreateArticle from "./pages/CreateArticle";
import BlogDetail from "./pages/BlogDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-gray-100 transition-colors duration-150">
            <Navbar />

            <Routes>
              {/* Reader & Public Routes */}
              <Route path="/" element={<ReaderDashboard />} />
              <Route path="/reader" element={<ReaderDashboard />} />
              <Route path="/blog/:id" element={<BlogDetail />} />
              <Route path="/article/:id" element={<BlogDetail />} />

              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Signup />} />

              {/* Author Only Routes */}
              <Route
                path="/author"
                element={
                  <ProtectedRoute allowedRoles={["author"]}>
                    <AuthorDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/create"
                element={
                  <ProtectedRoute allowedRoles={["author"]}>
                    <CreateArticle />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/reader" replace />} />
            </Routes>
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}