import localFont from "next/font/local";
import "../styles/globals.css";
import "../styles/studio.css";
import Interactive from "@/components/studio/Interactive";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import { homeTitle, homeDescription, socialImage } from "@/lib/seo";
import { siteUrl } from "@/lib/siteUrl";

const geistSans = localFont({
  src: "./geist-sans-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon-simple.svg" },
  authors: [{ name: "Alston Dsouza" }],
  openGraph: {
    type: "website",
    url: "/",
    title: homeTitle,
    description: homeDescription,
    siteName: "Alston Dsouza Portfolio",
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "Alston Dsouza: Building systems. Connecting people. Delivering impact.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [socialImage],
  },
};

export const viewport = {
  themeColor: "#030712",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;document.documentElement.dataset.mode=document.documentElement.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");document.documentElement.dataset.motion=localStorage.getItem("alston-v3-motion")||"system"}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.className} ${geistSans.variable} ${geistMono.variable}`}
      >
        {children}
        <Interactive />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
