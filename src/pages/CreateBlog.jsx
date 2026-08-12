import { useState } from "react";

function CreateBlog() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Creating blog...");

    try {
      const response = await fetch(
        "http://localhost:5000/api/blogs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Failed to create blog");
        return;
      }

      setMessage("Blog created successfully! 🎉");

      setFormData({
        title: "",
        content: "",
        author: "",
      });
    } catch (error) {
      setMessage("Server connection failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">
          Create Blog
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="title"
            placeholder="Blog Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <textarea
            name="content"
            placeholder="Write your blog..."
            value={formData.content}
            onChange={handleChange}
            rows="8"
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={formData.author}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Publish Blog
          </button>
        </form>

        {message && (
          <p className="mt-5 text-center font-semibold">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default CreateBlog;