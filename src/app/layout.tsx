import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@fontsource/fira-code";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import CustomCursor from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  metadataBase: new URL("https://michealakohportfolio.vercel.app"),
  title: "AkohTech | Portfolio",
  description:
    "Micheal Akoh — Software Engineer specializing in full-stack web development, AI/ML systems, and cloud infrastructure. React, Next.js, Node.js, Python, AWS. View projects and case studies.",
  keywords: [
    "AkohTech",
    "Portfolio",
    "Web Developer",
    "UI/UX",
    "Next.js",
    "Tailwind CSS",
    "Frontend Developer",
    "Software Engineer",
    "Full-Stack Developer",
    "React Developer",
    "Node.js",
    "Python",
    "AWS",
    "Machine Learning",
    "AI",
    "Deepfake Detection",
    "Cloud Infrastructure",
    "Micheal Akoh",
    "Lagos Developer",
  ],
  authors: [{ name: "AkohTech" }],
  creator: "AkohTech",
  openGraph: {
    title: "AkohTech | Portfolio",
    description:
      "Micheal Akoh — Software Engineer specializing in full-stack web development, AI/ML systems, and cloud infrastructure. React, Next.js, Node.js, Python, AWS. View projects and case studies.",
    url: "https://michealakohportfolio.vercel.app/",
    siteName: "AkohTech",
    images: [
      {
        url: "https://michealakohportfolio.vercel.app/favicon.ico",
        width: 1200,
        height: 630,
        alt: "AkohTech Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head></head>
      <body className="antialiased">
        <CustomCursor />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
