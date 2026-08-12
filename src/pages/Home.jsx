import Categories from "../components/Categories";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import BlogCard from "../components/BlogCard";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Hero />
      <Categories />

      {/* Latest Blogs */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-4xl font-bold text-center mb-10">
          Latest Blogs
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <BlogCard />
          <BlogCard />
          <BlogCard />
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;