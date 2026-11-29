import type { Metadata } from "next";
import { Manrope, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Artiq — Digital Solutions, Built with Purpose.",
    template: "%s — Artiq",
  },
  description:
    "Artiq is an independent digital studio building purposeful websites and custom digital solutions for growing businesses.",
  metadataBase: new URL("https://artiq.studio"),
  openGraph: {
    title: "Artiq — Digital Solutions, Built with Purpose.",
    description:
      "Purposeful websites and digital solutions for businesses ready to grow.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${inter.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}