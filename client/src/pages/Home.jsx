import { Link } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import WeddingPostCard from "../components/common/WeddingPostCard";
import usePosts from "../hooks/usePosts";

export default function Home() {
  const { posts, loading } = usePosts();

  return (
    <MainLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            Wedding Feed 💍
          </h1>

          <p className="mt-2 text-gray-500">
            Discover beautiful wedding stories from across India.
          </p>
        </div>

        <Link
          to="/create-post"
          className="rounded-xl bg-amber-600 px-6 py-3 font-semibold text-white hover:bg-amber-700"
        >
          + Create Post
        </Link>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          Loading wedding stories...
        </div>
      ) : posts.length === 0 ? (
        <div className="py-20 text-center text-gray-500">
          No wedding stories yet.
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