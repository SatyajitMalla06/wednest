import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";

import { features } from "../../constants/features";

export default function WhyChoose() {
  return (
    <section className="bg-background py-24">
      <Container>
        <SectionTitle
          badge="Why WedNest"
          title="Everything You Need For Your Wedding Journey"
          subtitle="One platform to discover inspiration, venues, vendors and a wedding-loving community."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.id}
                className="p-8 text-center"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Icon
                    size={32}
                    className="text-primary"
                  />
                </div>

                <h3 className="text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-muted">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}