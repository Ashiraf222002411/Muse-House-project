import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muse House Rwanda — Where Rwandan Creativity Meets the World",
  description:
    "Rwanda's first digital marketplace and creative hub — connecting artists, musicians, designers and makers to global audiences, buyers, and opportunities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
