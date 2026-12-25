import type { Metadata } from "next";
import { MorrowCafeDemo } from "@/components/demos/MorrowCafeDemo";

export const metadata: Metadata = {
  title: "Morrow Café — Concept Website Demo",
  description:
    "Interactive café concept website demonstration built by Studio Chawin. Fictional brand created to showcase specialty F&B web design.",
};

export default function MorrowCafePage() {
  return <MorrowCafeDemo />;
}
