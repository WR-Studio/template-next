import "@/app/globals.css";
import AnalyticsConsentBanner from "@/components/AnalyticsConsentBanner";
import AnalyticsProvider from "@/components/AnalyticsProvider";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";
import { Archivo_Black, Inter } from "next/font/google";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const metadataBase = new URL(siteConfig.url);

export const metadata: Metadata = {
  metadataBase,
  applicationName: siteConfig.shortTitle,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    // TODO: Adicionar keywords
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  category: "", // TODO: Adicionar categoria
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "", // TODO: Adicionar alt
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    site: siteConfig.handle,
    creator: siteConfig.handle,
    images: [siteConfig.ogImage],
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
    <html lang="pt-BR" className={`${archivoBlack.variable} ${inter.variable} scroll-smooth`}>
      <body className={inter.className}>
        <AnalyticsProvider />
        <AnalyticsConsentBanner />
        {children}
      </body>
    </html>
  );
}
