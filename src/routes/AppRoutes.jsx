// src/routes/AppRoutes.jsx

import React from "react";

import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
} from "react-router-dom";

import AuthLayout from "../layout/AuthLayout";

import Login from "../pages/Login";
import SignUp from "../pages/SignUp";

import AuthorDashboard from "../pages/AuthorDashboard";
import ReaderDashboard from "../pages/ReaderDashboard";

import CreateArticle from "../pages/CreateArticle";


// ================= PUBLIC ROUTE =================

const PublicRoute = () => {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // Already Login
  if (user) {

    if (user.role === "author") {
      return <Navigate to="/author" />;
    }

    return <Navigate to="/reader" />;
  }

  return <Outlet />;
};


// ================= PROTECTED ROUTE =================

const ProtectedRoute = ({ role }) => {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // Not Login
  if (!user) {
    return <Navigate to="/" />;
  }

  // Wrong Role
  if (role && user.role !== role) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
};


// ================= ROUTER =================

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,

    children: [

      // Public Routes
      {
        element: <PublicRoute />,

        children: [
          {
            index: true,
            element: <Login />,
          },

          {
            path: "signup",
            element: <SignUp />,
          },
        ],
      },

      // Reader Protected
      {
        element: (
          <ProtectedRoute role="reader" />
        ),

        children: [
          {
            path: "reader",
            element: <ReaderDashboard />,
          },
        ],
      },

      // Author Protected
      {
        element: (
          <ProtectedRoute role="author" />
        ),

        children: [
          {
            path: "author",
            element: <AuthorDashboard />,
          },

          {
            path: "create",
            element: <CreateArticle />,
          },
        ],
      },
    ],
  },
]);


// ================= APP ROUTES =================

const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;