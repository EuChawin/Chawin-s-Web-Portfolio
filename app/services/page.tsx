import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { ServicesCatalog } from "./_components/ServicesCatalog";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Clean landing pages, personal portfolios, small business websites, and quick website refreshes by Studio Chawin. Accessible starter pricing in THB and USD.",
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
            Simple, realistically scoped website services for individuals, founders, and small businesses in Thailand and worldwide. Starter pricing is listed honestly below—final quotes are always fixed in writing before work begins.
          </p>
        </Reveal>

        <ServicesCatalog />
      </div>
    </div>
  );
}
