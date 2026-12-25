import Link from "next/link";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/studio/data";

const footerGroups = [
  {
    heading: "Studio Chawin",
    links: [
      { href: "/studio", label: "Studio" },
      { href: "/services", label: "Services" },
      { href: "/start", label: "Start a Project" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Portfolio",
    links: [
      { href: "/", label: "Home" },
      { href: "/projects", label: "Projects" },
      { href: "/blog", label: "Blog" },
      { href: "/about", label: "About" },
    ],
  },
  {
    heading: "Background",
    links: [
      { href: "/activities", label: "Activities" },
      { href: "/skills", label: "Skills" },
      { href: "/certifications", label: "Certifications" },
      { href: "/resume", label: "Resume" },
    ],
  },
];

const socialLinks = [
  { icon: Linkedin, href: STUDIO_CONFIG.socials.linkedin, label: "LinkedIn" },
  { icon: Github, href: STUDIO_CONFIG.socials.github, label: "GitHub" },
  { icon: Instagram, href: STUDIO_CONFIG.socials.instagram, label: "Instagram" },
  { icon: Mail, href: `mailto:${STUDIO_CONFIG.email}`, label: "Email" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t mt-auto"
      style={{
        borderColor: "var(--border)",
        background: "var(--bg-surface)",
      }}
    >
      <div className="container-main py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 mb-12">
          <div className="max-w-xs">
            <Link
              href="/"
              className="font-serif text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
              Chawin<span style={{ color: "var(--accent)" }}>.</span>
            </Link>
            <p
              className="mt-2.5 text-body-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Computer Engineering student at KMITL · Founder of {STUDIO_CONFIG.name} · Bangkok &amp; Worldwide.
            </p>

            <div className="flex items-center gap-2.5 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className="flex items-center justify-center w-9 h-9 rounded-md border transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-14">
            {footerGroups.map((group) => (
              <div key={group.heading}>
                <p className="section-label mb-3.5">{group.heading}</p>
                <ul className="flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-body-sm transition-colors duration-150 hover:text-[var(--text-primary)]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="divider mb-6" />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-body-sm" style={{ color: "var(--text-tertiary)" }}>
            © {year} {STUDIO_CONFIG.founderName} · {STUDIO_CONFIG.name}.
          </p>
          <p className="text-body-sm" style={{ color: "var(--text-tertiary)" }}>
            Direct engineering · No agency bloat
          </p>
        </div>
      </div>
    </footer>
  );
}
