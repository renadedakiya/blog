import React, { useState } from "react";
import BlogCard from "./BlogCard";
import "./App.css";

function App() {
  const [blogs, setBlogs] = useState([
  {
    id: 1,
    title: "React Basics",
    author: "John",
    content: "React is a JavaScript library used to build user interfaces.",
    likes: 0,
  },
  {
    id: 2,
    title: "JavaScript ES6",
    author: "David",
    content: "ES6 introduced arrow functions, let, const, classes, and more.",
    likes: 0,
  },
  {
    id: 3,
    title: "CSS Flexbox",
    author: "Sarah",
    content: "Flexbox helps create responsive layouts with ease.",
    likes: 0,
  },
  {
    id: 4,
    title: "HTML Forms",
    author: "Mike",
    content: "HTML forms are used to collect user input through various controls.",
    likes: 0,
  },
  {
    id: 5,
    title: "React Hooks",
    author: "Emma",
    content: "Hooks allow functional components to use state and lifecycle features.",
    likes: 0,
  },
  {
    id: 6,
    title: "Bootstrap Basics",
    author: "Alex",
    content: "Bootstrap provides ready-made responsive UI components.",
    likes: 0,
  },
  {
    id: 7,
    title: "Node.js Introduction",
    author: "Robert",
    content: "Node.js allows JavaScript to run outside the browser.",
    likes: 0,
  },
  {
    id: 8,
    title: "MongoDB Guide",
    author: " Sophia",
    content: "MongoDB is a NoSQL database that stores data in JSON-like documents.",
    likes: 0,
  },  
  ]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");

  const addBlog = (e) => {
    e.preventDefault();

    if (!title || !author || !content) {
      alert("Please fill all fields");
      return;
    }

    const newBlog = {
      id: Date.now(),
      title,
      author,
      content,
      likes: 0,
    };

    setBlogs([...blogs, newBlog]);

    setTitle("");
    setAuthor("");
    setContent("");
  };

  const deleteBlog = (id) => {
    setBlogs(blogs.filter((blog) => blog.id !== id));
  };

  const likeBlog = (id) => {
    setBlogs(
      blogs.map((blog) =>
        blog.id === id
          ? { ...blog, likes: blog.likes + 1 }
          : blog
      )
    );
  };

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1 className="app-title">  Welcome to the Blog App</h1>

      <input
        type="text"
        placeholder="Search Blog..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <form className="blog-form" onSubmit={addBlog}>
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <textarea
          placeholder="Blog Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        <button type="submit">Add Blog</button>
      </form>

      <h3 className="total-blogs">Total Blogs: {blogs.length}</h3>

      <div className="blog-container">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              deleteBlog={deleteBlog}
              likeBlog={likeBlog}
            />
          ))
        ) : (
          <h2>No Blogs Found</h2>
        )}
      </div>
    </div>
  );
}

export default App;