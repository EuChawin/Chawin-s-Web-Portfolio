import type { Metadata } from "next";
import { SkillsContent } from "./_components/SkillsContent";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical and professional skills of Chawin Phaikeaw across programming, AI, robotics, and leadership.",
};

export default function SkillsPage() {
  return <SkillsContent />;
}
