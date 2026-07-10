import { useEffect, useState } from "react";
import { getPosts } from "../services/posts";

export default function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPosts() {
      try {
        const data = await getPosts();

        console.log("API Response:", data);

        setPosts(data.posts || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load posts");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  return {
    posts,
    loading,
    error,
  };
}