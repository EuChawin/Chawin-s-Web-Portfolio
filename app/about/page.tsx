import type { Metadata } from "next";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import {
  ArrowRight,
  Cpu,
  Brain,
  Rocket,
  BookOpen,
  Plane,
  Globe,
  FlaskConical,
  Target,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Chawin Phaikeaw — a Computer Engineering student passionate about AI, Robotics, and building meaningful technology.",
};

const values = [
  {
    title: "Build to learn.",
    description:
      "Projects are how I learn best. Whether it's an AI model, an Arduino prototype, or a new piece of software, building helps me turn ideas into understanding and theory into experience.",
  },
  {
    title: "Stay Curious.",
    description:
      "Some of my most valuable lessons have come from places I didn't expect, from school projects and competitions to international programs and conversations with people from different backgrounds. I believe curiosity is one of the most important skills anyone can develop.",
  },
  {
    title: "Grow with Others.",
    description:
      "Many of my best experiences have come from working with teams. I value collaboration, sharing ideas, and learning from people who see the world differently than I do.",
  },
  {
    title: "Keep Moving Forward.",
    description:
      "I don't have every answer about where my future will lead, and that's part of the excitement. What matters most to me is continuing to learn, take on new challenges, and make the most of every opportunity that comes my way.",
  },
];

const interests = [
  { Icon: Cpu, label: "Robotics" },
  { Icon: Brain, label: "Artificial Intelligence" },
  { Icon: Rocket, label: "Entrepreneurship" },
  { Icon: BookOpen, label: "Reading" },
  { Icon: Plane, label: "Travel" },
  { Icon: Globe, label: "Global Thinking" },
  { Icon: FlaskConical, label: "Research" },
  { Icon: Target, label: "Focus" },
];

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="container-main">
        {/* Page heading */}
        <Reveal>
          <p className="section-label mb-3">About</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1
            className="font-serif text-display mb-14 max-w-3xl leading-none"
            style={{ color: "var(--text-primary)" }}
          >
            Building through curiosity and continuous learning.
          </h1>
        </Reveal>

        {/* Statement */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-7 space-y-5">
            <p
              className="text-body-lg"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              I&apos;m Chawin Phaikeaw, a Computer Engineering student who enjoys exploring the intersection of technology, innovation, and entrepreneurship.
            </p>
            <p
              className="text-body-lg"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              My interest in technology started with a simple curiosity about how things work. Over time, that curiosity led me to programming, artificial intelligence, engineering projects, and opportunities to work with people from different backgrounds. Whether I&apos;m building a prototype, learning a new concept, or leading a team project, I see every experience as a chance to grow and understand the world a little better.
            </p>
            <p
              className="text-body-lg"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              Throughout my journey, I&apos;ve had the opportunity to participate in academic programs, competitions, leadership roles, and international experiences. Each one has helped shape not only my technical interests but also the way I approach problem-solving, collaboration, and lifelong learning.
            </p>
            <p
              className="text-body-lg"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              Today, I&apos;m particularly interested in artificial intelligence, robotics, software development, and the ways technology can be applied to solve real-world problems. At the same time, I&apos;m equally fascinated by innovation, business, and how great ideas are transformed into meaningful products and experiences.
            </p>
            <p
              className="text-body-lg"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              I don&apos;t claim to have everything figured out. I&apos;m still learning, exploring different paths, and discovering where my interests will take me. What drives me most is the excitement of building, learning, and continuously becoming better than I was yesterday.
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <Reveal delay={0.1}>
              <div
                className="rounded-2xl border p-6 md:p-7"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <p className="section-label mb-5">Quick facts</p>
                <div className="flex flex-col">
                  {[
                    { label: "Field", value: "Computer Engineering" },
                    { label: "Focus", value: "AI · Innovation" },
                    { label: "Based in", value: "Thailand" },
                    { label: "Experience", value: "Thailand + Finland" },
                    { label: "Language", value: "Thai · English" },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex items-start justify-between gap-4 py-3 border-b last:border-0"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span
                        className="text-caption uppercase tracking-wider shrink-0 pt-0.5"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        {label}
                      </span>
                      <span
                        className="text-body-sm font-medium text-right"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <Reveal>
            <p className="section-label mb-8">What I believe</p>
          </Reveal>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div
                  className="rounded-2xl border p-7 h-full"
                  style={{
                    background: "var(--bg-surface)",
                    borderColor: "var(--border)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <h2
                    className="font-serif text-h3 mb-3"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {v.title}
                  </h2>
                  <p
                    className="text-body"
                    style={{ color: "var(--text-secondary)", lineHeight: "1.7" }}
                  >
                    {v.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>

        {/* International — Finland highlight */}
        <div className="mb-20">
          <Reveal>
            <p className="section-label mb-6">International Experience</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div
              className="rounded-2xl border p-8 md:p-12"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div className="flex flex-wrap items-center gap-4 mb-6">
                {/* Inline SVG Finnish flag for cross-OS consistency (no literal "FI" on Windows) */}
                <span
                  className="inline-flex items-center justify-center w-12 h-9 rounded-md overflow-hidden border shrink-0"
                  style={{ borderColor: "var(--border)" }}
                  aria-label="Flag of Finland"
                >
                  <svg viewBox="0 0 18 11" className="w-full h-full" aria-hidden="true">
                    <rect width="18" height="11" fill="#FFFFFF" />
                    <rect x="5" width="3" height="11" fill="#003580" />
                    <rect y="4" width="18" height="3" fill="#003580" />
                  </svg>
                </span>
                <div>
                  <h2
                    className="font-serif text-h2 leading-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Finland · Aalto University
                  </h2>
                  <p
                    className="text-body-sm mt-1"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    via ODOS International Program
                  </p>
                </div>
              </div>
              <div className="space-y-4 max-w-prose">
                <p
                  className="text-body-lg"
                  style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
                >
                  Participating in the ODOS program and spending time at Aalto University gave me the opportunity to experience a different academic and cultural environment. Beyond the lectures and activities, what made the experience meaningful were the people, ideas, and perspectives I encountered along the way.
                </p>
                <p
                  className="text-body-lg"
                  style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
                >
                  The program encouraged me to step outside my comfort zone, collaborate with students from diverse backgrounds, and think more broadly about technology, innovation, and the future. While it was only one chapter of my journey, it remains an experience that continues to influence how I learn, communicate, and approach new challenges.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interests */}
        <div className="mb-16">
          <Reveal>
            <p className="section-label mb-6">Interests & Curiosities</p>
          </Reveal>
          <div className="flex flex-wrap gap-2.5">
            {interests.map(({ Icon, label }) => (
              <div key={label} className="skill-chip">
                <Icon size={14} style={{ color: "var(--accent)" }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="pt-12 border-t" style={{ borderColor: "var(--border)" }}>
          <p className="text-body-lg mb-6" style={{ color: "var(--text-secondary)" }}>
            Want to see what I&apos;ve built?
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="btn-primary">
              View Projects <ArrowRight size={14} />
            </Link>
            <Link href="/contact" className="btn-ghost">
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
