
import Link from "next/link";
import {
  HardHat,
  Camera,
  CarFront,
  Tractor,
  Laptop,
  PartyPopper,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    name: "Construction Equipment",
    value: "Construction Equipment",
    icon: HardHat,
  },
  {
    name: "Photography Equipment",
    value: "Photography",
    icon: Camera,
  },
  {
    name: "Vehicles & Transportation",
    value: "Vehicles",
    icon: CarFront,
  },
  {
    name: "Agriculture Equipment",
    value: "Gardening Equipment",
    icon: Tractor,
  },
  {
    name: "Electronics",
    value: "Audio & Video",
    icon: Laptop,
  },
  {
    name: "Event Equipment",
    value: "Other",
    icon: PartyPopper,
  },
];

export function Categories() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#84936d]">
            Find what you need
          </p>

          <h2 className="mt-3 text-3xl font-black text-[#26382b] sm:text-4xl">
            Browse by Category
          </h2>

          <p className="mt-3 text-[#737d72]">
            Discover the right equipment for every project, occasion and
            adventure.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                href={`/equipments?category=${encodeURIComponent(category.value)}`}
                className="group flex items-center gap-5 rounded-3xl border border-[#e7e1db] bg-[#faf7f3] p-6 transition hover:-translate-y-1 hover:border-[#cbd8b5] hover:shadow-md"
              >
                <div
                  className={`flex size-16 shrink-0 items-center justify-center rounded-2xl ${category.color}`}
                >
                  <Icon size={30} className="text-[#354b39]" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-[#26382b] transition group-hover:text-[#718b3e]">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#737d72]">
                    {category.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-[#84936d] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
