import type { Metadata } from "next";
import { DemosShowcaseContent } from "./_components/DemosShowcaseContent";

export const metadata: Metadata = {
  title: "Website Demonstrations",
  description:
    "Explore four interactive, standalone concept websites built by Studio Chawin: Morrow Café, Maison Aura, FORMA Studio, and Kestrel. Fictional concept projects showcasing design range.",
};

export default function DemosPage() {
  return <DemosShowcaseContent />;
}
