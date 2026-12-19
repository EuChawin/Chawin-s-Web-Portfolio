import Link from "next/link";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

const footerGroups = [
  {
    heading: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
      { href: "/gallery", label: "Gallery" },
    ],
  },
  {
    heading: "Work",
    links: [
      { href: "/projects", label: "Projects" },
      { href: "/activities", label: "Activities" },
      { href: "/achievements", label: "Achievements" },
      { href: "/certifications", label: "Certifications" },
    ],
  },
  {
    heading: "Profile",
    links: [
      { href: "/skills", label: "Skills" },
      { href: "/recommendations", label: "Recommendations" },
      { href: "/resume", label: "Resume" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/chawin-phaikeaw-510482319/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/EuChawin", label: "GitHub" },
  { icon: Instagram, href: "https://www.instagram.com/eu.chxw_/", label: "Instagram" },
  { icon: Mail, href: "mailto:europhaikeaw@gmail.com", label: "Email" },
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
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 mb-12">
          {/* Identity */}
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
              Computer Engineering Student · Builder · Global Explorer
            </p>

            {/* Socials */}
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

          {/* Structured 3-column nav links */}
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

        {/* Divider */}
        <div className="divider mb-6" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-body-sm" style={{ color: "var(--text-tertiary)" }}>
            © {year} Chawin Phaikeaw · Built with intention.
          </p>
          <p className="text-body-sm" style={{ color: "var(--text-tertiary)" }}>
            Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
