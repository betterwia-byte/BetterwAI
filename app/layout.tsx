import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import config from "@/data/config";

// Les polices du site BetterwAI, servies par la page elle-meme (aucune requete vers Google).
const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces.woff2", weight: "500 700", style: "normal" },
    { path: "./fonts/fraunces-italic.woff2", weight: "500 700", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});
const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "400 800",
  variable: "--font-manrope",
  display: "swap",
});
const dmMono = localFont({
  src: "./fonts/dm-mono.woff2",
  weight: "500",
  variable: "--font-dm-mono",
  display: "swap",
  preload: false,
});

const title = `${config.profile.name} | Mes liens`;
const description = "Tous les liens de BetterwAI : la communauté Discord, YouTube, TikTok, Instagram et Facebook.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#e7e4dc",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${manrope.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
