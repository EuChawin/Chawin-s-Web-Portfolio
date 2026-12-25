import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { STUDIO_SERVICES, getServiceBySlug } from "@/lib/studio/data";
import { getPublishedProjects } from "@/lib/supabase/queries";
import { ServiceDetailContent } from "./_components/ServiceDetailContent";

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
  return {
    title: service ? service.title : "Service",
    description: service?.tagline ?? "",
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

  return <ServiceDetailContent slug={slug} allProjects={allProjects} />;
}
