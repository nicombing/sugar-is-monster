import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRAND_META } from "@/data/guidelines";

const UMAMI_WEBSITE_ID =
  process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || "7fc2d78f-1f2d-4f04-8056-1205cfc60518";

const fredoka = localFont({
  src: "./fonts/Fredoka-Variable.woff2",
  weight: "300 700",
  variable: "--font-fredoka",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  weight: "200 800",
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sugarismonster.my.id"),
  title: {
    default: `${BRAND_META.name} — ${BRAND_META.tagline}`,
    template: `%s | ${BRAND_META.name}`,
  },
  description:
    "Gerakan edukasi animasi dari Indonesia yang membantu orang tua & anak membongkar gula tambahan tersembunyi di balik minuman manis favorit — berbasis acuan Kemenkes RI & WHO.",
  keywords: [
    "Sugar Is Monster",
    "gula tersembunyi",
    "gula es teh jumbo",
    "batas gula anak WHO",
    "Kemenkes Permenkes 30 2013",
    "edukasi anak Indonesia",
    "minuman kekinian gula",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: BRAND_META.name,
    title: `${BRAND_META.name} — ${BRAND_META.hookLine}`,
    description:
      "Bongkar gula tambahan tersembunyi di balik Es Teh Jumbo, Boba, dan Kopi Susu — tanpa rasa bersalah, seru untuk ditonton bareng anak!",
    images: [
      {
        url: "/images/logo/sugar-is-monster-logo-dark.png",
        width: 1024,
        height: 1024,
        alt: "Sugar Is Monster — Bongkar gulanya, lindungi cerianya.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_META.name} — ${BRAND_META.hookLine}`,
    description: "Bongkar gula tambahan tersembunyi di balik minuman manis favorit.",
    images: ["/images/logo/sugar-is-monster-logo-dark.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${fredoka.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-canvas-cream text-plum-ink antialiased selection:bg-candy-blush selection:text-plum-ink">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:border-[3px] focus:border-plum-ink focus:bg-sugar-cream focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-bold focus:text-plum-ink"
        >
          Langsung ke konten utama
        </a>
        <Navbar />
        <main id="konten-utama" className="flex-1">
          {children}
        </main>
        <Footer />
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id={UMAMI_WEBSITE_ID}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
