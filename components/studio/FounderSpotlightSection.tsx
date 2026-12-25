import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { Profile } from "@/lib/types/database";
import { STUDIO_CONFIG } from "@/lib/studio/data";

export function FounderSpotlightSection({ profile }: { profile: Profile | null }) {
  const firstName = profile?.full_name?.split(" ")[0] || "Chawin";

  return (
    <section
      className="section-padding border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="container-main">
        <Reveal>
          <div
            className="rounded-2xl border p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div className="md:col-span-4">
              <div
                className="relative w-full max-w-[280px] aspect-[4/5] rounded-2xl overflow-hidden border mx-auto md:mx-0"
                style={{
                  background: "var(--bg-surface-2)",
                  borderColor: "var(--border)",
                }}
              >
                {profile?.avatar_url ? (
                  <Image
                    src={profile.avatar_url}
                    alt={STUDIO_CONFIG.founderName}
                    fill
                    sizes="(max-width: 768px) 280px, 280px"
                    className="object-cover"
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-center font-serif text-6xl"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {firstName[0]}
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-8">
              <p className="section-label mb-3">Meet the Founder</p>
              <h2
                className="font-serif text-h2 leading-tight mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                Small by design, accountable from start to finish.
              </h2>
              <p
                className="text-body-lg leading-relaxed mb-4 max-w-2xl"
                style={{ color: "var(--text-secondary)" }}
              >
                I&apos;m {STUDIO_CONFIG.founderName}, a Computer Engineering student at KMITL in Bangkok. I started {STUDIO_CONFIG.name} to build clean, fast websites, portfolios, and landing pages for people and small businesses—using modern web tools and AI-assisted workflows to move fast while keeping every detail tested and easy to maintain.
              </p>
              <p
                className="text-body leading-relaxed mb-8 max-w-2xl"
                style={{ color: "var(--text-secondary)" }}
              >
                My background includes GCI World 2026 (University of Tokyo Matsuo-Iwasawa Lab), the ODOS program at Aalto University in Finland, competitive ML builds, and hands-on AI evaluation work with Mercor and Outlier. I speak Thai and English fluently and cap my workload deliberately so every project gets real attention.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="/" className="btn-primary">
                  View Personal Portfolio
                  <ArrowRight size={14} />
                </Link>
                <Link href="/blog" className="btn-ghost">
                  Read the Journal
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
