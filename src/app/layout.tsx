import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohammed Ibrahim — Portfolio",
  description: "Selected work, experience, and ideas from Mohammed Ibrahim.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Mohammed Ibrahim — Portfolio",
    description: "Selected work, experience, and ideas from Mohammed Ibrahim.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2f0e9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
