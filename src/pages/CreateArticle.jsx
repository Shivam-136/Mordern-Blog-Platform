import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Save } from "lucide-react";

const CreateArticle = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  // Publish
  const handlePublish = (e) => {
    e.preventDefault();

    const oldBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

    const newBlog = {
      id: Date.now(),
      title,
      desc: excerpt,
      content,
      tags,
    };

    const updatedBlogs = [...oldBlogs, newBlog];

    localStorage.setItem(
      "blogs",
      JSON.stringify(updatedBlogs)
    );

    navigate("/author");
  };

  return (
    <div className="max-w-2xl mx-auto py-6 px-4">
      
      {/* Back */}
      <button
        onClick={() => navigate("/author")}
        className="flex items-center gap-2 text-sm text-gray-600 mb-4 hover:text-black transition"
      >
        <ArrowLeft size={15} />
        Back
      </button>

      {/* Card */}
      <div className="bg-white border rounded-xl p-5 shadow-sm">

        {/* Heading */}
        <h1 className="text-2xl font-bold mb-6">
          Create Article
        </h1>

        {/* Form */}
        <form
          onSubmit={handlePublish}
          className="space-y-5"
        >

          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Title
            </label>

            <input
              type="text"
              placeholder="Enter title..."
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Excerpt
            </label>

            <textarea
              placeholder="Short summary..."
              value={excerpt}
              onChange={(e) =>
                setExcerpt(e.target.value)
              }
              className="w-full border rounded-lg px-3 py-2.5 h-24 resize-none text-sm outline-none focus:border-blue-500"
            />

            <p className="text-xs text-gray-500 mt-1">
              Short blog description
            </p>
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Content
            </label>

            <textarea
              placeholder="Write here..."
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
              className="w-full border rounded-lg px-3 py-2.5 h-32 resize-none text-sm outline-none focus:border-blue-500"
            />

            <p className="text-xs text-gray-500 mt-1">
              Supports Markdown
            </p>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Tags
            </label>

            <input
              type="text"
              placeholder="Add tags..."
              value={tags}
              onChange={(e) =>
                setTags(e.target.value)
              }
              className="w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />

            <p className="text-xs text-gray-500 mt-1">
              Add up to 5 tags
            </p>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">

            {/* Draft */}
            <button
              type="button"
              className="flex items-center gap-2 border px-4 py-2 rounded-lg text-sm hover:bg-gray-100 transition"
            >
              <Save size={16} />
              Draft
            </button>

            {/* Publish */}
            <button
              type="submit"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm transition"
            >
              <Send size={16} />
              Publish
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateArticle;