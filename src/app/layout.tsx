import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "STUDIO APEX | Production-Scale Art Fabrications & Prop Design",
  description: "Bespoke concept art, architectural miniatures, physical set pieces, and 3D interior installations engineered precisely to director blueprints and strict agency timelines.",
  openGraph: {
    title: "STUDIO APEX | B2B Art Fabrications",
    description: "Commissioned physical set pieces and scale miniatures engineered for film, TV, and luxury event agencies.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen pt-20">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        {/* Continuous traffic performance analytics injection */}
        <Analytics />
      </body>
    </html>
  );
}
