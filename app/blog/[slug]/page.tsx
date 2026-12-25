import { Clock, Calendar, Eye } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogPostBySlug, getPublishedBlogPosts } from "@/lib/supabase/queries";
import { ViewCounter } from "../_components/ViewCounter";
import { BlogPostBackLink, BlogPostFooterNav } from "./_components/BlogPostNav";
import { sanitizeHtml, escapeJsonLd } from "@/lib/security/validation";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://euchawin.vercel.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Post Not Found" };
  }
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt ?? "",
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt ?? "",
      publishedTime: post.published_at || undefined,
      modifiedTime: post.updated_at || undefined,
      images: post.cover_image_url ? [{ url: post.cover_image_url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt ?? "",
    },
  };
}

export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = await getPublishedBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getBlogPostBySlug(slug),
    getPublishedBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const chronological = [...allPosts].sort((a, b) => {
    const tA = a.published_at ? new Date(a.published_at).getTime() : 0;
    const tB = b.published_at ? new Date(b.published_at).getTime() : 0;
    return tA - tB;
  });
  const currentIdx = chronological.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx > 0 ? chronological[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < chronological.length - 1
      ? chronological[currentIdx + 1]
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.published_at || undefined,
    dateModified: post.updated_at || post.published_at || undefined,
    url: `${siteUrl}/blog/${post.slug}`,
    image: post.cover_image_url || undefined,
    author: {
      "@type": "Person",
      name: "Chawin Phaikeaw",
      url: siteUrl,
    },
  };

  return (
    <div className="section-padding">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(jsonLd) }}
      />
      <ViewCounter slug={slug} />
      <article className="container-main max-w-[720px]">
        <BlogPostBackLink variant="text" />

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {post.category && <span className="badge badge-default">{post.category}</span>}
          <span
            className="flex items-center gap-1.5 text-caption"
            style={{ color: "var(--text-tertiary)" }}
          >
            <Clock size={11} /> {post.reading_time_minutes} min read
          </span>
          <span
            className="flex items-center gap-1.5 text-caption"
            style={{ color: "var(--text-tertiary)" }}
          >
            <Calendar size={11} /> {post.published_at ? formatDate(post.published_at) : ""}
          </span>
          {post.view_count !== undefined && post.view_count >= 50 && (
            <span
              className="flex items-center gap-1.5 text-caption"
              style={{ color: "var(--text-tertiary)" }}
            >
              <Eye size={11} /> {post.view_count} views
            </span>
          )}
        </div>

        {/* Title */}
        <h1
          className="font-serif text-[2rem] sm:text-h1 mb-6 leading-tight"
          style={{ color: "var(--text-primary)" }}
        >
          {post.title}
        </h1>

        {/* Featured image */}
        <div
          className="relative w-full rounded-xl mb-10 flex items-center justify-center overflow-hidden"
          style={{
            height: "360px",
            background: "var(--bg-surface-2)",
            border: "1px solid var(--border)",
          }}
        >
          {post.cover_image_url ? (
            <Image
              src={post.cover_image_url}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
              priority
            />
          ) : (
            <span className="text-6xl opacity-20">✍</span>
          )}
        </div>

        {/* Content — rendered immediately at opacity 1 for fast reading & SEO */}
        <div
          className="prose-portfolio max-w-none"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content || "") }}
        />

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div
            className="mt-12 pt-8 border-t flex flex-wrap gap-2"
            style={{ borderColor: "var(--border)" }}
          >
            {post.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Chronological Previous / Next Article navigation */}
        {(prevPost || nextPost) && (
          <BlogPostFooterNav
            prevPost={prevPost ? { slug: prevPost.slug, title: prevPost.title } : null}
            nextPost={nextPost ? { slug: nextPost.slug, title: nextPost.title } : null}
          />
        )}
      </article>
    </div>
  );
}
