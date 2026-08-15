// src/pages/CreateArticle.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Eye, Edit3 } from "lucide-react";
import { initialBlogs } from "../data/sampleBlogs";
import { useAuth } from "../context/AuthContext";

const CreateArticle = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "author") {
      alert("Access Restricted: Only Authors can create articles.");
      navigate("/reader");
    }
  }, [user, navigate]);

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return alert("Title and Content are required.");

    const oldBlogs = JSON.parse(localStorage.getItem("blogs")) || initialBlogs;
    const newId = Date.now().toString();
    const newBlog = {
      id: newId,
      title: title.trim(),
      desc: excerpt.trim() || content.trim().slice(0, 140) + "...",
      content: content.trim(),
      tags: tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : ["General"],
      author: user?.name || "Author",
      authorRole: "Author",
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      readTime: `${Math.max(1, Math.ceil(content.split(" ").length / 180))} min read`,
      likes: 0,
      comments: [],
    };

    localStorage.setItem("blogs", JSON.stringify([newBlog, ...oldBlogs]));
    navigate(`/blog/${newId}`);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-gray-100 pb-16 transition-colors">
      <div className="max-w-3xl mx-auto px-6 pt-8">
        <div className="flex items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800 mb-6">
          <button
            onClick={() => navigate("/author")}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
          >
            <ArrowLeft size={16} /> Back
          </button>
          <button
            type="button"
            onClick={() => setPreview(!preview)}
            className="flex items-center gap-1.5 border border-gray-300 dark:border-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            {preview ? <Edit3 size={14} /> : <Eye size={14} />}
            {preview ? "Edit" : "Preview"}
          </button>
        </div>

        {!preview ? (
          <form onSubmit={handlePublish} className="space-y-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create Article</h1>
            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Title</label>
              <input
                type="text"
                placeholder="Enter title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#151c2e] rounded-lg p-2.5 text-sm outline-none focus:border-blue-600 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Excerpt</label>
              <textarea
                placeholder="Short summary..."
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows={2}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#151c2e] rounded-lg p-2.5 text-sm outline-none focus:border-blue-600 dark:text-white resize-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Content (Markdown)</label>
              <textarea
                placeholder="Write your article here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={10}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#151c2e] rounded-lg p-2.5 text-sm font-mono outline-none focus:border-blue-600 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Tags (Comma separated)</label>
              <input
                type="text"
                placeholder="React, JavaScript, WebDev"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#151c2e] rounded-lg p-2.5 text-sm outline-none focus:border-blue-600 dark:text-white"
              />
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="bg-[#0062cc] hover:bg-[#0052ad] text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition cursor-pointer"
              >
                <Send size={14} /> Publish Article
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{title || "Untitled"}</h1>
            {excerpt && <p className="text-gray-500 dark:text-gray-400 text-sm">{excerpt}</p>}
            <div className="text-gray-800 dark:text-gray-200 text-sm leading-relaxed whitespace-pre-wrap pt-4 border-t border-gray-100 dark:border-gray-800">
              {content || "No content."}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateArticle;