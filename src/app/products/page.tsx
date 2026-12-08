
import Link from "next/link";
import { products } from "@/lib/company";

export default function ProductsPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="bg-slate-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Our Products
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
            Manufacturing solutions built for industry.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            Explore our range of engineering and manufacturing solutions,
            developed to meet diverse industrial requirements.
          </p>
        </div>
      </section>

      {/* Products Catalogue */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
                Product Catalogue
              </p>
              <h2 className="mt-4 text-4xl font-semibold text-slate-950">
                Explore Our Products
              </h2>
            </div>

            <p className="max-w-md leading-7 text-slate-600">
              Browse our product range and contact our team to discuss
              your specific requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => {
              const images = [
                "https://images.unsplash.com/photo-1567789884554-0b844b597180?q=80&w=900",
                "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=900",
                "https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=900",
              ];

              return (
                <article
                  key={product.slug}
                  className="group overflow-hidden border border-slate-200 bg-white transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <Link href={`/products/${product.slug}`}>
                    <div className="relative h-72 overflow-hidden bg-slate-900">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                        style={{
                          backgroundImage: `url('${images[index % images.length]}')`,
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />

                      <span className="absolute bottom-6 left-6 text-sm font-semibold uppercase tracking-widest text-blue-300">
                        {product.category}
                      </span>
                    </div>

                    <div className="p-7">
                      <h3 className="text-2xl font-semibold text-slate-950">
                        {product.name}
                      </h3>

                      <p className="mt-4 leading-7 text-slate-600">
                        {product.description}
                      </p>

                      <span className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-700 transition-all group-hover:gap-4">
                        Explore Product ↗
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="bg-slate-100 px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-semibold text-slate-950 md:text-4xl">
            Looking for a custom manufacturing solution?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
            Tell us about your requirements. Our team can discuss a suitable
            solution with you.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex bg-blue-700 px-8 py-4 font-semibold text-white transition hover:bg-blue-800"
          >
            Send an Enquiry ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
