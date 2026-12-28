import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { HavenCaseStudy } from "@/components/sections/HavenCaseStudy";
import { havenCaseStudy } from "@/data/haven";

const title = "Haven Case Study — Carlo Pontillas";
const { description } = havenCaseStudy;
const images = [
  {
    url: "/images/og-cover.svg",
    width: 1200,
    height: 630,
    alt: "Carlo Pontillas portfolio preview"
  }
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/case-studies/haven" },
  openGraph: {
    title,
    description,
    url: "/case-studies/haven",
    siteName: "Carlo Pontillas",
    type: "article",
    images
  },
  twitter: { card: "summary_large_image", title, description, images }
};

export default function HavenCaseStudyPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="relative">
        <HavenCaseStudy />
      </main>
      <Footer />
    </>
  );
}
