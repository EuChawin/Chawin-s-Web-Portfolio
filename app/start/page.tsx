import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { StartProjectForm } from "./_components/StartProjectForm";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Request a clear fixed-scope quote for a landing page, personal portfolio, small business website, or website refresh with Studio Chawin.",
};

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <div className="section-padding">
      <div className="container-main">
        <Reveal>
          <p className="section-label mb-3">Start a Project</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1
            className="font-serif text-display leading-none mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            Request a quote.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            className="text-body-lg mb-12 max-w-2xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Share a few details about the website, portfolio, or page refresh you have in mind. You&apos;ll hear back directly from Chawin within 24–48 hours—no sales team, no pressure.
          </p>
        </Reveal>

        <StartProjectForm initialService={service} />
      </div>
    </div>
  );
}
