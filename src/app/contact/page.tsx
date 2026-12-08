
import Link from "next/link";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
    title: "Contact Us",
    description:
        "Contact FORGE Industries for product enquiries, manufacturing requirements, and business partnerships.",
    path: "/contact",
});

export default function ContactPage() {
    return (
        <main>
            {/* Hero */}
            <section className="bg-slate-950 px-6 py-24 text-white">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                        Contact Us
                    </p>

                    <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
                        Let's discuss your next project.
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                        Have a product requirement, manufacturing enquiry, or business
                        opportunity? We'd be glad to hear from you.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="px-6 py-24">
                <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
                    {/* Contact Information */}
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
                            Get In Touch
                        </p>

                        <h2 className="mt-4 text-4xl font-semibold text-slate-950">
                            Start a conversation.
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Share your requirements with us. Our team can discuss your
                            project and explore possible solutions.
                        </p>

                        <div className="mt-12 space-y-8">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">
                                    Email
                                </p>
                                <p className="mt-2 text-lg font-medium text-slate-950">
                                    contact@forgeindustries.com
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-slate-500">
                                    Phone
                                </p>
                                <p className="mt-2 text-lg font-medium text-slate-950">
                                    +91 XXXXX XXXXX
                                </p>
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-slate-500">
                                    Business Enquiries
                                </p>
                                <p className="mt-2 text-lg font-medium text-slate-950">
                                    Product, manufacturing and partnership enquiries
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Enquiry Form */}
                    <div className="border border-slate-200 p-8 shadow-sm md:p-10">
                        <h2 className="text-2xl font-semibold text-slate-950">
                            Send an Enquiry
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Fill in the details below and tell us how we can help.
                        </p>

                        <form
                            action="mailto:contact@forgeindustries.com"
                            method="post"
                            encType="text/plain"
                            className="mt-8 space-y-6"
                        >
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    name="Name"
                                    type="text"
                                    required
                                    placeholder="Enter your full name"
                                    className="w-full border border-slate-300 px-4 py-3 text-slate-950 outline-none focus:border-blue-700"
                                />
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium text-slate-700"
                                    >
                                        Email Address
                                    </label>
                                    <input
                                        id="email"
                                        name="Email"
                                        type="email"
                                        required
                                        placeholder="you@example.com"
                                        className="w-full border border-slate-300 px-4 py-3 text-slate-950 outline-none focus:border-blue-700"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="phone"
                                        className="mb-2 block text-sm font-medium text-slate-700"
                                    >
                                        Phone Number
                                    </label>
                                    <input
                                        id="phone"
                                        name="Phone"
                                        type="tel"
                                        placeholder="+91"
                                        className="w-full border border-slate-300 px-4 py-3 text-slate-950 outline-none focus:border-blue-700"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="subject"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    Enquiry Type
                                </label>
                                <select
                                    id="subject"
                                    name="Enquiry Type"
                                    required
                                    defaultValue=""
                                    className="w-full border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none focus:border-blue-700"
                                >
                                    <option value="" disabled>
                                        Select an enquiry type
                                    </option>
                                    <option>Product Enquiry</option>
                                    <option>Custom Manufacturing</option>
                                    <option>Business Partnership</option>
                                    <option>General Enquiry</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    name="Message"
                                    required
                                    rows={5}
                                    placeholder="Tell us about your requirements..."
                                    className="w-full resize-y border border-slate-300 px-4 py-3 text-slate-950 outline-none focus:border-blue-700"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-blue-700 px-8 py-4 font-semibold text-white transition hover:bg-blue-800"
                            >
                                Submit Enquiry ↗
                            </button>

                            <p className="text-xs leading-5 text-slate-500">
                                This demo form uses your device's configured email application.
                                A production website should submit enquiries securely through
                                a backend or form service.
                            </p>
                        </form>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="bg-slate-100 px-6 py-16 text-center">
                <h2 className="text-3xl font-semibold text-slate-950">
                    Explore what we do.
                </h2>

                <Link
                    href="/capabilities"
                    className="mt-6 inline-flex font-semibold text-blue-700 hover:underline"
                >
                    Discover Our Capabilities ↗
                </Link>
            </section>
        </main>
    );
}
