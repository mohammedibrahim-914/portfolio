import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const portfolioTitle = `${portfolio.name} — Software & AI Engineering`;
const portfolioDescription =
  "Computer Engineering student building full-stack software, workflow systems, and practical AI prototypes.";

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
  themeColor: "#0e0f11",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
