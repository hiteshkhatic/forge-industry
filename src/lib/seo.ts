
import type { Metadata } from "next";

export const siteConfig = {
  name: "FORGE Industries",
  url: "https://www.yourdomain.com",
  description:
    "Explore FORGE Industries' engineering, manufacturing, fabrication, and industrial solutions.",
};

export function createMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    
openGraph: {
  type: "website",
  locale: "en_IN",
  siteName: siteConfig.name,
  title: `${title} | ${siteConfig.name}`,
  description,
  url: path,
  images: [
    {
      url: "/og-image.png",
      alt: "FORGE Industries - Engineering and Manufacturing",
    },
  ],
},

twitter: {
  card: "summary_large_image",
  title: `${title} | ${siteConfig.name}`,
  description,
  images: ["/og-image.png"],
},

  };
}
