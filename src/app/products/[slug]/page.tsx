import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/company";
import { createMetadata } from "@/lib/seo";


type ProductPageProps = {
    params: Promise<{
        slug: string;
    }>;
};



export function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}


export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return createMetadata({
    title: product.name,
    description: product.description,
    path: `/products/${product.slug}`,
  });
}


export default async function ProductDetailPage({
    params,
}: ProductPageProps) {
    const { slug } = await params;

    const product = products.find((item) => item.slug === slug);

    if (!product) {
        notFound();
    }

    return (
        <main>
            {/* Product Hero */}
            <section className="bg-slate-950 px-6 py-24 text-white">
                <div className="mx-auto max-w-7xl">
                    <Link
                        href="/products"
                        className="text-sm font-medium text-blue-400 hover:text-blue-300"
                    >
                        ← Back to Products
                    </Link>

                    <p className="mt-12 text-sm font-semibold uppercase tracking-widest text-blue-400">
                        {product.category}
                    </p>

                    <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
                        {product.name}
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                        {product.description}
                    </p>
                </div>
            </section>

            {/* Product Information */}
            <section className="px-6 py-24">
                <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
                            Product Overview
                        </p>

                        <h2 className="mt-4 text-4xl font-semibold text-slate-950">
                            Built around your requirements.
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            We focus on understanding the intended application, performance
                            expectations, and specifications before discussing a suitable
                            manufacturing solution.
                        </p>
                    </div>

                    <div className="bg-slate-100 p-8 md:p-10">
                        <h3 className="text-2xl font-semibold text-slate-950">
                            Discuss This Product
                        </h3>

                        <p className="mt-4 leading-7 text-slate-600">
                            Contact our team to discuss specifications, customization,
                            and your project requirements.
                        </p>

                        <Link
                            href="/contact"
                            className="mt-8 inline-flex bg-blue-700 px-7 py-4 font-semibold text-white transition hover:bg-blue-800"
                        >
                            Request an Enquiry ↗
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-slate-950 px-6 py-20 text-center text-white">
                <h2 className="text-3xl font-semibold md:text-4xl">
                    Have a project in mind?
                </h2>

                <p className="mt-4 text-slate-300">
                    Let's discuss how we can support your manufacturing needs.
                </p>

                <Link
                    href="/contact"
                    className="mt-8 inline-flex bg-white px-8 py-4 font-semibold text-slate-950 hover:bg-slate-200"
                >
                    Contact Us ↗
                </Link>
            </section>
        </main>
    );
}
