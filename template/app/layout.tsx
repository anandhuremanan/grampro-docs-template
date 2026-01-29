import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { RootLayout } from "@/core/layouts/RootLayout";

export const metadata: Metadata = {
  title: siteConfig.metadata.title,
  description: siteConfig.metadata.description,
  keywords: siteConfig.metadata.keywords,
  authors: siteConfig.metadata.authors,
  creator: siteConfig.metadata.creator,
  openGraph: siteConfig.metadata.openGraph,
  twitter: siteConfig.metadata.twitter,
  metadataBase: new URL(siteConfig.baseUrl),
};

export default RootLayout;

