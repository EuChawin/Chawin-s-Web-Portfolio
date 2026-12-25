import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { ServicesCatalog } from "./_components/ServicesCatalog";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Websites, AI & workflow automation, and custom web apps by Studio Chawin. Transparent starting ranges in THB and USD for Thailand and international clients.",
};

export default function ServicesPage() {
  return (
    <div className="section-padding">
      <div className="container-main">
        <Reveal>
          <p className="section-label mb-3">Services & Pricing</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1
            className="font-serif text-display leading-none mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            Services.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            className="text-body-lg mb-12 max-w-2xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Clear, realistically scoped engagements for founders, startups, and small businesses in Thailand and worldwide. All pricing below reflects starting estimates—final quotes are always fixed in writing after discovery.
          </p>
        </Reveal>

        <ServicesCatalog />
      </div>
    </div>
  );
}
