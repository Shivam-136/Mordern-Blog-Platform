// pages/AuthorDashboard.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, MoreHorizontal } from "lucide-react";

const AuthorDashboard = () => {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);

  // Load Blogs
  useEffect(() => {
    const savedBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

    setBlogs(savedBlogs);
  }, []);

  // Delete Blog
  const handleDelete = (id) => {
    const updatedBlogs = blogs.filter(
      (item) => item.id !== id
    );

    setBlogs(updatedBlogs);

    localStorage.setItem(
      "blogs",
      JSON.stringify(updatedBlogs)
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">

      {/* Container */}
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Top */}
        <div className="flex items-start justify-between mb-8">

          {/* Left */}
          <div>

            <h1 className="text-4xl font-bold text-black">
              Dashboard
            </h1>

            <p className="text-gray-500 mt-2 text-base">
              Manage your articles, shivam
            </p>

          </div>

          {/* Button */}
          <button
            onClick={() => navigate("/create")}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition"
          >
            <Plus size={18} />
            New Article
          </button>

        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">

          {/* Total */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">

            <p className="text-gray-500 text-sm mb-3">
              Total Articles
            </p>

            <h2 className="text-4xl font-bold">
              {blogs.length}
            </h2>

          </div>

          {/* Published */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">

            <p className="text-gray-500 text-sm mb-3">
              Published
            </p>

            <h2 className="text-4xl font-bold text-green-600">
              {blogs.length}
            </h2>

          </div>

          {/* Draft */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">

            <p className="text-gray-500 text-sm mb-3">
              Drafts
            </p>

            <h2 className="text-4xl font-bold text-gray-500">
              0
            </h2>

          </div>

        </div>

        {/* Articles */}
        <div>

          <h2 className="text-3xl font-bold mb-6">
            Your Articles
          </h2>

          {blogs.length === 0 ? (

            <div className="bg-white border border-gray-200 rounded-2xl p-14 text-center shadow-sm">

              <h3 className="text-2xl font-bold mb-3">
                No Articles Yet
              </h3>

              <p className="text-gray-500 mb-6">
                Start writing your first article
              </p>

              <button
                onClick={() => navigate("/create")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition"
              >
                + Create Article
              </button>

            </div>

          ) : (

            <div className="space-y-4">

              {blogs.map((blog) => (

                <div
                  key={blog.id}
                  className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm"
                >

                  <div className="flex items-start justify-between">

                    {/* Left */}
                    <div>

                      {/* Title */}
                      <div className="flex items-center gap-3 mb-3">

                        <h3 className="text-xl font-bold">
                          {blog.title}
                        </h3>

                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                          Published
                        </span>

                      </div>

                      {/* Desc */}
                      <p className="text-gray-600 text-sm leading-6 mb-4 max-w-2xl">
                        {blog.desc}
                      </p>

                      {/* Date */}
                      <p className="text-gray-400 text-xs">
                        Last updated:{" "}
                        {new Date().toLocaleDateString()}
                      </p>

                    </div>

                    {/* Delete */}
                    <button
                      onClick={() =>
                        handleDelete(blog.id)
                      }
                      className="text-gray-500 hover:text-black transition"
                    >
                      <MoreHorizontal size={22} />
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AuthorDashboard;