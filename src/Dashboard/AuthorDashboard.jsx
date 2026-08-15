// src/Dashboard/AuthorDashboard.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, Eye, Calendar, Clock, Heart } from "lucide-react";
import { initialBlogs } from "../data/sampleBlogs";
import { useAuth } from "../context/AuthContext";

const AuthorDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    let saved = JSON.parse(localStorage.getItem("blogs"));
    if (!saved || saved.length < initialBlogs.length) {
      const userCreated = (saved || []).filter(
        (b) => !initialBlogs.some((init) => String(init.id) === String(b.id))
      );
      saved = [...userCreated, ...initialBlogs];
      localStorage.setItem("blogs", JSON.stringify(saved));
    }
    setBlogs(saved);
  }, []);

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Delete this article?")) return;
    const updated = blogs.filter((b) => String(b.id) !== String(id));
    setBlogs(updated);
    localStorage.setItem("blogs", JSON.stringify(updated));
  };

  const totalLikes = blogs.reduce((acc, b) => acc + (b.likes || 0), 0);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-gray-100 pb-16 transition-colors">
      <div className="max-w-5xl mx-auto px-6 pt-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Manage your articles, <span className="font-semibold text-gray-800 dark:text-gray-200">{user?.name || "Author"}</span>
            </p>
          </div>
          <button
            onClick={() => navigate("/create")}
            className="flex items-center justify-center gap-1.5 bg-[#0062cc] hover:bg-[#0052ad] text-white px-4 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer"
          >
            <Plus size={16} /> New Article
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#151c2e] rounded-xl p-4">
            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium mb-1">Total Articles</p>
            <h3 className="text-2xl font-bold">{blogs.length}</h3>
          </div>
          <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#151c2e] rounded-xl p-4">
            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium mb-1">Published</p>
            <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">{blogs.length}</h3>
          </div>
          <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#151c2e] rounded-xl p-4">
            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium mb-1">Total Likes</p>
            <h3 className="text-2xl font-bold text-[#0062cc] dark:text-blue-400">{totalLikes}</h3>
          </div>
        </div>

        {/* Articles List */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your Articles</h2>
          {blogs.length === 0 ? (
            <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-10 text-center text-gray-500 text-sm">
              No articles yet. Click "New Article" to write your first story.
            </div>
          ) : (
            <div className="space-y-3">
              {blogs.map((b) => (
                <div
                  key={b.id}
                  onClick={() => navigate(`/blog/${b.id}`)}
                  className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#151c2e] rounded-xl p-5 hover:border-gray-300 dark:hover:border-gray-700 transition cursor-pointer flex items-center justify-between gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="font-bold text-gray-900 dark:text-white text-base hover:text-[#0062cc] dark:hover:text-blue-400 transition">
                        {b.title}
                      </h3>
                      <span className="bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        Published
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mb-2">{b.desc}</p>
                    <div className="flex items-center gap-3 text-[11px] text-gray-400 dark:text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        <span>{b.date || "Recent"}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{b.readTime || "5 min read"}</span>
                      </div>
                      {b.likes > 0 && (
                        <div className="flex items-center gap-1 text-red-500">
                          <Heart size={12} className="fill-red-500" />
                          <span>{b.likes}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/blog/${b.id}`);
                      }}
                      className="text-xs bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium px-3 py-1.5 rounded-lg flex items-center gap-1"
                    >
                      <Eye size={13} /> View
                    </button>
                    <button
                      onClick={(e) => handleDelete(b.id, e)}
                      className="text-gray-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <Trash2 size={15} />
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