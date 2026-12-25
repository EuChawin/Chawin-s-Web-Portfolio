import type { Metadata } from "next";
import { DemosShowcaseContent } from "./_components/DemosShowcaseContent";

export const metadata: Metadata = {
  title: "Website Demonstrations",
  description:
    "Explore three interactive, standalone concept websites built by Studio Chawin: Morrow Café, Maison Aura, and FORMA Studio. Fictional concept projects showcasing design range.",
};

export default function DemosPage() {
  return <DemosShowcaseContent />;
}
