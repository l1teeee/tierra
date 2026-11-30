import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const displayFont = Inter_Tight({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Tierra",
  description: "Tierra: ilustración coloreada a mano en una sola tinta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={displayFont.variable}>
      <body>{children}</body>
    </html>
  );
}
