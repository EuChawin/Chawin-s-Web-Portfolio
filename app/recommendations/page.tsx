import type { Metadata } from "next";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { RECOMMENDATIONS } from "@/lib/data/recommendations-data";
import { RecommenderAvatar } from "@/components/ui/RecommenderAvatar";

export const metadata: Metadata = {
  title: "Recommendations",
  description: "Professional recommendations and words from mentors of Chawin Phaikeaw.",
};

function splitLeadSentence(text: string): { lead: string; rest: string } {
  const match = text.match(/^([^.!?]+[.!?]+)\s*([\s\S]*)$/);
  if (!match) return { lead: text, rest: "" };
  return { lead: match[1].trim(), rest: match[2].trim() };
}

export default function RecommendationsPage() {
  return (
    <div className="section-padding">
      <div className="container-main">
        <Reveal>
          <p className="section-label mb-3">Testimonials</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1
            className="font-serif text-display leading-none mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            Recommendations.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            className="text-body-lg mb-14 max-w-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            A few words from the mentors and educators who have helped shape my academic and personal journey.
          </p>
        </Reveal>

        <StaggerChildren className="grid grid-cols-1 gap-7">
          {RECOMMENDATIONS.map((rec) => {
            const { lead, rest } = splitLeadSentence(rec.text);
            return (
              <StaggerItem key={rec.id}>
                <article
                  className="p-8 md:p-10 border rounded-2xl transition-all duration-200 hover:shadow-md"
                  style={{
                    background: "var(--bg-surface)",
                    borderColor: "var(--border)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Author Info */}
                    <div className="md:col-span-4 flex flex-row md:flex-col items-center md:items-start gap-4">
                      <RecommenderAvatar
                        name={rec.name}
                        initials={rec.initials}
                        image={rec.image}
                        size="lg"
                      />
                      <div>
                        <h2
                          className="font-medium text-lg leading-snug"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {rec.name}
                        </h2>
                        <p
                          className="text-sm mt-0.5"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {rec.position}
                        </p>
                        <p
                          className="text-xs font-medium mt-1"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {rec.organization}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Lead pull-quote + Full Letter */}
                    <div className="md:col-span-8">
                      <blockquote
                        className="font-serif text-[1.5rem] md:text-[1.65rem] leading-snug mb-4"
                        style={{ color: "var(--text-primary)" }}
                      >
                        &ldquo;{lead}&rdquo;
                      </blockquote>
                      {rest && (
                        <p
                          className="text-body leading-relaxed"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {rest}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </div>
  );
}
