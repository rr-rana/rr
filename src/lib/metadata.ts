import type { Metadata } from "next";
import { profile, siteUrl } from "@/data/site";

const pageMetadata = (
  path: string,
  title: string,
  description = profile.description,
  image = "/social.jpg",
): Metadata => {
  const fullTitle = title + " | " + profile.name;
  return {
    metadataBase: new URL(siteUrl),
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: profile.name,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
};
export { pageMetadata };
