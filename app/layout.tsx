import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site";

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
  metadataBase: new URL(siteUrl),
  title: {
    default: "Artiq — Solusi Digital untuk Bisnis Anda",
    template: "%s — Artiq",
  },
  description:
    "Artiq adalah studio digital independen yang membuat website dan solusi digital sesuai kebutuhan bisnis Indonesia.",
  alternates: {
    canonical: "/",
  },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Artiq — Solusi Digital untuk Bisnis Anda",
    description:
      "Website dan solusi digital yang membantu bisnis Indonesia berkembang.",
    url: siteUrl,
    siteName: "Artiq",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
    title: "Artiq — Solusi Digital untuk Bisnis Anda",
    description:
      "Website dan solusi digital yang membantu bisnis Indonesia berkembang.",
  },
  robots: {
    index: true,
    follow: true,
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