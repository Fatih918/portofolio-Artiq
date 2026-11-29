import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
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
    title: "Artiq — Solusi Digital untuk Bisnis Anda.",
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
      <body className={`${spaceGrotesk.variable} ${dmSans.variable} ${geistMono.variable}`}>
        <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
        {children}
      </body>
    </html>
  );
}