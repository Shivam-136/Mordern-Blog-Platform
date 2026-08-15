// src/Dashboard/ReaderDashboard.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Calendar } from "lucide-react";
import { initialBlogs } from "../data/sampleBlogs";

const ReaderDashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  // Load Blogs
  useEffect(() => {
    let savedBlogs = JSON.parse(localStorage.getItem("blogs"));

    if (!savedBlogs || savedBlogs.length < initialBlogs.length) {
      const userCreated = (savedBlogs || []).filter(
        (b) => !initialBlogs.some((init) => String(init.id) === String(b.id))
      );
      savedBlogs = [...userCreated, ...initialBlogs];
      localStorage.setItem("blogs", JSON.stringify(savedBlogs));
    }

    setBlogs(savedBlogs);
  }, []);

  return (
    <div className="min-h-[calc(100vh-80px)] bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-gray-100 pb-16 transition-colors">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-6 pt-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            Welcome to <span className="text-[#0062cc] dark:text-blue-400">Inkwell</span>
          </h1>

          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-3 leading-relaxed">
            Discover thoughtful articles on technology, programming, and software
            engineering from passionate writers.
          </p>
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-6 pb-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Latest Articles
          </h2>
          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            {blogs.length} articles
          </span>
        </div>

        {/* Articles Grid */}
        {blogs.length === 0 ? (
          <div className="border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center text-gray-500">
            No articles found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => {
              const tagsArray = Array.isArray(blog.tags)
                ? blog.tags
                : typeof blog.tags === "string"
                ? blog.tags.split(",").map((t) => t.trim()).filter(Boolean)
                : ["React", "JavaScript"];

              return (
                <div
                  key={blog.id}
                  onClick={() => navigate(`/blog/${blog.id}`)}
                  className="border border-gray-200 dark:border-gray-800 rounded-2xl p-6 bg-white dark:bg-[#151c2e] hover:shadow-md hover:border-gray-300 dark:hover:border-gray-700 transition cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {tagsArray.map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium px-2.5 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug mb-2 hover:text-[#0062cc] dark:hover:text-blue-400 transition">
                      {blog.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
                      {blog.desc || (blog.content && blog.content.slice(0, 120) + "...")}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-800/80 mt-auto">
                    <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300 font-medium">
                      <User size={14} className="text-gray-400" />
                      <span>{blog.author || "shivam"}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Calendar size={14} className="text-gray-400" />
                      <span>{blog.date || "May 19, 2026"}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReaderDashboard;