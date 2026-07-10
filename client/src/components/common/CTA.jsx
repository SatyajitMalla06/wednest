import Button from "../ui/Button";
import Container from "../ui/Container";

export default function CTA() {
  return (
    <section className="bg-primary py-24">
      <Container>
        <div className="mx-auto max-w-4xl text-center">

          <h2 className="text-4xl font-bold text-white lg:text-5xl">
            Ready to Begin Your Wedding Journey?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Join thousands of couples, discover dream venues,
            connect with trusted vendors, and share your unforgettable
            wedding memories with the WedNest community.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Button size="lg">
              Join WedNest
            </Button>

            <Button
              variant="secondary"
              size="lg"
            >
              Explore Community
            </Button>

          </div>

        </div>
      </Container>
    </section>
  );
}