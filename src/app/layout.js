import localFont from "next/font/local";
import "../styles/globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import { siteUrl } from "@/lib/siteUrl";

const geistMono = localFont({
  src: "./geist-mono-latin.woff2",
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Alston Dsouza | Software Developer",
  description:
    "Portfolio of Alston Dsouza, a recent software development graduate building full-stack web apps, AI tools, and backend systems.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon-simple.svg",
  },
  keywords: [
    "Alston Dsouza",
    "Software Developer",
    "Portfolio",
    "React",
    "Next.js",
    "Java",
    "Node.js",
    "Docker",
    "AI",
  ],
  authors: [{ name: "Alston Dsouza" }],
  openGraph: {
    type: "website",
    url: "/",
    title: "Alston Dsouza | Software Developer",
    description:
      "Full-stack, backend, and AI projects by software developer Alston Dsouza.",
    siteName: "Alston Dsouza Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Alston Dsouza, Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alston Dsouza | Software Developer",
    description:
      "Full-stack, backend, and AI projects by software developer Alston Dsouza.",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  themeColor: "#030712",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alston Dsouza",
  url: siteUrl,
  image: `${siteUrl}/images/me.webp`,
  jobTitle: "Software Developer",
  email: "mailto:alstondsouza35@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Seattle",
    addressRegion: "WA",
    addressCountry: "US",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Green River College",
  },
  knowsAbout: [
    "Full-stack web development",
    "React",
    "Next.js",
    "Java",
    "Spring Boot",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "Retrieval-augmented generation",
  ],
  sameAs: [
    "https://github.com/alstondsouza1",
    "https://www.linkedin.com/in/alstondsouza02",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geistMono.className}>
        {/* Scroll reveals start at opacity 0 and are un-hidden by JS. Without
            this, a visitor with JS disabled would see empty sections. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
