import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/seo";


export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  twitter: {
  card: "summary_large_image",
  images: ["/og-image.png"],
},

  title: {
    default: "FORGE Industries | Engineering & Manufacturing",
    template: "%s | FORGE Industries",
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    images: [
  {
    url: "/og-image.png",
    alt: "FORGE Industries - Engineering and Manufacturing",
  },
],
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "FORGE Industries | Engineering & Manufacturing",
    description: siteConfig.description,
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-950 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}