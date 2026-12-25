"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/studio/data";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const { lang } = useLanguage();
  const t = getTranslations(lang).footer;
  const isStudio =
    pathname === "/studio" ||
    pathname.startsWith("/studio/") ||
    pathname === "/demos" ||
    pathname.startsWith("/services") ||
    pathname.startsWith("/start");

  // Keep personal Instagram off Studio commercial footer for cleaner brand separation
  const socialLinks = isStudio
    ? [
        { icon: Linkedin, href: STUDIO_CONFIG.socials.linkedin, label: "LinkedIn" },
        { icon: Github, href: STUDIO_CONFIG.socials.github, label: "GitHub" },
        { icon: Mail, href: `mailto:${STUDIO_CONFIG.email}`, label: "Email" },
      ]
    : [
        { icon: Linkedin, href: STUDIO_CONFIG.socials.linkedin, label: "LinkedIn" },
        { icon: Github, href: STUDIO_CONFIG.socials.github, label: "GitHub" },
        { icon: Instagram, href: STUDIO_CONFIG.socials.instagram, label: "Instagram" },
        { icon: Mail, href: `mailto:${STUDIO_CONFIG.email}`, label: "Email" },
      ];

  const footerGroups = [
    {
      heading: t.groups.studio,
      links: [
        { href: "/studio", label: t.links.studio },
        { href: "/demos", label: t.links.demos },
        { href: "/services", label: t.links.services },
        { href: "/start", label: t.links.start },
        { href: "/contact", label: t.links.contact },
      ],
    },
    {
      heading: t.groups.portfolio,
      links: [
        { href: "/", label: t.links.home },
        { href: "/projects", label: t.links.projects },
        { href: "/blog", label: t.links.blog },
        { href: "/about", label: t.links.about },
        { href: "/gallery", label: lang === "th" ? "แกลเลอรี" : "Gallery" },
      ],
    },
    {
      heading: t.groups.background,
      links: [
        { href: "/activities", label: t.links.activities },
        { href: "/skills", label: t.links.skills },
        { href: "/achievements", label: t.links.achievements },
        { href: "/certifications", label: t.links.certifications },
        { href: "/recommendations", label: t.links.recommendations },
        { href: "/resume", label: t.links.resume },
      ],
    },
  ];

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
              href={isStudio ? "/studio" : "/"}
              className="font-serif text-2xl inline-block py-1"
              style={{ color: "var(--text-primary)" }}
            >
              {isStudio ? "Studio Chawin" : "Chawin"}
              <span style={{ color: "var(--accent)" }}>.</span>
            </Link>
            <p
              className="mt-2.5 text-body-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.subtitle}
            </p>

            <div className="flex items-center gap-2.5 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className="flex items-center justify-center w-10 h-10 rounded-md border transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-14">
            {footerGroups.map((group) => (
              <nav key={group.heading} aria-label={group.heading}>
                <p className="section-label mb-3.5">{group.heading}</p>
                <ul className="flex flex-col gap-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-1.5 text-body-sm transition-colors duration-150 hover:text-[var(--text-primary)]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="divider mb-6" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-caption" style={{ color: "var(--text-tertiary)" }}>
          <p>{t.copyright.replace("{year}", String(year))}</p>
          <p>{t.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
