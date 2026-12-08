import Link from "next/link";

export default function CompanyIntro() {
  const values = [
    "Precision Engineering",
    "Consistent Quality",
    "Customer Partnership",
    "Continuous Improvement",
  ];

  return (
    <section className="bg-slate-100 px-6 py-24 text-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
              Our Commitment
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight">
              Quality is not a department. It is how we work.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-600">
              At FORGE Industries, we believe dependable manufacturing begins
              with attention to detail, disciplined processes, and a commitment
              to delivering solutions that meet our customers' requirements.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex font-semibold text-blue-700 hover:gap-3"
            >
              Discover Our Company ↗
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 border-t border-slate-300 pt-8 md:grid-cols-4">
          {values.map((value) => (
            <div key={value} className="font-medium text-slate-700">
              {value}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
