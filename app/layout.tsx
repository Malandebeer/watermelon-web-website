import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Geist } from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { SpeedInsights } from "@/components/speed-insights";
import { ThemeRegistry } from "@/components/theme-registry";
import { siteContent } from "@/data/site";
import { absoluteSiteUrl, getOpenGraphImage, seoDefaults } from "@/data/seo";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const description = siteContent.seo.description;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#060608" },
  ],
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.seo.siteUrl),
  title: {
    default: siteContent.seo.title,
    template: `%s | ${siteContent.brand.name}`,
  },
  description,
  manifest: "/manifest.webmanifest",
  applicationName: siteContent.brand.name,
  authors: [{ name: siteContent.brand.name, url: siteContent.seo.siteUrl }],
  creator: siteContent.brand.name,
  publisher: siteContent.brand.name,
  category: "Website design and development",
  icons: {
    icon: [{ url: "/watermelon-favicon.png", type: "image/png", sizes: "512x512" }],
    shortcut: ["/watermelon-favicon.png"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  alternates: { canonical: absoluteSiteUrl("/") },
  openGraph: {
    title: siteContent.seo.title,
    description,
    url: absoluteSiteUrl("/"),
    siteName: siteContent.brand.descriptor,
    locale: seoDefaults.locale,
    type: "website",
    images: getOpenGraphImage(),
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description,
    images: [siteContent.seo.ogImage],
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
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  other: {
    "geo.region": "ZA",
    "geo.placename": "South Africa",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" data-scroll-behavior="smooth" className={sans.variable}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteChrome />
        <ThemeRegistry>{children}</ThemeRegistry>
        <Analytics />
        {/* Suspense required: SpeedInsights uses useSearchParams */}
        <Suspense fallback={null}>
          <SpeedInsights />
        </Suspense>
      </body>
    </html>
  );
}

