import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Umuko Lodge — A quieter kind of escape",
  description: "An independent website concept celebrating slow stays, thoughtful hospitality and the beauty of Rwanda.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Umuko Lodge — A quieter kind of escape",
    description: "Find your stillness. Discover a slower side of Rwanda.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}