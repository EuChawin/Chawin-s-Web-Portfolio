import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { SiteShell } from "@/components/layout/SiteShell";
import { STUDIO_CONFIG } from "@/lib/studio/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://euchawin.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chawin Phaikeaw — Computer Engineering Student & Studio Chawin",
    template: "%s | Chawin Phaikeaw",
  },
  description:
    "Personal portfolio of Chawin Phaikeaw — Computer Engineering student at KMITL and founder of Studio Chawin, building clean landing pages, personal portfolios, and small business websites.",
  keywords: [
    "Chawin Phaikeaw",
    "EuChawin",
    "Studio Chawin",
    "Landing page designer Thailand",
    "Portfolio website Bangkok",
    "Small business website",
    "Next.js websites",
    "Computer Engineering KMITL",
    "Solo web studio",
  ],
  authors: [{ name: "Chawin Phaikeaw", url: siteUrl }],
  creator: "Chawin Phaikeaw",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: STUDIO_CONFIG.founderName,
    title: "Chawin Phaikeaw — Computer Engineering Student & Studio Chawin",
    description:
      "Personal portfolio of Chawin Phaikeaw and home of Studio Chawin — clean websites, landing pages, and portfolios built simply and honestly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chawin Phaikeaw — Computer Engineering Student & Studio Chawin",
    description:
      "Computer Engineering student at KMITL and founder of Studio Chawin — clean websites, landing pages, and portfolios.",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: STUDIO_CONFIG.name,
  url: `${siteUrl}/studio`,
  description:
    "Solo web studio specializing in clean landing pages, personal portfolios, small business websites, and quick website refreshes.",
  email: `mailto:${STUDIO_CONFIG.email}`,
  areaServed: ["TH", "Worldwide"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangkok",
    addressCountry: "TH",
  },
  founder: {
    "@type": "Person",
    name: STUDIO_CONFIG.founderName,
    url: siteUrl,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "King Mongkut's Institute of Technology Ladkrabang (KMITL)",
    },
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..600;1,300..500&family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,400..700;1,400..600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            <SiteShell>{children}</SiteShell>
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
