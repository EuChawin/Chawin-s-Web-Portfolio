import type { Metadata } from "next";
import { AboutContent } from "./_components/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Chawin Phaikeaw — a Computer Engineering student passionate about AI, Robotics, and building meaningful technology.",
};

export default function AboutPage() {
  return <AboutContent />;
}
