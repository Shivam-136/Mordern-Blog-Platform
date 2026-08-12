import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  User,
  Clock,
  Search,
  Flame,
} from "lucide-react";

const ReaderDashboard = () => {

  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // Load Blogs
  useEffect(() => {

    const savedBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

    setBlogs(savedBlogs);

  }, []);

  // Search Filter
  const filteredBlogs = blogs.filter((blog) =>
    blog.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f8fafc]">

      {/* Hero Section */}
      <div className="text-center py-20 px-4">

        <h1 className="text-6xl font-bold leading-tight">
          Welcome to{" "}
          <span className="text-blue-600">
            Inkwell
          </span>
        </h1>

        <p className="text-gray-500 text-xl max-w-3xl mx-auto mt-6 leading-9">
          Discover thoughtful articles on technology,
          programming, software engineering and
          creativity from passionate writers around
          the world.
        </p>

        {/* Search */}
        <div className="max-w-xl mx-auto mt-10 relative">

          <Search
            size={20}
            className="absolute left-4 top-4 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border bg-white rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-blue-500 shadow-sm"
          />
        </div>
      </div>

      {/* Trending */}
      <div className="max-w-7xl mx-auto px-4 mb-16">

        <div className="flex items-center gap-3 mb-8">

          <Flame className="text-orange-500" />

          <h2 className="text-4xl font-bold">
            Trending Articles
          </h2>
        </div>

        {/* Empty */}
        {filteredBlogs.length === 0 ? (

          <div className="bg-white border rounded-3xl p-20 text-center">

            <h2 className="text-3xl font-bold mb-4">
              No Articles Found
            </h2>

            <p className="text-gray-500">
              No blogs available right now.
            </p>

          </div>

        ) : (

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

            {filteredBlogs.map((blog) => (

              <div
                key={blog.id}
                className="bg-white border rounded-3xl p-7 hover:shadow-xl transition duration-300"
              >

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">

                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    React
                  </span>

                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    Programming
                  </span>

                </div>

                {/* Title */}
                <h2 className="text-3xl font-bold leading-snug mb-4">
                  {blog.title}
                </h2>

                {/* Description */}
                <p className="text-gray-600 leading-8 mb-6">
                  {blog.desc}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between text-gray-500 text-sm mb-6">

                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>shivam</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>
                      {new Date().toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Read Button */}
                <button
                  onClick={() =>
                    navigate(`/blog/${blog.id}`)
                  }
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl font-semibold transition"
                >
                  Read Full Article
                </button>

              </div>
            ))}

          </div>
        )}
      </div>

      {/* Extra Section */}
      <div className="max-w-7xl mx-auto px-4 pb-20">

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-14 text-white text-center">

          <h2 className="text-5xl font-bold mb-5">
            Start Reading Today 🚀
          </h2>

          <p className="text-xl opacity-90 max-w-3xl mx-auto leading-9">
            Explore high quality articles written by
            talented developers and authors from all
            around the world.
          </p>

          <button
            className="mt-10 bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-2xl font-bold transition"
          >
            Explore More
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReaderDashboard;