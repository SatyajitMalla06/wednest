import { Star } from "lucide-react";

import Button from "../ui/Button";
import Card from "../ui/Card";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

import { featuredVendors } from "../../constants/vendors";

export default function FeaturedVendors() {
  return (
    <section className="bg-background py-24">
      <Container>
        <SectionTitle
          badge="Wedding Vendors"
          title="Meet Trusted Wedding Professionals"
          subtitle="Discover talented vendors to make your wedding unforgettable."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredVendors.map((vendor) => (
            <Card key={vendor.id}>
              <img
                src={vendor.image}
                alt={vendor.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-bold">
                  {vendor.name}
                </h3>

                <p className="mt-2 text-muted">
                  {vendor.service}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    <span>{vendor.rating}</span>
                  </div>

                  <span className="font-semibold text-primary">
                    {vendor.price}
                  </span>
                </div>

                <Button className="mt-6 w-full">
                  View Profile
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}