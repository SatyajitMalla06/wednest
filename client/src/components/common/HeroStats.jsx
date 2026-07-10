import { Heart, Camera, Building2 } from "lucide-react";

const stats = [
  {
    icon: Heart,
    value: "50K+",
    label: "Happy Couples",
  },
  {
    icon: Camera,
    value: "120K+",
    label: "Photos Shared",
  },
  {
    icon: Building2,
    value: "5K+",
    label: "Wedding Venues",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-3">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="rounded-2xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
          >
            <Icon className="mb-4 text-[#C8743B]" size={30} />

            <h3 className="text-3xl font-bold">
              {item.value}
            </h3>

            <p className="mt-2 text-gray-500">
              {item.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}