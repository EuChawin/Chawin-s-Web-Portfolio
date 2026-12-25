import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/ui/LocalizedPageHeader";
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
        <LocalizedPageHeader pageKey="blog" subtitleMaxWidth="max-w-xl" />
        <BlogList initialPosts={posts} />
      </div>
    </div>
  );
}
