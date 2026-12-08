import Link from "next/link";
import { products, company } from "@/lib/company";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(37,99,235,0.25),transparent_40%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:grid-cols-2 md:py-36">
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-blue-400">
              Precision · Performance · Partnership
            </p>

            <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
              Engineering
              <br />
              What Moves
              <br />
              <span className="text-blue-500">Industry Forward.</span>
            </h1>

            <p className="mt-8 max-w-lg text-lg leading-8 text-slate-400">
              {company.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="bg-blue-700 px-7 py-4 font-semibold hover:bg-blue-600"
              >
                Explore Products ↗
              </Link>

              <Link
                href="/contact"
                className="border border-white/20 px-7 py-4 font-semibold hover:bg-white/10"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>

          <div
            className="relative flex min-h-[420px] items-end overflow-hidden bg-cover bg-center p-8"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(2,6,23,0.95), rgba(2,6,23,0.1)), url('https://images.unsplash.com/photo-1567789884554-0b844b597180?q=80&w=1200')",
            }}
          >
            <div className="relative z-10">
              <span className="text-sm uppercase tracking-widest text-blue-400">
                Built on precision
              </span>

              <p className="mt-3 text-3xl font-semibold text-white">
                Manufacturing.
                <br />
                Reimagined.
              </p>
            </div>
          </div>
        </div>
      </section>
  );
}
