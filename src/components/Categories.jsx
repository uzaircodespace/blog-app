function Categories() {
  const categories = [
    "Technology",
    "Programming",
    "Education",
    "Travel",
    "Lifestyle",
    "Business",
  ];

  return (
    <section className="max-w-6xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        Categories
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        {categories.map((category) => (
          <button
            key={category}
            className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white transition"
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}

export default Categories;