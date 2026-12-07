import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import { SiteChrome } from "@/components/site-chrome";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { PageTransitions } from "@/components/page-transitions";
import { AdsConversions } from "@/components/ads-conversions";
import { siteContent } from "@/data/site";
import { absoluteSiteUrl, getOpenGraphImage, seoDefaults } from "@/data/seo";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});
const serif = localFont({
  src: "../public/fonts/GeistSerif-Triangle.woff2",
  weight: "400",
  style: "normal",
  fallback: ["Georgia", "serif"],
  variable: "--font-geist-serif-triangle",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const description = siteContent.seo.description;

const GTM_ID = "GTM-NVNXHP63";
const gtmSnippet = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#101b16" },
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
    images: [{ url: siteContent.seo.ogImage, alt: siteContent.seo.ogImageAlt }],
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-ZA"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${serif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: gtmSnippet }} />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteChrome />
        {children}
        <WhatsAppFab />
        <PageTransitions />
        <AdsConversions />
      </body>
    </html>
  );
}
