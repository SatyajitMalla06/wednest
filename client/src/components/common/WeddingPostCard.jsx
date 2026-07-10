import Card from "../ui/Card";

export default function WeddingPostCard({ post }) {
  return (
    <Card>

      <img
        src={
          post.images?.length
            ? post.images[0]
            : "https://via.placeholder.com/600x400?text=Wedding+Photo"
        }
        alt={post.caption}
        className="h-72 w-full object-cover"
      />

      <div className="p-6">

        <h3 className="text-xl font-semibold">
          {post.caption}
        </h3>

        <p className="mt-2 text-gray-500">
          📍 {post.location}
        </p>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-500">

          <span>
            ❤️ {post.likes?.length || 0}
          </span>

          <span>
            💬 {post.commentsCount}
          </span>

        </div>

        <p className="mt-4 font-medium text-primary">
          {post.user?.fullName}
        </p>

      </div>

    </Card>
  );
}