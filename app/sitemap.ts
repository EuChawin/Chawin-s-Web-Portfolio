import type { MetadataRoute } from "next";
import { getPublishedProjects, getPublishedBlogPosts } from "@/lib/supabase/queries";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://euchawin.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    { path: "", priority: 1.0 },
    { path: "/projects", priority: 0.9 },
    { path: "/about", priority: 0.8 },
    { path: "/blog", priority: 0.85 },
    { path: "/activities", priority: 0.7 },
    { path: "/certifications", priority: 0.65 },
    { path: "/achievements", priority: 0.65 },
    { path: "/skills", priority: 0.65 },
    { path: "/gallery", priority: 0.6 },
    { path: "/resume", priority: 0.75 },
    { path: "/recommendations", priority: 0.65 },
    { path: "/contact", priority: 0.8 },
  ].map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority,
  }));

  const [projects, posts] = await Promise.all([
    getPublishedProjects(),
    getPublishedBlogPosts(),
  ]);

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: project.updated_at || project.created_at || new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const postRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updated_at || post.published_at || new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...projectRoutes, ...postRoutes];
}
