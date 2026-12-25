import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { STUDIO_CONFIG, STUDIO_SERVICES, getServiceBySlug } from "@/lib/studio/data";
import { getPublishedProjects } from "@/lib/supabase/queries";
import { escapeJsonLd } from "@/lib/security/validation";
import { ServiceDetailContent } from "./_components/ServiceDetailContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://euchawin.vercel.app";

export function generateStaticParams() {
  return STUDIO_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  const url = `${siteUrl}/services/${service.slug}`;
  return {
    title: `${service.title} | Studio Chawin`,
    description: service.tagline,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${service.title} | Studio Chawin`,
      description: service.tagline,
    },
  };
}

export const revalidate = 3600;

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "web-development") redirect("/services/business-websites");
  if (slug === "ai-automation" || slug === "software-mvp") redirect("/services");

  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const allProjects = await getPublishedProjects();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.tagline,
    url: `${siteUrl}/services/${service.slug}`,
    provider: {
      "@type": "ProfessionalService",
      name: STUDIO_CONFIG.name,
      url: `${siteUrl}/studio`,
    },
    areaServed: ["TH", "Worldwide"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(serviceJsonLd) }}
      />
      <ServiceDetailContent slug={slug} allProjects={allProjects} />
    </>
  );
}
