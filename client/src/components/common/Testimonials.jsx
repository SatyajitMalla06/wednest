import { Star } from "lucide-react";

import Card from "../ui/Card";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

import { testimonials } from "../../constants/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionTitle
          badge="Testimonials"
          title="Loved by Couples Across India"
          subtitle="Real stories from couples who planned their dream wedding with WedNest."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card
              key={item.id}
              className="p-8"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(item.rating)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="italic text-muted">
                "{item.review}"
              </p>

              <div className="mt-6">
                <h3 className="font-bold">
                  {item.name}
                </h3>

                <p className="text-sm text-muted">
                  {item.location}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}