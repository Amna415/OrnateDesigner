import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { DEFAULT_SETTINGS, getSettings } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  let settings = DEFAULT_SETTINGS;
  try {
    settings = await getSettings();
  } catch {
    settings = DEFAULT_SETTINGS;
  }
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ornatedesigns.pk"),
    title: {
      default: settings.seoTitle || "Ornate Designs",
      template: "%s · Ornate Designs",
    },
    description: settings.seoDescription,
    keywords: [
      "Ornate Designs",
      "interior design",
      "architecture design",
      "exterior design",
      "3D architectural visualisation",
      "landscape design",
      "interior designer Pakistan",
    ],
    authors: [{ name: "Ornate Designs" }],
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      type: "website",
      locale: "en_US",
      siteName: settings.studioName,
      images: settings.ogImage ? [{ url: settings.ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: settings.ogImage ? [settings.ogImage] : undefined,
    },
    robots: { index: true, follow: true },
    icons: { icon: "/icon.svg", apple: "/icon.svg" },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
