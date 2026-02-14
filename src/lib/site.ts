import { Metadata } from "next";

export const siteConfig = {
  name: "ReelSnap",
  domain: "reelsnap.in",
  shortName: "ReelSnap",
  creator: "ReelSnap Team",
  description:
    "ReelSnap - Best Instagram Downloader. Save Reels, Videos, Photos, Stories, and Audio in MP3/MP4. Free, fast, and secure.",
  ogDescription:
    "Download Instagram Reels, Videos, Photos, and Stories in HD. Convert Instagram Video to MP3. Free and unlimited downloads with ReelSnap.",
  url: "https://reelsnap.in",
  keywords: ["instagram downloader", "reels downloader", "instagram audio download", "story saver", "instagram to mp3", "reelsnap", "instagram photo download"],
};

export const siteMetadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  creator: siteConfig.creator,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteConfig.name,
    description: siteConfig.ogDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.ogDescription,
    creator: siteConfig.creator,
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
  icons: {
    icon: "/Instagram_logo.png", // Consider finding a new logo if available later, but keeping for now
    apple: "/apple-touch-icon.png",
  },
  manifest: "/web.manifest.json",
};
