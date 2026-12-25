import type { Metadata } from "next";
import { MaisonAuraDemo } from "@/components/demos/MaisonAuraDemo";

export const metadata: Metadata = {
  title: "Maison Aura — Concept Website Demo",
  description:
    "Interactive salon & head spa concept website demonstration built by Studio Chawin. Fictional brand showcasing luxury wellness web design.",
};

export default function MaisonAuraPage() {
  return <MaisonAuraDemo />;
}
