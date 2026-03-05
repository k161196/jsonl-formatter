import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";

import { getAdSenseClient } from "@/lib/google-ads";
import "./globals.css";

const SITE_URL = "https://k161196.github.io/jsonl-formatter";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

const adSenseClient = getAdSenseClient(
  process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT,
);

export const metadata: Metadata = {
  metadataBase: new URL("https://k161196.github.io"),
  title: "JSONL Formatter | Validate and Format JSON Lines",
  description:
    "Validate JSONL and instantly format each line as readable JSON sections.",
  keywords: [
    "jsonl formatter",
    "json lines validator",
    "jsonl validator",
    "format jsonl online",
  ],
  alternates: {
    canonical: "/jsonl-formatter/",
  },
  openGraph: {
    title: "JSONL Formatter",
    description: "Validate JSONL and format each line as pretty JSON.",
    type: "website",
    url: SITE_URL,
    siteName: "JSONL Formatter",
    locale: "en_US",
    images: [
      {
        url: "/jsonl-formatter/favicon.ico",
        alt: "JSONL Formatter",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "JSONL Formatter",
    description: "Validate JSONL and format each line as pretty JSON.",
    creator: "@k161196",
    images: ["/jsonl-formatter/favicon.ico"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
        {adSenseClient ? (
          <Script
            id="google-adsense"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adSenseClient}`}
            crossOrigin="anonymous"
          />
        ) : null}
        {children}
      </body>
    </html>
  );
}
