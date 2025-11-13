import { Metadata } from "next";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
}

export function generateSEO({ title, description, keywords, ogImage }: SEOProps): Metadata {
  return {
    title: `${title} | El Sol Energy Solutions UK`,
    description,
    keywords: keywords || "solar energy, renewable energy, solar panels, battery storage, EV charging, UK",
    openGraph: {
      title: `${title} | El Sol Energy Solutions UK`,
      description,
      images: ogImage ? [ogImage] : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | El Sol Energy Solutions UK`,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

// This is a utility component/function for generating SEO metadata
// Usage in pages: export const metadata = generateSEO({ title: "...", description: "..." });



