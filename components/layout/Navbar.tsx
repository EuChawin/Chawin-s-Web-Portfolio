"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { STUDIO_CONFIG } from "@/lib/studio/data";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

function isStudioPathname(pathname: string): boolean {
  return (
    pathname === "/studio" ||
    pathname.startsWith("/studio/") ||
    pathname === "/demos" ||
    pathname.startsWith("/services") ||
    pathname.startsWith("/start")
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const pathname = usePathname();
  const { lang } = useLanguage();
  const t = getTranslations(lang).nav;
  const isStudio = isStudioPathname(pathname);

  const portfolioPrimaryLinks = [
    { href: "/projects", label: t.projects },
    { href: "/about", label: t.about },
    { href: "/blog", label: t.blog },
    { href: "/resume", label: t.resume },
  ];

  const portfolioMoreLinks = [
    { href: "/activities", label: t.activities },
    { href: "/skills", label: t.skills },
    { href: "/achievements", label: t.achievements },
    { href: "/certifications", label: t.certifications },
    { href: "/recommendations", label: t.recommendations },
    { href: "/gallery", label: lang === "th" ? "แกลเลอรี" : "Gallery" },
    { href: "/contact", label: t.contact },
  ];

  const studioPrimaryLinks = [
    { href: "/demos", label: t.demos },
    { href: "/services", label: t.services },
    { href: "/studio#work", label: lang === "th" ? "ผลงาน" : "Work" },
    { href: "/about", label: lang === "th" ? "ผู้ก่อตั้ง" : "Founder" },
  ];

  const isMoreActive = portfolioMoreLinks.some((l) => l.href === pathname);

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

  const isLinkActive = (href: string) => {
    if (href.includes("#")) return false;
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkPad = lang === "th" ? "px-2.5 xl:px-3.5" : "px-3 xl:px-3.5";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-200",
          scrolled || menuOpen ? "glass" : "bg-transparent"
        )}
      >
        <nav
          aria-label={isStudio ? "Studio Chawin Navigation" : "Portfolio Navigation"}
          className="container-main flex items-center justify-between h-16 gap-3"
        >
          {/* Context-aware Brand Wordmark */}
          <Link
            href={isStudio ? "/studio" : "/"}
            className="font-serif text-[1.2rem] font-normal tracking-tight transition-opacity hover:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm whitespace-nowrap shrink-0"
            style={{ color: "var(--text-primary)" }}
          >
            {isStudio ? (
              <>
                Studio Chawin<span style={{ color: "var(--accent)" }}>.</span>
              </>
            ) : (
              <>
                Chawin<span style={{ color: "var(--accent)" }}>.</span>
              </>
            )}
          </Link>

          {/* Desktop Navigation — collapses at < 1024px (lg) to eliminate 768px tablet clipping */}
          <div className="hidden lg:flex items-center gap-0.5 min-w-0">
            {isStudio ? (
              <>
                {studioPrimaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isLinkActive(link.href) ? "page" : undefined}
                    className={cn(
                      "py-2 rounded-md text-body-sm font-medium transition-colors duration-150 whitespace-nowrap",
                      navLinkPad,
                      isLinkActive(link.href)
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/"
                  className={cn(
                    "py-2 rounded-md text-body-sm font-medium inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap text-[var(--text-tertiary)] hover:text-[var(--text-primary)]",
                    navLinkPad
                  )}
                >
                  <span>{lang === "th" ? "พอร์ตส่วนตัว" : "Portfolio"}</span>
                  <ArrowUpRight size={13} />
                </Link>
              </>
            ) : (
              <>
                {portfolioPrimaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isLinkActive(link.href) ? "page" : undefined}
                    className={cn(
                      "py-2 rounded-md text-body-sm font-medium transition-colors duration-150 whitespace-nowrap",
                      navLinkPad,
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
                    aria-haspopup="menu"
                    className={cn(
                      "py-2 rounded-md text-body-sm font-medium transition-colors duration-150 inline-flex items-center gap-1 whitespace-nowrap",
                      navLinkPad,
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
                  {moreOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setMoreOpen(false)}
                      />
                      <div
                        role="menu"
                        className="absolute right-0 top-full mt-2 w-56 z-20 rounded-xl border py-1.5"
                        style={{
                          background: "var(--bg-surface)",
                          borderColor: "var(--border)",
                          boxShadow: "var(--shadow-lg)",
                        }}
                      >
                        {portfolioMoreLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            role="menuitem"
                            aria-current={pathname === link.href ? "page" : undefined}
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
                      </div>
                    </>
                  )}
                </div>
              </>
            )}

            <div
              className="w-px h-5 mx-2 shrink-0"
              style={{ background: "var(--border)" }}
            />

            <LanguageToggle className="mr-1" />
            <ThemeToggle />

            {isStudio ? (
              <Link
                href="/start"
                className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-body-sm font-medium text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                style={{ backgroundColor: "var(--btn-primary-bg)" }}
              >
                <span>{lang === "th" ? "ขอใบเสนอราคา" : "Get a Quote"}</span>
                <ArrowRight size={13} />
              </Link>
            ) : (
              <Link
                href="/studio"
                className="ml-2 inline-flex items-center gap-1 px-3.5 py-2 rounded-full border text-body-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              >
                <span>Studio Chawin</span>
                <ArrowUpRight size={13} style={{ color: "var(--accent)" }} />
              </Link>
            )}
          </div>

          {/* Mobile & Tablet (< 1024px) Controls — always keeps primary CTA visible */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <Link
              href={isStudio ? "/start" : "/studio"}
              className="inline-flex items-center gap-1 px-3 min-h-[36px] rounded-full text-[12px] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              style={
                isStudio
                  ? { backgroundColor: "var(--btn-primary-bg)", color: "#FFFFFF" }
                  : {
                      border: "1px solid var(--border)",
                      color: "var(--text-primary)",
                      backgroundColor: "var(--bg-surface)",
                    }
              }
            >
              <span>
                {isStudio
                  ? lang === "th"
                    ? "ขอราคา"
                    : "Quote"
                  : "Studio"}
              </span>
            </Link>
            <LanguageToggle className="hidden sm:inline-flex" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex items-center justify-center w-10 h-10 rounded-md hover:bg-[var(--bg-surface-2)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {menuOpen ? (
                <X size={19} style={{ color: "var(--text-primary)" }} />
              ) : (
                <Menu size={19} style={{ color: "var(--text-primary)" }} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile / Tablet Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          className="fixed inset-0 z-40 pt-16 overflow-y-auto lg:hidden"
          style={{ background: "var(--bg)" }}
        >
          <div className="container-main flex flex-col justify-between min-h-[calc(100vh-4rem)] py-8">
            <div className="flex flex-col gap-8">
              <div className="flex items-center justify-between sm:hidden pb-4 border-b" style={{ borderColor: "var(--border)" }}>
                <span className="section-label">{lang === "th" ? "ภาษา" : "Language"}</span>
                <LanguageToggle />
              </div>

              {/* Home shortcut + Studio group */}
              <div>
                <p className="section-label mb-3">Studio Chawin</p>
                <div className="flex flex-col gap-1">
                  {[
                    { href: "/studio", label: t.studio },
                    { href: "/demos", label: t.demos },
                    { href: "/services", label: t.services },
                    { href: "/start", label: lang === "th" ? "ขอใบเสนอราคาฟรี" : "Get a Free Quote" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={isLinkActive(link.href) ? "page" : undefined}
                      className={cn(
                        "font-serif text-[1.75rem] leading-snug py-1 transition-colors hover:text-[var(--accent)]",
                        isLinkActive(link.href)
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-primary)]"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Personal Portfolio group */}
              <div>
                <p className="section-label mb-3">
                  {lang === "th" ? "พอร์ตโฟลิโอส่วนตัว" : "Personal Portfolio"}
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {[
                    { href: "/", label: lang === "th" ? "หน้าแรก" : "Home" },
                    { href: "/projects", label: t.projects },
                    { href: "/about", label: t.about },
                    { href: "/blog", label: t.blog },
                    { href: "/activities", label: t.activities },
                    { href: "/skills", label: t.skills },
                    { href: "/achievements", label: t.achievements },
                    { href: "/certifications", label: t.certifications },
                    { href: "/recommendations", label: t.recommendations },
                    { href: "/gallery", label: lang === "th" ? "แกลเลอรี" : "Gallery" },
                    { href: "/resume", label: t.resume },
                    { href: "/contact", label: t.contact },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={isLinkActive(link.href) ? "page" : undefined}
                      className={cn(
                        "text-body py-1 transition-colors hover:text-[var(--text-primary)]",
                        isLinkActive(link.href)
                          ? "text-[var(--accent)] font-medium"
                          : "text-[var(--text-secondary)]"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t flex flex-col gap-3" style={{ borderColor: "var(--border)" }}>
              <Link
                href="/start"
                className="btn-primary w-full justify-center py-3"
              >
                {lang === "th" ? "ขอใบเสนอราคาฟรี" : "Get a Free Quote"}
                <ArrowRight size={15} />
              </Link>
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="text-center text-caption py-1"
                style={{ color: "var(--text-tertiary)" }}
              >
                {STUDIO_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
