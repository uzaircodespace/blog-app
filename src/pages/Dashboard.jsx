import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-6xl mx-auto">

          <h1 className="text-4xl font-bold text-blue-600">
            Dashboard
          </h1>

          <p className="text-gray-600 mt-2">
            Welcome back, Uzair 👋
          </p>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">

            <div className="bg-white shadow rounded-xl p-6">
              <h2 className="text-xl font-bold">12</h2>
              <p>Total Blogs</p>
            </div>

            <div className="bg-white shadow rounded-xl p-6">
              <h2 className="text-xl font-bold">250</h2>
              <p>Total Views</p>
            </div>

            <div className="bg-white shadow rounded-xl p-6">
              <h2 className="text-xl font-bold">35</h2>
              <p>Comments</p>
            </div>

          </div>

          {/* Recent Blogs */}

          <div className="bg-white shadow rounded-xl mt-10 p-6">

            <div className="flex justify-between items-center">

              <h2 className="text-2xl font-bold">
                Recent Blogs
              </h2>

              <Link
                to="/create-blog"
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                + Create Blog
              </Link>

            </div>

            <div className="mt-6 space-y-4">

              <div className="border p-4 rounded-lg">
                <h3 className="font-bold">
                  Learn React Easily
                </h3>

                <p className="text-gray-600">
                  React basics for beginners.
                </p>
              </div>

              <div className="border p-4 rounded-lg">
                <h3 className="font-bold">
                  JavaScript Tips
                </h3>

                <p className="text-gray-600">
                  Useful JavaScript tricks.
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Dashboard;