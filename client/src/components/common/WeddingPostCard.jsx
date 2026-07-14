import { useState } from "react";
import CommentModal from "./CommentModal";
import { Heart, MessageCircle, Share2, MapPin } from "lucide-react";

import Card from "../ui/Card";
import { toggleLike } from "../../services/posts";

export default function WeddingPostCard({ post }) {
  const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));

const [likes, setLikes] = useState(post.likes?.length || 0);

const [liked, setLiked] = useState(
  post.likes?.includes(user?._id)
);
const [commentOpen, setCommentOpen] = useState(false);
const handleLike = async () => {
  if (!token) {
    alert("Please login first.");
    return;
  }

  try {
    const data = await toggleLike(post._id, token);

    setLikes(data.likes);
    setLiked(data.liked);

  } catch (error) {
    console.error(error);
  }
};
  return (
    <Card className="overflow-hidden rounded-3xl shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-2xl">

      {/* Image */}

      <div className="relative">

        <img
          src={
            post.images?.length
              ? post.images[0]
              : "https://via.placeholder.com/600x400?text=Wedding+Photo"
          }
          alt={post.caption}
          className="h-80 w-full object-cover"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold shadow">
          💍 {post.weddingType}
        </span>

      </div>

      {/* Content */}

      <div className="p-6">

        {/* User */}

        <div className="mb-5 flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-lg font-bold text-amber-700">
            {post.user?.fullName?.charAt(0) || "W"}
          </div>

          <div>

            <h3 className="font-semibold">
              {post.user?.fullName || "WedNest User"}
            </h3>

            <p className="text-sm text-gray-500">
              Shared a wedding story
            </p>

          </div>

        </div>

        {/* Caption */}

        <h2 className="text-xl font-bold leading-relaxed">
          {post.caption}
        </h2>

        {/* Location */}

        <div className="mt-4 flex items-center gap-2 text-gray-500">

          <MapPin size={18} />

          <span>{post.location}</span>

        </div>

        {/* Divider */}

        <div className="my-6 border-t" />

        {/* Actions */}

        <div className="flex items-center justify-between">

          <button
  onClick={handleLike}
  className={`flex items-center gap-2 rounded-xl px-3 py-2 transition ${
    liked
      ? "bg-red-50 text-red-500"
      : "hover:bg-red-50 hover:text-red-500"
  }`}
>
  <Heart
    size={20}
    fill={liked ? "currentColor" : "none"}
  />

  <span>{likes}</span>
</button>

          <button
  onClick={() => setCommentOpen(true)}
  className="flex items-center gap-2 rounded-xl px-3 py-2 transition hover:bg-blue-50 hover:text-blue-600"
>
  <MessageCircle size={20} />

  <span>{post.commentsCount || 0}</span>
</button>

          <button className="rounded-xl p-2 transition hover:bg-gray-100">

            <Share2 size={20} />

          </button>

        </div>

      </div>
    <CommentModal
  postId={post._id}
  open={commentOpen}
  onClose={() => setCommentOpen(false)}
/>
    </Card>
  );
}