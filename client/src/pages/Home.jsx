import { Link } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import WeddingPostCard from "../components/common/WeddingPostCard";
import usePosts from "../hooks/usePosts";

export default function Home() {
  const { posts, loading } = usePosts();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <MainLayout>

      {/* Hero */}
      <section className="mb-10 rounded-3xl bg-gradient-to-r from-amber-50 via-white to-rose-50 p-10 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h1 className="text-5xl font-bold text-gray-900">
              Welcome back,
              <span className="text-amber-600">
                {" "}
                {user?.fullName || "Guest"} 👋
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-lg text-gray-600">
              Discover beautiful weddings, connect with amazing vendors,
              and share your unforgettable memories with the WedNest community.
            </p>

          </div>

          <Link
            to="/create-post"
            className="rounded-2xl bg-amber-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-amber-700"
          >
            + Share Wedding Story
          </Link>

        </div>

      </section>

      {/* Feed Header */}

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold">
            Latest Wedding Stories
          </h2>

          <p className="mt-2 text-gray-500">
            Fresh inspiration from couples across India.
          </p>

        </div>

        <div className="rounded-full bg-amber-100 px-5 py-2 font-medium text-amber-700">
          {posts.length} Stories
        </div>

      </div>

      {loading ? (

        <div className="py-20 text-center text-lg">
          Loading beautiful weddings...
        </div>

      ) : posts.length === 0 ? (

        <div className="rounded-3xl border border-dashed py-24 text-center">

          <h2 className="text-3xl font-bold">
            No Wedding Stories Yet 💍
          </h2>

          <p className="mt-3 text-gray-500">
            Be the first couple to inspire the community.
          </p>

          <Link
            to="/create-post"
            className="mt-8 inline-block rounded-xl bg-amber-600 px-8 py-4 font-semibold text-white"
          >
            Create First Story
          </Link>

        </div>

      ) : (

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {posts.map((post) => (
            <WeddingPostCard
              key={post._id}
              post={post}
            />
          ))}

        </div>

      )}

    </MainLayout>
  );
}