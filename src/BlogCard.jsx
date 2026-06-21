import React, { useState } from "react";

function BlogCard({ blog, deleteBlog, likeBlog }) {
  const [showContent, setShowContent] = useState(false);

  return (
    <div className="blog-card">
      <h2 className="blog-title">{blog.title}</h2>

      <p className="blog-author">
        <strong>Author:</strong> {blog.author}
      </p>

      <button
        onClick={() =>
          setShowContent(!showContent)
        }
      >
        {showContent ? "Show Less" : "Read More"}
      </button>

      {showContent && (
        <p className="content">{blog.content}</p>
      )}

      <div className="actions">
        <button
          onClick={() => likeBlog(blog.id)}
        >
          ❤️ {blog.likes}
        </button>

        <button
          onClick={() => deleteBlog(blog.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default BlogCard;