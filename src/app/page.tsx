import Link from "next/link";
import { products, company } from "@/lib/company";
import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CompanyIntro from "@/components/home/CompanyIntro";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Engineering & Manufacturing Solutions",
  description:
    "Discover FORGE Industries and explore engineering, precision manufacturing, and industrial solutions.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />

      <FeaturedProducts />
      <CompanyIntro />




    </>
  );
}
