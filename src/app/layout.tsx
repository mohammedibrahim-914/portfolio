import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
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

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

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
  themeColor: "#07090d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
