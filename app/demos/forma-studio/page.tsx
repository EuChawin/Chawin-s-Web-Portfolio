import type { Metadata } from "next";
import { FormaStudioDemo } from "@/components/demos/FormaStudioDemo";

export const metadata: Metadata = {
  title: "FORMA Studio — Concept Website Demo",
  description:
    "Interactive interior architecture & consulting concept website demonstration built by Studio Chawin. Fictional brand showcasing minimalist Swiss-editorial web design.",
};

export default function FormaStudioPage() {
  return <FormaStudioDemo />;
}
