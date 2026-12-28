import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SungayCaseStudy } from "@/components/sections/SungayCaseStudy";
import { sungayCaseStudy } from "@/data/sungay";

const title = "Sungay Case Study — Carlo Pontillas";
const { description } = sungayCaseStudy;
const images = [
  {
    url: "/images/og-cover.png",
    width: 1200,
    height: 630,
    alt: "Carlo Pontillas portfolio preview"
  }
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/case-studies/sungay" },
  openGraph: {
    title,
    description,
    url: "/case-studies/sungay",
    siteName: "Carlo Pontillas",
    type: "article",
    images
  },
  twitter: { card: "summary_large_image", title, description, images }
};

export default function SungayCaseStudyPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="relative">
        <SungayCaseStudy />
      </main>
      <Footer />
    </>
  );
}
