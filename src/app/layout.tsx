import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Devanagari, Noto_Sans_Tamil } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { DEFAULT_OG_IMAGE, resolveOgImageInfo, SITE_NAME, SITE_URL } from "@/utils/seoBase";
import siteStats from "@/data/siteStats.json";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { LocaleScrollRestorer } from "@/components/layout/LocaleScrollRestorer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  subsets: ["tamil"],
});

const defaultOg = resolveOgImageInfo(DEFAULT_OG_IMAGE);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Healthy Awareness — Explore Nutrition & Health Benefits of Foods",
    template: "%s | Healthy Awareness",
  },
  description:
    `Discover research-backed nutritional facts, health scores, glycemic awareness, and dietary benefits of ${siteStats.totalFoods}+ fruits, vegetables, millets, pulses, seafood, and superfoods.`,
  applicationName: SITE_NAME,
  category: "Health & Nutrition",
  keywords: [
    "nutrition",
    "health benefits",
    "fruits",
    "vegetables",
    "millets",
    "superfoods",
    "calories",
    "vitamins",
    "healthy eating",
    "nutrition facts",
    "food health scores",
  ],
  authors: [{ name: "Healthy Awareness Team", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      es: `${SITE_URL}/es/`,
      hi: `${SITE_URL}/hi/`,
      ta: `${SITE_URL}/ta/`,
      'x-default': SITE_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Healthy Awareness — Explore Nutrition & Health Benefits of Foods",
    description:
      "Discover research-backed nutritional facts, health scores, and dietary benefits of fruits, vegetables, nuts, millets, and superfoods.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: defaultOg.url,
        width: defaultOg.width ?? 800,
        height: defaultOg.height ?? 800,
        ...(defaultOg.type ? { type: defaultOg.type } : {}),
        alt: "Healthy Awareness nutritional encyclopedia banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthy Awareness — Explore Nutrition & Health Benefits of Foods",
    description:
      "Discover research-backed nutritional facts, health scores, and dietary benefits of fruits, vegetables, nuts, millets, and superfoods.",
    images: [defaultOg.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${notoDevanagari.variable} ${notoTamil.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`}
        </Script>
        <GoogleAnalytics />
        <LocaleScrollRestorer />
        {children}
      </body>
    </html>
  );
}
