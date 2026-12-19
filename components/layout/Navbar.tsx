"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const primaryLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
];

const moreLinks = [
  { href: "/activities", label: "Activities" },
  { href: "/certifications", label: "Certifications" },
  { href: "/achievements", label: "Achievements" },
  { href: "/skills", label: "Skills" },
  { href: "/gallery", label: "Gallery" },
  { href: "/resume", label: "Resume" },
  { href: "/recommendations", label: "Recommendations" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const pathname = usePathname();
  const isMoreActive = moreLinks.some((l) => l.href === pathname);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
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

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
          scrolled || menuOpen ? "glass" : "bg-transparent"
        )}
      >
        <nav className="container-main flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-lg font-normal tracking-tight transition-opacity hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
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
                  "px-4 py-2 rounded-md text-body-sm font-medium transition-colors duration-150",
                  pathname === link.href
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
                  "px-4 py-2 rounded-md text-body-sm font-medium transition-colors duration-150 inline-flex items-center gap-1",
                  isMoreActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <span>More</span>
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
                      className="absolute right-0 top-full mt-2 w-52 z-20 rounded-xl border py-1.5"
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
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden md:inline-flex btn-text text-body-sm"
            >
              Contact
            </Link>
            <ThemeToggle />
            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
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

      {/* Mobile full-screen menu (sits cleanly beneath the z-50 header) */}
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
              {/* Primary Navigation */}
              <div className="flex flex-col gap-1 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
                <p className="section-label mb-2">Explore</p>
                {primaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block py-2 font-serif text-h2 leading-snug transition-colors",
                      pathname === link.href
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Secondary Navigation */}
              <div className="py-6 border-b" style={{ borderColor: "var(--border)" }}>
                <p className="section-label mb-3">More</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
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

              {/* Primary CTA */}
              <div className="py-6">
                <Link href="/contact" className="btn-primary w-full justify-center">
                  Get in touch
                </Link>
              </div>

              {/* Social links */}
              <div className="mt-auto pt-6 border-t" style={{ borderColor: "var(--border)" }}>
                <p className="section-label mb-3">Connect</p>
                <div className="flex flex-wrap gap-6">
                  {[
                    { label: "LinkedIn", href: "https://www.linkedin.com/in/chawin-phaikeaw-510482319/" },
                    { label: "GitHub", href: "https://github.com/EuChawin" },
                    { label: "Instagram", href: "https://www.instagram.com/eu.chxw_/" },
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
