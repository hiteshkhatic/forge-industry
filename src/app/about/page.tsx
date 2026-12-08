import { createMetadata } from "@/lib/seo";

import Link from "next/link";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about FORGE Industries, our manufacturing approach, mission, vision, and commitment to engineering quality.",
  path: "/about",
});

export default function AboutPage() {
    return (
        <main>
            {/* Hero */}
            <section className="bg-slate-950 px-6 py-28 text-white">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                        About FORGE Industries
                    </p>

                    <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
                        Engineering quality.
                        <br />
                        Building confidence.
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                        We are committed to delivering dependable manufacturing solutions
                        through precision, innovation, and a focus on customer requirements.
                    </p>
                </div>
            </section>

            {/* Company Introduction */}
            <section className="px-6 py-24">
                <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
                            Who We Are
                        </p>

                        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
                            Manufacturing with purpose and precision.
                        </h2>
                    </div>

                    <div className="space-y-5 text-lg leading-8 text-slate-600">
                        <p>
                            FORGE Industries represents a commitment to dependable
                            engineering and manufacturing solutions.
                        </p>

                        <p>
                            We focus on understanding customer requirements, maintaining
                            quality standards, and delivering solutions with attention to
                            every detail.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission and Vision */}
            <section className="bg-slate-100 px-6 py-24">
                <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
                    <div className="bg-white p-10">
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
                            Our Mission
                        </p>
                        <h2 className="mt-5 text-3xl font-semibold text-slate-950">
                            Delivering dependable solutions.
                        </h2>
                        <p className="mt-5 leading-8 text-slate-600">
                            To provide reliable manufacturing solutions through quality,
                            precision, and customer-focused processes.
                        </p>
                    </div>

                    <div className="bg-slate-950 p-10 text-white">
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                            Our Vision
                        </p>
                        <h2 className="mt-5 text-3xl font-semibold">
                            Building a stronger industrial future.
                        </h2>
                        <p className="mt-5 leading-8 text-slate-300">
                            To become a trusted manufacturing partner known for engineering
                            excellence and continuous improvement.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="px-6 py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
                        What Drives Us
                    </p>

                    <h2 className="mt-4 text-4xl font-semibold text-slate-950">
                        Our Core Values
                    </h2>

                    <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ["01", "Precision", "Attention to detail in every process."],
                            ["02", "Quality", "A consistent focus on reliable outcomes."],
                            ["03", "Integrity", "Building trust through honest work."],
                            ["04", "Innovation", "Improving processes and solutions."],
                        ].map(([number, title, description]) => (
                            <div key={number} className="border-t-2 border-blue-700 pt-6">
                                <p className="text-sm font-semibold text-blue-700">
                                    {number}
                                </p>
                                <h3 className="mt-5 text-2xl font-semibold text-slate-950">
                                    {title}
                                </h3>
                                <p className="mt-3 leading-7 text-slate-600">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-blue-700 px-6 py-20 text-white">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
                    <div>
                        <h2 className="text-3xl font-semibold md:text-4xl">
                            Let's build something together.
                        </h2>
                        <p className="mt-3 text-blue-100">
                            Have a manufacturing requirement? Let's discuss it.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex w-fit bg-white px-7 py-4 font-semibold text-blue-700 transition hover:bg-slate-100"
                    >
                        Contact Our Team ↗
                    </Link>
                </div>
            </section>
        </main>
    );
}
