import type { Metadata, Viewport } from "next";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const portfolioTitle = `${portfolio.name} — Computer Engineering & AI Software`;
const portfolioDescription = `Computer Engineering student and AI software builder creating full-stack applications, workflow systems, and AI-assisted prototypes.`;

export const metadata: Metadata = {
  title: portfolioTitle,
  description: portfolioDescription,
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: portfolioTitle,
    description: portfolioDescription,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
