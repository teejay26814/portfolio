import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, X_URL } from "@/lib/links";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://tolulope-fatoyinbo-portfolio.netlify.app";
const title = "Tolulope Fatoyinbo | AI & Automation Developer";
const description =
  "I build AI agents, voice assistants, and workflow automations for small businesses. They answer customers, book appointments, qualify leads and follow up on their own.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "Tolulope Fatoyinbo",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@tea_jayy",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f2ec",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tolulope Fatoyinbo",
  jobTitle: "AI & Automation Developer",
  url: siteUrl,
  email: "mailto:tolu5776@gmail.com",
  image: `${siteUrl}/headshot.jpg`,
  sameAs: [
    LINKEDIN_URL,
    X_URL,
    INSTAGRAM_URL,
    GITHUB_URL,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
