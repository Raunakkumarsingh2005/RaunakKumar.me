import { Metadata } from "next";

// =================================================================================
// 1. BASE CONFIGURATION
// =================================================================================

const BASE_URL = process.env.NEXT_PUBLIC_URL || "https://raunakkumar.me";

export const siteConfig = {
  name: "Raunak Kumar Singh",
  username: "raunakkumar_27",
  description: "Java Developer, Building and exploring in tech",
  url: BASE_URL,
  ogImage: "/og-image.png?v2",
  links: {
    twitter: "https://x.com/RaunakKumar_27",
    github: "https://github.com/Raunakkumarsingh2005",
  },
};

// =================================================================================
// 2. METADATA GENERATOR
// =================================================================================

interface MetadataProps {
  title?: string;
  description?: string;
  image?: string;
  icons?: string | Array<any>;
  noIndex?: boolean;
}

export function constructMetadata({
  title = "Raunak Kumar Singh — Java Developer",
  description = siteConfig.description,
  image = siteConfig.ogImage,
  icons = "/favicon.ico?v=2",
  noIndex = false,
}: MetadataProps = {}): Metadata {
  return {
    // 1. Basic Metadata
    title: {
      default: title,
      template: `%s`,
    },
    description,
    
    // 2. Open Graph (Facebook, Discord, etc.)
    openGraph: {
      title,
      description,
      url: siteConfig.url,
      siteName: "Raunak's Portfolio",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: description,
        },
      ],
    },

    // 3. Twitter Card
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@RaunakKumar_27",
    },

    // 4. Icons
    icons: {
      icon: icons,
      shortcut: icons,
      apple: icons,
    },

    // 5. Technical SEO
    metadataBase: new URL(siteConfig.url),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}