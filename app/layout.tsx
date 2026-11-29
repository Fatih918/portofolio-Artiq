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
    default: "Artiq — Solusi Digital untuk Bisnis Anda.",
    template: "%s — Artiq",
  },
  description:
    "Artiq adalah studio digital independen yang membuat website dan solusi digital sesuai kebutuhan bisnis Indonesia.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Artiq — Digital Solutions, Built with Purpose.",
    description:
      "Website dan solusi digital yang membantu bisnis Indonesia berkembang.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${manrope.variable} ${inter.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}