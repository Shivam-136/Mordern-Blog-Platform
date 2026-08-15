// src/context/AuthContext.jsx

import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// Default demo users in registry
const DEFAULT_USERS = [
  {
    name: "shivam",
    email: "shivam@inkwell.com",
    password: "123",
    role: "author",
  },
  {
    name: "Reader User",
    email: "reader@inkwell.com",
    password: "123",
    role: "reader",
  },
];

export const AuthProvider = ({ children }) => {
  // Load registered users registry from localStorage
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error(e);
      }
    }
    localStorage.setItem("users", JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  });

  // Currently logged-in active session
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return null;
  });

  // Login function
  const login = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = String(password).trim();

    // Check in registered users list
    const currentUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const matched = currentUsers.find(
      (u) => u.email.toLowerCase() === cleanEmail && String(u.password).trim() === cleanPass
    );

    if (matched) {
      setUser(matched);
      localStorage.setItem("user", JSON.stringify(matched));
      return matched;
    }

    return null;
  };

  // Signup function (Registers the user, saves to localStorage, does not auto-login)
  const signup = (name, email, password, role = "reader") => {
    const cleanEmail = email.trim().toLowerCase();
    const currentUsers = JSON.parse(localStorage.getItem("users") || "[]");

    // Check if user already exists
    const exists = currentUsers.some((u) => u.email.toLowerCase() === cleanEmail);
    if (exists) {
      return { success: false, message: "An account with this email already exists." };
    }

    const newUser = {
      name: name.trim() || cleanEmail.split("@")[0],
      email: cleanEmail,
      password: String(password).trim(),
      role: role || "reader",
    };

    const updatedUsers = [...currentUsers, newUser];
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    return { success: true, user: newUser };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, users, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
