import type { Metadata } from "next";
import { KestrelDemo } from "@/components/demos/KestrelDemo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://euchawin.vercel.app";

export const metadata: Metadata = {
  title: {
    absolute: "Kestrel — SaaS Product Launch Demo | Studio Chawin",
  },
  description:
    "Fictional B2B SaaS launch landing page concept demonstration designed and built by Studio Chawin.",
  alternates: { canonical: `${siteUrl}/demos/kestrel` },
};

export default function KestrelDemoPage() {
  return <KestrelDemo />;
}
