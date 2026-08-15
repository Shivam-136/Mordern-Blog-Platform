// src/pages/BlogDetail.jsx

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Heart,
  Share2,
  Bookmark,
  MessageSquare,
  Send,
  Trash2,
  Check,
  Copy
} from "lucide-react";
import { initialBlogs } from "../data/sampleBlogs";

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [allBlogs, setAllBlogs] = useState([]);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedCode, setCopiedCode] = useState(null);
  const [progress, setProgress] = useState(0);
  const [fontSize, setFontSize] = useState("text-base leading-7");
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);

  const user = JSON.parse(localStorage.getItem("user")) || { name: "Reader", role: "reader" };

  // Scroll Progress
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) setProgress((window.scrollY / total) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Load Blog
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    let saved = JSON.parse(localStorage.getItem("blogs"));
    if (!saved || saved.length < initialBlogs.length) {
      const userCreated = (saved || []).filter(
        (b) => !initialBlogs.some((init) => String(init.id) === String(b.id))
      );
      saved = [...userCreated, ...initialBlogs];
      localStorage.setItem("blogs", JSON.stringify(saved));
    }
    setAllBlogs(saved);

    const found = saved.find((b) => String(b.id) === String(id));
    if (found) {
      setBlog(found);
      setLikeCount(found.likes || 0);
      setComments(found.comments || []);
      const likes = JSON.parse(localStorage.getItem("liked_articles") || "[]");
      setLiked(likes.includes(String(found.id)));
      const bmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
      setBookmarked(bmarks.includes(String(found.id)));
    }
  }, [id]);

  // Like Toggle
  const toggleLike = () => {
    if (!blog) return;
    const likes = JSON.parse(localStorage.getItem("liked_articles") || "[]");
    const bid = String(blog.id);
    const newLiked = !liked;
    const newCount = newLiked ? likeCount + 1 : Math.max(0, likeCount - 1);

    setLiked(newLiked);
    setLikeCount(newCount);
    localStorage.setItem(
      "liked_articles",
      JSON.stringify(newLiked ? [...likes, bid] : likes.filter((x) => x !== bid))
    );

    const updated = allBlogs.map((b) => (String(b.id) === bid ? { ...b, likes: newCount } : b));
    setAllBlogs(updated);
    localStorage.setItem("blogs", JSON.stringify(updated));
  };

  // Bookmark Toggle
  const toggleBookmark = () => {
    if (!blog) return;
    const bmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    const bid = String(blog.id);
    const next = !bookmarked;
    setBookmarked(next);
    localStorage.setItem(
      "bookmarks",
      JSON.stringify(next ? [...bmarks, bid] : bmarks.filter((x) => x !== bid))
    );
  };

  // Share link
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Add Comment
  const addComment = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !blog) return;

    const newC = {
      id: "c_" + Date.now(),
      name: user.name || "Reader",
      avatar: (user.name || "R")[0].toUpperCase(),
      date: "Just now",
      text: commentText.trim(),
    };

    const nextComments = [newC, ...comments];
    setComments(nextComments);
    setCommentText("");

    const updated = allBlogs.map((b) =>
      String(b.id) === String(blog.id) ? { ...b, comments: nextComments } : b
    );
    setAllBlogs(updated);
    localStorage.setItem("blogs", JSON.stringify(updated));
  };

  // Delete Comment
  const deleteComment = (cid) => {
    const nextComments = comments.filter((c) => c.id !== cid);
    setComments(nextComments);
    const updated = allBlogs.map((b) =>
      String(b.id) === String(blog.id) ? { ...b, comments: nextComments } : b
    );
    setAllBlogs(updated);
    localStorage.setItem("blogs", JSON.stringify(updated));
  };

  // Render Markdown Content
  const renderContent = (text = "") => {
    return text.split("\n\n").map((block, i) => {
      const b = block.trim();
      if (b.startsWith("### ")) {
        return <h3 key={i} className="text-xl font-bold text-gray-900 dark:text-white mt-6 mb-3">{b.replace(/^###\s+/, "")}</h3>;
      }
      if (b.startsWith("## ")) {
        return <h2 key={i} className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4 border-b border-gray-200 dark:border-gray-800 pb-2">{b.replace(/^##\s+/, "")}</h2>;
      }
      if (b.startsWith("```") && b.endsWith("```")) {
        const code = b.slice(3, -3).replace(/^[a-z]+\n/i, "");
        return (
          <div key={i} className="my-4 rounded-xl bg-gray-900 dark:bg-black text-gray-100 p-4 text-sm font-mono overflow-x-auto relative border border-gray-800">
            <button
              onClick={() => {
                navigator.clipboard.writeText(code);
                setCopiedCode(i);
                setTimeout(() => setCopiedCode(null), 1500);
              }}
              className="absolute top-2.5 right-3 text-xs bg-gray-800 hover:bg-gray-700 px-2 py-1 rounded text-gray-300 flex items-center gap-1"
            >
              {copiedCode === i ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
              {copiedCode === i ? "Copied" : "Copy"}
            </button>
            <pre><code>{code}</code></pre>
          </div>
        );
      }
      if (b.startsWith("> ")) {
        return (
          <blockquote key={i} className="my-4 border-l-4 border-blue-600 bg-blue-50/60 dark:bg-blue-950/30 p-4 rounded-r-xl italic text-gray-800 dark:text-gray-200">
            {b.replace(/^>\s+/, "")}
          </blockquote>
        );
      }
      return <p key={i} className={`my-4 text-gray-700 dark:text-gray-300 ${fontSize}`}>{b}</p>;
    });
  };

  if (!blog) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Article Not Found</h2>
        <button onClick={() => navigate("/reader")} className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
          ← Back to Articles
        </button>
      </div>
    );
  }

  const tags = Array.isArray(blog.tags) ? blog.tags : (blog.tags || "Tech").split(",");
  const related = allBlogs.filter((b) => String(b.id) !== String(id)).slice(0, 3);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-gray-100 pb-20 transition-colors">
      {/* Scroll Progress */}
      <div className="fixed top-0 left-0 h-1 bg-blue-600 z-50 transition-all" style={{ width: `${progress}%` }} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8">
        {/* Navigation & Font Controls */}
        <div className="flex items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <div className="flex border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden text-xs">
            <button
              onClick={() => setFontSize("text-sm leading-6")}
              className={`px-2.5 py-1 ${fontSize.includes("text-sm") ? "bg-gray-200 dark:bg-gray-700 font-bold" : "hover:bg-gray-50 dark:hover:bg-gray-800"}`}
            >
              A-
            </button>
            <button
              onClick={() => setFontSize("text-base leading-7")}
              className={`px-2.5 py-1 border-x border-gray-300 dark:border-gray-700 ${fontSize.includes("text-base") ? "bg-gray-200 dark:bg-gray-700 font-bold" : "hover:bg-gray-50 dark:hover:bg-gray-800"}`}
            >
              A
            </button>
            <button
              onClick={() => setFontSize("text-lg leading-8")}
              className={`px-2.5 py-1 ${fontSize.includes("text-lg") ? "bg-gray-200 dark:bg-gray-700 font-bold" : "hover:bg-gray-50 dark:hover:bg-gray-800"}`}
            >
              A+
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.map((t, idx) => (
              <span key={idx} className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {t.trim()}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight mb-4">
            {blog.title}
          </h1>

          {blog.desc && <p className="text-gray-500 dark:text-gray-400 text-base mb-6 leading-relaxed">{blog.desc}</p>}

          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#0062cc] text-white font-bold flex items-center justify-center text-xs">
                {(blog.author || "S")[0].toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100">{blog.author || "shivam"}</p>
                <p className="text-[11px] text-gray-400 dark:text-gray-500">{blog.authorRole || "Author"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-400 dark:text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar size={13} />
                <span>{blog.date || "May 19, 2026"}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={13} />
                <span>{blog.readTime || "5 min read"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <article className="py-4 border-t border-gray-100 dark:border-gray-800">
          {renderContent(blog.content || blog.desc)}
        </article>

        {/* Actions Bar */}
        <div className="flex items-center justify-between py-4 border-y border-gray-100 dark:border-gray-800 my-8">
          <button
            onClick={toggleLike}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
              liked ? "bg-red-50 dark:bg-red-950/40 text-red-600 font-bold" : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <Heart size={16} className={liked ? "fill-red-600 text-red-600" : ""} />
            <span>{likeCount} Likes</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleBookmark}
              className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer ${bookmarked ? "text-blue-600 dark:text-blue-400" : "text-gray-500 dark:text-gray-400"}`}
              title="Bookmark"
            >
              <Bookmark size={18} className={bookmarked ? "fill-blue-600 dark:fill-blue-400" : ""} />
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 relative transition cursor-pointer"
              title="Share"
            >
              {copied ? <Check size={18} className="text-green-600 dark:text-green-400" /> : <Share2 size={18} />}
              {copied && <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-black dark:bg-gray-800 text-white text-[10px] px-2 py-0.5 rounded shadow">Copied</span>}
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare size={18} className="text-gray-700 dark:text-gray-300" />
            <h3 className="font-bold text-gray-900 dark:text-white">Comments ({comments.length})</h3>
          </div>

          <form onSubmit={addComment} className="mb-6">
            <div className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1e293b] rounded-xl p-3 focus-within:border-blue-600">
              <textarea
                placeholder="Leave a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows={2}
                className="w-full text-sm outline-none resize-none bg-transparent text-gray-900 dark:text-gray-100 placeholder:text-gray-400"
              />
              <div className="flex justify-end pt-2 border-t border-gray-100 dark:border-gray-700">
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="bg-[#0062cc] hover:bg-[#0052ad] disabled:opacity-40 text-white text-xs font-semibold px-4 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer"
                >
                  <Send size={12} /> Post
                </button>
              </div>
            </div>
          </form>

          <div className="space-y-3">
            {comments.map((c) => (
              <div key={c.id} className="p-3 bg-gray-50 dark:bg-[#1e293b] rounded-xl border border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-[11px] font-bold flex items-center justify-center">
                      {c.avatar || "U"}
                    </span>
                    <span className="font-bold text-xs text-gray-900 dark:text-white">{c.name}</span>
                    <span className="text-[10px] text-gray-400">{c.date}</span>
                  </div>
                  {c.name === user.name && (
                    <button onClick={() => deleteComment(c.id)} className="text-gray-400 hover:text-red-600 transition">
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-300 pl-8">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">More Articles</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/blog/${item.id}`)}
                  className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1e293b] rounded-xl p-4 hover:border-blue-500 transition flex flex-col justify-between cursor-pointer"
                >
                  <h4 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-2 mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">{item.desc}</p>
                  <span className="text-[11px] text-gray-400">{item.author || "shivam"}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogDetail;
