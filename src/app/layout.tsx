import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import { WebMcpRegistration } from "@/components/WebMcpRegistration";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.futuremindsai.online"),
  title: {
    default: "Coding & AI Classes for Kids | Agra In-Home & Live Online | FutureMinds AI",
    template: "%s | FutureMinds AI Agra",
  },
  description:
    "Hands-on coding, Python and AI classes for kids. Request a free in-home discovery class in selected Agra areas or enquire about live online classes.",
  keywords: [
    "coding classes for kids in Agra",
    "AI classes for kids Agra",
    "Python home tutor Agra",
    "in-home coding tuition Agra",
    "computer coding classes Civil Lines Agra",
    "coding classes Dayalbagh Agra",
    "robotics and AI for kids Agra",
    "winter coding camp Agra 2026",
    "FutureMinds AI Agra",
  ],
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
        },
      }
    : {}),
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/logo.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "FutureMinds AI | In-Home Agra & Live Online Coding for Kids",
    description:
      "Project-based coding and AI lessons for children, in selected Agra neighbourhoods or live online.",
    url: "https://www.futuremindsai.online",
    siteName: "FutureMinds AI",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "FutureMinds AI Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FutureMinds AI | In-Home Agra & Live Online Coding for Kids",
    description:
      "Project-based coding and AI lessons for children, in selected Agra neighbourhoods or live online.",
    creator: "@FutureMindsAI",
    images: ["/logo.png"],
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
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Agra, Uttar Pradesh, India",
    "geo.position": "27.1767;78.0081",
    ICBM: "27.1767, 78.0081",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link
          rel="stylesheet"
          href="https://chatzy-kb-store.s3.amazonaws.com/icons/5ab07987-b5db-477c-82ff-1287e0883acb"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#04060d] text-slate-50">
        <WebMcpRegistration />
        {children}
        <Analytics />
        <SpeedInsights />
        <Script
          src="https://chatzy-kb-store.s3.amazonaws.com/icons/56706cc4-b3ba-4eba-9610-f2fb07008a5c"
          id="e9687285-2e74-4f23-8560-25aa36ae7daa"
          className="chatzy_widget_script"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
