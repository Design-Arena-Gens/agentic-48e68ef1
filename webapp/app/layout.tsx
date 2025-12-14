import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | TestLab",
    default: "TestLab | Smarter Product Testing",
  },
  description:
    "Plan, track, and communicate product testing effortlessly with interactive tooling.",
  keywords: [
    "software testing",
    "test strategy",
    "qa",
    "quality assurance",
    "test planning",
  ],
  authors: [{ name: "TestLab" }],
  creator: "TestLab",
  metadataBase: new URL("https://agentic-48e68ef1.vercel.app"),
  openGraph: {
    title: "TestLab | Smarter Product Testing",
    description:
      "Create risk-based test plans, visualize coverage, and align your QA efforts in one place.",
    url: "https://agentic-48e68ef1.vercel.app",
    siteName: "TestLab",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TestLab | Smarter Product Testing",
    description:
      "A collaborative testing workspace featuring actionable insights, coverage mapping, and release readiness tracking.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
