import { Geist, Geist_Mono } from "next/font/google";
import { Metadata, ResolvingMetadata } from "next";
import "./globals.css";

import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

interface IProps {
  children: React.ReactNode;
  params: Promise<{
    [key: string]: string;
  }>;
}

export async function generateMetadata(
  props: IProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: "Buydl - Buy without selling",
    description:
      "A collateralized purchase and savings system for the age of inflation.",
    metadataBase: new URL("https://buydl.com"),
    openGraph: {
      title: "Buydl - Buy without selling",
      description:
        "No need to sell — use your crypto as collateral. Instantly borrow USD to shop, travel, or pay, and reclaim your crypto anytime.",
      url: "https://buydl.com",
      siteName: "Buydl",
      images: ["/opengraph-image.jpg", ...previousImages],
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      site: "@Buydl",
      title: "Buydl - Buy without selling",
      description:
        "A collateralized purchase and savings system for the age of inflation.",
      images: "/opengraph-image.jpg",
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: ["/favicon.ico"],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180" },
        { url: "/apple-icon-152.png", sizes: "152x152" },
      ],
      other: [
        {
          rel: "manifest",
          url: "/site.webmanifest",
        },
        {
          rel: "mask-icon",
          url: "/safari-pinned-tab.svg",
          color: "#0F3003",
        },
      ],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
