import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { STUDIO_CONFIG } from "@/lib/studio/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://euchawin.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chawin Phaikeaw — Computer Engineering Student & Studio Chawin",
    template: "%s | Chawin Phaikeaw",
  },
  description:
    "Personal portfolio of Chawin Phaikeaw — Computer Engineering student at KMITL and founder of Studio Chawin, building fast Next.js websites, practical AI & workflow automation, and custom web apps.",
  keywords: [
    "Chawin Phaikeaw",
    "EuChawin",
    "Studio Chawin",
    "Next.js developer Thailand",
    "Web development Bangkok",
    "AI workflow automation",
    "Custom web app MVP",
    "Computer Engineering KMITL",
    "Founder-led studio",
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
      "Personal portfolio of Chawin Phaikeaw and home of Studio Chawin — practical web software and AI systems built directly with the engineer.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chawin Phaikeaw — Computer Engineering Student & Studio Chawin",
    description:
      "Computer Engineering student at KMITL and founder of Studio Chawin — web software and practical AI systems.",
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
    "Founder-led digital technology studio specializing in custom Next.js websites, practical AI & workflow automation, and database-backed web apps.",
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
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
