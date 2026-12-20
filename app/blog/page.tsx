import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedBlogPosts } from "@/lib/supabase/queries";
import { BlogList } from "./_components/BlogList";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts, reflections, and technical writing by Chawin Phaikeaw on AI, engineering, and international experiences.",
};

export const revalidate = 3600;

export default async function BlogPage() {
  const posts = await getPublishedBlogPosts();

  return (
    <div className="section-padding">
      <div className="container-main">
        <Reveal>
          <p className="section-label mb-3">Writing</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1
            className="font-serif text-display leading-none mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            Blog.
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-body-lg mb-16 max-w-xl" style={{ color: "var(--text-secondary)" }}>
            Thoughts, experiences, and lessons from projects, technology, education, and the experiences that continue to shape my perspective.
          </p>
        </Reveal>

        <BlogList initialPosts={posts} />
      </div>
    </div>
  );
}
