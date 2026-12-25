"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

function useSafeVisible(ref: RefObject<HTMLElement | null>) {
  const isInView = useInView(ref, {
    once: true,
    amount: "some",
    margin: "200px 0px 200px 0px",
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isInView) setVisible(true);
  }, [isInView]);

  useEffect(() => {
    if (visible) return;
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const checkRect = (buffer: number) => {
      const el = ref.current;
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight + buffer;
    };

    if (checkRect(220)) {
      setVisible(true);
      return;
    }

    const onScroll = () => {
      if (checkRect(220)) {
        setVisible(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = window.setTimeout(() => {
      if (checkRect(350)) {
        setVisible(true);
      }
    }, 650);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [ref, visible]);

  return visible;
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "none";
}

export function Reveal({
  children,
  delay = 0,
  className,
  direction = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useSafeVisible(ref);

  const safeDelay = Math.min(delay, 0.2);

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: direction === "up" ? 12 : 0,
      }}
      animate={
        visible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: direction === "up" ? 12 : 0 }
      }
      transition={{
        duration: 0.4,
        delay: safeDelay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerChildren({
  children,
  className,
  staggerDelay = 0.05,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useSafeVisible(ref);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
