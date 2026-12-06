import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { ThanksgivingPopup } from "@/components/ThanksgivingPopup";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { JsonLd } from "@/components/JsonLd";
import { catererSchema, chefSchema, websiteSchema } from "@/lib/schema";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { site, assets } from "@/lib/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Dragonfly Catering | Chester County Caterer in Downingtown, PA",
    template: "%s | Dragonfly Catering",
  },
  description:
    "Chef-led custom catering, private chef experiences, event bartending, and an intimate event space in Downingtown, PA, serving Chester County and the Main Line.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Dragonfly Catering | Chester County Caterer in Downingtown, PA",
    description:
      "Chef-led custom catering, private chef experiences, event bartending, and an intimate event space in Downingtown, PA, serving Chester County and the Main Line.",
    url: site.url,
    siteName: site.fullName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: assets.socialPreview,
        width: 1200,
        height: 630,
        alt: "Dragonfly Catering chef-led catering in Chester County",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Dragonfly Catering | Chester County Caterer in Downingtown, PA",
    description:
      "Chef-led custom catering, private chef experiences, event bartending, and an intimate event space in Downingtown, PA, serving Chester County and the Main Line.",
    images: [
      {
        url: assets.twitterPreview,
        alt: "Dragonfly Catering chef-led catering in Chester County",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} h-full`}>
      <body id="top" className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-warmwhite px-4 py-3 text-sm font-semibold text-plum shadow-lg transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <JsonLd data={[catererSchema(), chefSchema(), websiteSchema()]} />
        <AnalyticsTracker />
        {/* Google Analytics 4 */}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            <Script id="ga4-init" strategy="lazyOnload">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileStickyCta />
        <ThanksgivingPopup />
      </body>
    </html>
  );
}
