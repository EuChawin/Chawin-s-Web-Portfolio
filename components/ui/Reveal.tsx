"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "none";
  immediate?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  className,
  direction = "up",
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || visible) return;
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) {
      setVisible(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setVisible(true);
            observer?.disconnect();
          }
        },
        { rootMargin: "250px 0px 250px 0px", threshold: 0.01 }
      );
      observer.observe(el);
    } else {
      setVisible(true);
    }

    // Safety fallback so cards never stay permanently hidden after rapid scroll/navigation
    const timer = window.setTimeout(() => setVisible(true), 450);

    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
    };
  }, [immediate, visible]);

  if (immediate) {
    return <div className={className}>{children}</div>;
  }

  const safeDelay = Math.min(delay, 0.18);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform:
          visible || direction === "none" ? "translateY(0)" : "translateY(10px)",
        transition: `opacity 380ms cubic-bezier(0.16, 1, 0.3, 1) ${safeDelay}s, transform 380ms cubic-bezier(0.16, 1, 0.3, 1) ${safeDelay}s`,
        willChange: visible ? "auto" : "opacity, transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerChildren({ children, className }: StaggerProps) {
  return <div className={cn(className)}>{children}</div>;
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className} direction="up">
      {children}
    </Reveal>
  );
}
