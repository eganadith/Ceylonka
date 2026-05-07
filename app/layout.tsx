import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CEYLONKA Dubai",
  description: "Authentic Sri Lankan Restaurant at Dubai Marina",
  icons: {
    icon: "/Asset%201.png",
    shortcut: "/Asset%201.png",
    apple: "/Asset%201.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
