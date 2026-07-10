import Container from "../ui/Container";

const companies = [
  "WeddingWire",
  "The Knot",
  "WedMeGood",
  "Pinterest",
  "Instagram",
];

export default function TrustSection() {
  return (
    <section className="bg-white py-16">
      <Container>
        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
            Trusted by thousands of couples
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-12 text-2xl font-semibold text-gray-400">
            {companies.map((company) => (
              <span
                key={company}
                className="transition hover:text-[#C8743B]"
              >
                {company}
              </span>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}