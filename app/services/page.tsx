import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/ui/LocalizedPageHeader";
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
        <LocalizedPageHeader pageKey="services" />
        <ServicesCatalog />
      </div>
    </div>
  );
}
