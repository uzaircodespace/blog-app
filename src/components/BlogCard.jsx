function BlogCard() {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
      <img
        src="https://picsum.photos/400/250"
        alt="Blog"
        className="w-full h-52 object-cover"
      />

      <div className="p-5">
        <span className="text-sm text-blue-600 font-semibold">
          Technology
        </span>

        <h2 className="text-xl font-bold mt-2">
          Learn React Step by Step
        </h2>

        <p className="text-gray-600 mt-3">
          Build modern React applications with practical examples.
        </p>

        <button className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Read More
        </button>
      </div>
    </div>
  );
}

export default BlogCard;