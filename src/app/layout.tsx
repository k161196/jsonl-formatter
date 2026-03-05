import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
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
    canonical: "/",
  },
  openGraph: {
    title: "JSONL Formatter",
    description: "Validate JSONL and format each line as pretty JSON.",
    type: "website",
    url: "/",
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
        {children}
      </body>
    </html>
  );
}
