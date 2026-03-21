import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carlo-pontillas.vercel.app"),
  title: "Carlo Pontillas — Product-Focused Software Engineer",
  description:
    "Portfolio of Carlo Pontillas, a software engineer building mobile apps, backend systems, and AI-assisted workflows.",
  openGraph: {
    title: "Carlo Pontillas — Product-Focused Software Engineer",
    description:
      "Portfolio of Carlo Pontillas, a software engineer building mobile apps, backend systems, and AI-assisted workflows.",
    url: "https://carlo-pontillas.vercel.app",
    siteName: "Carlo Pontillas",
    type: "website",
    images: [
      {
        url: "/images/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Carlo Pontillas portfolio preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlo Pontillas — Product-Focused Software Engineer",
    description:
      "Portfolio of Carlo Pontillas, a software engineer building mobile apps, backend systems, and AI-assisted workflows.",
    images: ["/images/og-cover.svg"]
  }
};

export const viewport: Viewport = {
  themeColor: "#06090d"
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${bodyFont.variable} ${displayFont.variable} bg-canvas font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
