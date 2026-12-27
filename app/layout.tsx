import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { SiteShell } from "@/components/layout/SiteShell";
import { STUDIO_CONFIG } from "@/lib/studio/data";
import { escapeJsonLd } from "@/lib/security/validation";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.euchawin.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chawin Phaikeaw — Computer Engineering Student & Builder",
    template: "%s | Chawin Phaikeaw",
  },
  description:
    "Personal portfolio of Chawin Phaikeaw — Computer Engineering student at KMITL building ML systems, software products, and founder of Origoform.",
  keywords: [
    "Chawin Phaikeaw",
    "EuChawin",
    "Origoform",
    "Computer Engineering KMITL",
    "Machine Learning Thailand",
    "Web developer Bangkok",
    "Next.js websites",
  ],
  authors: [{ name: "Chawin Phaikeaw", url: siteUrl }],
  creator: "Chawin Phaikeaw",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: STUDIO_CONFIG.founderName,
    title: "Chawin Phaikeaw — Computer Engineering Student & Builder",
    description:
      "Computer Engineering student at KMITL building ML systems, software products, and founder of Origoform.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Chawin Phaikeaw — Computer Engineering Student & Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chawin Phaikeaw — Computer Engineering Student & Builder",
    description:
      "Computer Engineering student at KMITL building ML systems, software products, and founder of Origoform.",
    images: ["/opengraph-image.png"],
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
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: STUDIO_CONFIG.founderName,
  alternateName: "ชวิน ไพรเขียว",
  url: siteUrl,
  image: `${siteUrl}/icon-512.png`,
  jobTitle: "Computer Engineering Student & Founder of Origoform",
  email: `mailto:${STUDIO_CONFIG.email}`,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "King Mongkut's Institute of Technology Ladkrabang (KMITL)",
  },
  sameAs: [
    STUDIO_CONFIG.socials.github,
    STUDIO_CONFIG.socials.linkedin,
    STUDIO_CONFIG.socials.instagram,
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: escapeJsonLd(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            <SiteShell>{children}</SiteShell>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
