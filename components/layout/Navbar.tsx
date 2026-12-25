"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { STUDIO_CONFIG } from "@/lib/studio/data";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const pathname = usePathname();
  const { lang } = useLanguage();
  const t = getTranslations(lang).nav;

  const primaryLinks = [
    { href: "/studio", label: t.studio },
    { href: "/demos", label: t.demos },
    { href: "/services", label: t.services },
    { href: "/projects", label: t.projects },
    { href: "/blog", label: t.blog },
  ];

  const moreLinks = [
    { href: "/about", label: t.about },
    { href: "/activities", label: t.activities },
    { href: "/skills", label: t.skills },
    { href: "/achievements", label: t.achievements },
    { href: "/certifications", label: t.certifications },
    { href: "/recommendations", label: t.recommendations },
    { href: "/resume", label: t.resume },
    { href: "/contact", label: t.contact },
  ];

  const isMoreActive = moreLinks.some((l) => l.href === pathname);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 4);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
          scrolled || menuOpen ? "glass" : "bg-transparent"
        )}
      >
        <nav className="container-main flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link
            href="/"
            className="font-serif text-[1.2rem] font-normal tracking-tight transition-opacity hover:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm whitespace-nowrap shrink-0"
            style={{ color: "var(--text-primary)" }}
          >
            Chawin<span style={{ color: "var(--accent)" }}>.</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 rounded-md text-body-sm font-medium transition-colors duration-150 whitespace-nowrap",
                  isLinkActive(link.href)
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* More dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen(!moreOpen)}
                aria-expanded={moreOpen}
                className={cn(
                  "px-3.5 py-2 rounded-md text-body-sm font-medium transition-colors duration-150 inline-flex items-center gap-1 whitespace-nowrap",
                  isMoreActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <span>{t.more}</span>
                <ChevronDown
                  size={14}
                  className={cn(
                    "transition-transform duration-200 opacity-70",
                    moreOpen && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setMoreOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.14, ease: "easeOut" }}
                      className="absolute right-0 top-full mt-2 w-56 z-20 rounded-xl border py-1.5"
                      style={{
                        background: "var(--bg-surface)",
                        borderColor: "var(--border)",
                        boxShadow: "var(--shadow-lg)",
                      }}
                    >
                      {moreLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={cn(
                            "block px-4 py-2 text-body-sm transition-colors duration-150 hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]",
                            pathname === link.href
                              ? "text-[var(--accent)] font-medium"
                              : "text-[var(--text-secondary)]"
                          )}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/start"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-medium text-white transition-all duration-150 hover:brightness-95 whitespace-nowrap"
              style={{ backgroundColor: "var(--btn-primary-bg)" }}
            >
              {t.startProject}
              <ArrowRight size={13} />
            </Link>
            <LanguageToggle />
            <ThemeToggle />
            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              className="flex md:hidden items-center justify-center w-9 h-9 rounded-md transition-colors duration-150 hover:bg-[var(--bg-surface-2)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              {menuOpen ? (
                <X size={18} style={{ color: "var(--text-primary)" }} />
              ) : (
                <Menu size={18} style={{ color: "var(--text-primary)" }} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 pt-16 flex flex-col overflow-y-auto md:hidden"
            style={{ background: "var(--bg)" }}
          >
            <div className="container-main w-full flex-1 flex flex-col py-8">
              <div
                className="flex flex-col gap-1 pb-6 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <p className="section-label mb-2">{t.explore}</p>
                {primaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block py-2 font-serif text-h2 leading-snug transition-colors",
                      isLinkActive(link.href)
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div
                className="py-6 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <p className="section-label mb-3">{t.more}</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "py-1 text-body font-medium transition-colors",
                        pathname === link.href
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="py-6 flex flex-col gap-3">
                <Link
                  href="/start"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  {t.startProject} <ArrowRight size={15} />
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn-ghost w-full justify-center"
                >
                  {t.generalContact}
                </Link>
              </div>

              <div
                className="mt-auto pt-6 border-t"
                style={{ borderColor: "var(--border)" }}
              >
                <p className="section-label mb-3">{t.connect}</p>
                <div className="flex flex-wrap gap-6">
                  {[
                    { label: "LinkedIn", href: STUDIO_CONFIG.socials.linkedin },
                    { label: "GitHub", href: STUDIO_CONFIG.socials.github },
                    { label: "Instagram", href: STUDIO_CONFIG.socials.instagram },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-body-sm font-medium transition-colors hover:text-[var(--text-primary)]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
