import { useEffect, useState } from "react";

import Modal from "../ui/Modal";

import {
  getComments,
  createComment,
} from "../../services/comments";

export default function CommentModal({
  postId,
  open,
  onClose,
}) {
  const token = localStorage.getItem("token");

  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    fetchComments();
  }, [open]);

  const fetchComments = async () => {
    try {
      const data = await getComments(postId);
      setComments(data.comments);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async () => {
    if (!text.trim()) return;

    try {
      setLoading(true);

      await createComment(postId, text, token);

      setText("");

      await fetchComments();

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Comments 💬"
    >
      <div className="space-y-5">

        <div className="max-h-80 space-y-4 overflow-y-auto">

          {comments.length === 0 ? (
            <p className="text-center text-gray-500">
              No comments yet.
            </p>
          ) : (
            comments.map((comment) => (
              <div
                key={comment._id}
                className="rounded-xl bg-gray-50 p-4"
              >
                <h3 className="font-semibold">
                  {comment.user.fullName}
                </h3>

                <p className="mt-2">
                  {comment.text}
                </p>
              </div>
            ))
          )}

        </div>

        <div className="border-t pt-4">

          <textarea
            rows={3}
            placeholder="Write a comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-xl border p-3"
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="mt-4 rounded-xl bg-amber-600 px-6 py-3 font-semibold text-white transition hover:bg-amber-700"
          >
            {loading ? "Sending..." : "Send"}
          </button>

        </div>

      </div>
    </Modal>
  );
}