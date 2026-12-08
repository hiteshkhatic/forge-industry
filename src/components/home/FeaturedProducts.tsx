
import Link from "next/link";
import { products } from "@/lib/company";

export default function FeaturedProducts() {
  const images = [
    "https://images.unsplash.com/photo-1567789884554-0b844b597180?q=80&w=900",
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=900",
    "https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=900",
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
            What We Manufacture
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight">
            Engineered for Industry.
          </h2>
        </div>

        <Link
          href="/products"
          className="font-semibold hover:text-blue-700"
        >
          View All Products ↗
        </Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {products.map((product, index) => (
          <article
            key={product.slug}
            className="group overflow-hidden border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-blue-700 hover:shadow-xl"
          >
            <div className="relative flex h-64 items-end overflow-hidden bg-slate-900">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url('${images[index % images.length]}')`,
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

              <div className="relative z-10 p-7">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                  0{index + 1} / {product.category}
                </span>

                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {product.name}
                </h3>
              </div>
            </div>

            <div className="p-7">
              <p className="leading-7 text-slate-600">
                {product.description}
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-700 transition-all group-hover:gap-4"
              >
                Discuss Your Requirements ↗
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
