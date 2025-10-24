import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://teslaelectronics.ca'),
  title: {
    default: "Tesla Electronics | Global Industrial Procurement & Consulting",
    template: "%s | Tesla Electronics",
  },
  description:
    "Tesla Electronics provides comprehensive procurement, consulting, and shipping solutions for mechanical, electrical, and instrumentation products to oil & gas industries worldwide. Based in Kitchener, ON, serving Middle East, Canada, USA & globally.",
  keywords: [
    "industrial procurement",
    "oil and gas procurement",
    "mechanical products supplier",
    "electrical solutions",
    "instrumentation products",
    "global shipping",
    "industrial consulting",
    "Tesla Electronics",
    "Kitchener Ontario",
    "B2B procurement",
    "international logistics",
    "compliance services",
  ],
  authors: [{ name: "Tesla Electronics", url: "https://teslaelectronics.ca" }],
  creator: "Tesla Electronics",
  publisher: "Tesla Electronics",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/images/logo/logo-icon.png", sizes: "1755x1687", type: "image/png" },
    ],
    apple: "/images/logo/logo-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://teslaelectronics.ca",
    siteName: "Tesla Electronics",
    title: "Tesla Electronics | Global Industrial Procurement & Consulting",
    description:
      "Comprehensive procurement and logistics solutions for the oil & gas industry. Serving Middle East, Canada, USA & worldwide with 24/7 support.",
    images: [
      {
        url: "/images/logo/logo-icon.png",
        width: 1755,
        height: 1687,
        alt: "Tesla Electronics Logo - Global Industrial Procurement",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tesla Electronics | Global Industrial Procurement",
    description:
      "Comprehensive procurement and logistics solutions for the oil & gas industry",
    images: ["/images/logo/logo-icon.png"],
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
  verification: {
    // Add these when you have them
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
  alternates: {
    canonical: "https://teslaelectronics.ca",
  },
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
