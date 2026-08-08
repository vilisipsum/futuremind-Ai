import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://futuremindsai.com"),
  title: "FutureMinds AI | Agra — AI, Coding & Technology for Kids",
  description:
    "Personalized AI, Coding & Digital Technology education for children aged 8–17 in Agra. Project-based in-home classes. Don't just use technology — architect with it.",
  keywords: [
    "AI classes for kids Agra",
    "coding for children Agra",
    "AI Future Kids",
    "home tuition AI coding Agra",
    "FutureMinds AI",
    "robotics and AI for kids Agra",
  ],
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "FutureMinds AI — Agra's Elite 1-on-1 AI Mentorship for Kids",
    description:
      "Teach your child to create with AI. Personalized in-home masterclasses for ages 8–17.",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#04060d] text-slate-50">
        {children}
      </body>
    </html>
  );
}
