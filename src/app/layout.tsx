import type { Metadata, Viewport } from "next";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const portfolioTitle = `${portfolio.name} — Portfolio`;
const portfolioDescription = `Selected projects in AI, workflow automation, and blockchain by ${portfolio.name}.`;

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
