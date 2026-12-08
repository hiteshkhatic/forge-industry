import { createMetadata } from "@/lib/seo";

import Link from "next/link";

const capabilities = [
    {
        number: "01",
        title: "Precision Engineering",
        description:
            "Engineering-focused solutions with attention to specifications, dimensions, and application requirements.",
    },
    {
        number: "02",
        title: "Custom Fabrication",
        description:
            "Fabrication solutions designed around project requirements, materials, and intended applications.",
    },
    {
        number: "03",
        title: "Component Manufacturing",
        description:
            "Manufacturing components with a focus on dimensional accuracy and consistent quality.",
    },
    {
        number: "04",
        title: "Assembly Solutions",
        description:
            "Organized assembly processes that bring individual components together into functional products.",
    },
];

const principles = [
    "Specification-focused planning",
    "Process consistency",
    "Quality-conscious execution",
    "Continuous improvement",
];

export const metadata = createMetadata({
    title: "Manufacturing Capabilities",
    description:
        "Explore FORGE Industries' engineering, fabrication, component manufacturing, and assembly capabilities.",
    path: "/capabilities",
});

export default function CapabilitiesPage() {
    return (
        <main>
            {/* Hero */}
            <section className="bg-slate-950 px-6 py-28 text-white">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                        Our Capabilities
                    </p>

                    <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
                        Engineering expertise.
                        <br />
                        Manufacturing possibilities.
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                        Explore our approach to engineering, fabrication, component
                        manufacturing, and industrial assembly solutions.
                    </p>
                </div>
            </section>

            {/* Capabilities */}
            <section className="px-6 py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
                        What We Do
                    </p>

                    <h2 className="mt-4 max-w-3xl text-4xl font-semibold text-slate-950">
                        Capabilities designed around industrial requirements.
                    </h2>

                    <div className="mt-14 grid gap-6 md:grid-cols-2">
                        {capabilities.map((item) => (
                            <article
                                key={item.number}
                                className="border border-slate-200 p-8 transition hover:border-blue-700 hover:shadow-lg md:p-10"
                            >
                                <p className="text-sm font-semibold text-blue-700">
                                    {item.number}
                                </p>

                                <h3 className="mt-6 text-2xl font-semibold text-slate-950">
                                    {item.title}
                                </h3>

                                <p className="mt-4 leading-8 text-slate-600">
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="bg-slate-100 px-6 py-24">
                <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
                            Our Approach
                        </p>

                        <h2 className="mt-4 text-4xl font-semibold text-slate-950">
                            A structured approach to every requirement.
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Every manufacturing project starts with understanding the
                            requirement. Our approach emphasizes planning, execution,
                            evaluation, and improvement.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {principles.map((principle, index) => (
                            <div
                                key={principle}
                                className="flex items-center gap-5 border-b border-slate-300 pb-5"
                            >
                                <span className="font-semibold text-blue-700">
                                    0{index + 1}
                                </span>
                                <p className="text-lg font-medium text-slate-800">
                                    {principle}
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
                            Have a manufacturing challenge?
                        </h2>

                        <p className="mt-4 text-blue-100">
                            Let's discuss your project requirements.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex w-fit bg-white px-8 py-4 font-semibold text-blue-700 transition hover:bg-slate-100"
                    >
                        Talk to Our Team ↗
                    </Link>
                </div>
            </section>
        </main>
    );
}
