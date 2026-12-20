import type { Metadata } from "next";
import { Code2, Cpu, Wrench, Compass } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical and professional skills of Chawin Phaikeaw across programming, AI, robotics, and leadership.",
};

const SKILL_CATEGORIES = [
  {
    name: "Programming",
    Icon: Code2,
    description:
      "Languages and web foundations used across projects, coursework, and self-learning.",
    skills: ["Python", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
  },
  {
    name: "AI & Engineering",
    Icon: Cpu,
    description:
      "Areas explored through projects, competitions, and hands-on prototyping.",
    skills: [
      "Machine Learning",
      "Feature Engineering",
      "Data Analysis",
      "Business Analytics",
      "Computer Vision",
      "Arduino",
      "AI Prototyping",
      "Prompt Engineering",
    ],
  },
  {
    name: "Tools & Platforms",
    Icon: Wrench,
    description:
      "Modern stack and workflows used to build, ship, and maintain applications.",
    skills: [
      "Git & GitHub",
      "XGBoost & LightGBM",
      "Scikit-learn & Pandas",
      "Supabase",
      "Next.js",
      "Tailwind CSS",
      "Vercel",
    ],
  },
  {
    name: "Leadership & Collaboration",
    Icon: Compass,
    description:
      "Capabilities shaped through leading teams, speaking on stage, and organizing events.",
    skills: [
      "Leadership",
      "Public Speaking",
      "Teamwork",
      "Event Organization",
      "Project Management",
      "Problem Solving",
    ],
  },
];

const INTERESTS = [
  "Artificial Intelligence",
  "Robotics",
  "Entrepreneurship",
  "Investing",
  "Piano",
  "Guitar",
  "Badminton",
  "Basketball",
];

export default function SkillsPage() {
  return (
    <div className="section-padding">
      <div className="container-main">
        <Reveal>
          <p className="section-label mb-3">Capabilities</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1
            className="font-serif text-display leading-none mb-5"
            style={{ color: "var(--text-primary)" }}
          >
            Skills.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            className="text-body-lg mb-3 max-w-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            Technical and professional skills I&apos;ve developed through projects, coursework, competitions, leadership roles, and hands-on experience.
          </p>
        </Reveal>
        <p
          className="text-body-sm mb-14 italic"
          style={{ color: "var(--text-tertiary)" }}
        >
          Skills are best demonstrated through projects, not bar charts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {SKILL_CATEGORIES.map(({ name, Icon, description, skills }) => (
            <section
              key={name}
              className="rounded-2xl border p-7 flex flex-col"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div className="flex items-center gap-3.5 mb-3">
                <div
                  className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--border)",
                    color: "var(--accent)",
                  }}
                >
                  <Icon size={18} />
                </div>
                <h2
                  className="font-serif text-h3 leading-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  {name}
                </h2>
              </div>

              <p
                className="text-body-sm mb-6 leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section
          className="pt-14 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="section-label mb-3">Beyond Engineering</p>
          <h2
            className="font-serif text-h2 mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            Interests & Hobbies.
          </h2>
          <p
            className="text-body-sm mb-7 max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Outside of academics and technology, I enjoy music, sports, investing, and exploring new ideas. These interests help me stay curious, creative, and balanced.
          </p>

          <div className="flex flex-wrap gap-2.5">
            {INTERESTS.map((interest) => (
              <span key={interest} className="skill-chip">
                {interest}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
