import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { STUDIO_CONFIG } from "@/lib/studio/data";

export function StartProjectCtaSection() {
  return (
    <section
      className="section-padding border-t"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container-main">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-4">Start a Conversation</p>
            <h2
              className="font-serif text-[2.25rem] sm:text-h1 leading-tight mb-5"
              style={{ color: "var(--text-primary)" }}
            >
              Have a website, workflow, or product idea worth building?
            </h2>
            <p
              className="text-body-lg leading-relaxed mb-9 max-w-xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              Share a short summary of what you&apos;re trying to achieve. I reply within {STUDIO_CONFIG.responseTime} with honest feedback and a clear next step—whether we work together or not.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/start" className="btn-primary">
                Request a Quote
                <ArrowRight size={15} />
              </Link>
              <Link href="/services" className="btn-ghost">
                Review Services & Pricing
              </Link>
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="btn-text px-2 py-2"
              >
                <Mail size={14} />
                Email Directly
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
