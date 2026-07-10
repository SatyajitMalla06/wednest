import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import WeddingPostCard from "./WeddingPostCard";

import usePosts from "../../hooks/usePosts";

export default function FeaturedPosts() {
  const { posts, loading, error } = usePosts();
  console.log("Posts:", posts);
  if (loading) {
    return (
      <section className="py-24 text-center">
        Loading wedding stories...
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-24 text-center text-red-500">
        {error}
      </section>
    );
  }

  return (
    <section className="bg-white py-24">
      <Container>
        <SectionTitle
          badge="Inspiration"
          title="Featured Wedding Stories"
          subtitle="Explore beautiful weddings shared by couples from across India."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <WeddingPostCard
              key={post._id}
              post={post}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}