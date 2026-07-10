import { MapPin, Star } from "lucide-react";

import Container from "../ui/Container";
import Card from "../ui/Card";
import Button from "../ui/Button";
import SectionTitle from "../ui/SectionTitle";

import { featuredVenues } from "../../constants/venues";

export default function FeaturedVenues() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <SectionTitle
          badge="Wedding Venues"
          title="Discover Beautiful Wedding Venues"
          subtitle="Find stunning locations for your dream wedding across India."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredVenues.map((venue) => (
            <Card key={venue.id}>
              <img
                src={venue.image}
                alt={venue.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-bold">
                  {venue.name}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-muted">
                  <MapPin size={16} />
                  <span>{venue.city}</span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    <span>{venue.rating}</span>
                  </div>

                  <p className="font-semibold text-primary">
                    {venue.price}
                  </p>
                </div>

                <Button
                  className="mt-6 w-full"
                >
                  View Details
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}