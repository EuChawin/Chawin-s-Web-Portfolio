"use client";

import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";

export function FinlandSection() {
  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{
        background: "var(--bg-surface)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Subtle gradient orb (light mode only to prevent dark-mode banding) */}
      <div
        className="dark:hidden absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />

      <div className="container-main relative">
        <Reveal>
          <p className="section-label mb-4">Featured Journey</p>
        </Reveal>

        <Reveal delay={0.06}>
          <h2
            className="font-serif text-h1 mb-6 max-w-2xl"
            style={{ color: "var(--text-primary)" }}
          >
            Some moments change your perspective forever.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-4 max-w-prose mb-12">
            <p
              className="text-body-lg"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              Through the ODOS program, I had the opportunity to spend time in Finland and experience a different approach to learning, innovation, and collaboration at Aalto University. Beyond the places I visited, what stayed with me most were the conversations, ideas, and perspectives I encountered along the way.
            </p>
            <p
              className="text-body-lg"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              The experience challenged me to think bigger, step outside familiar environments, and see how technology, design, and people can come together to create meaningful impact. It remains an important chapter in my journey and continues to influence how I approach learning and building today.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div
            className="relative w-full h-[340px] md:h-[460px] rounded-2xl overflow-hidden shadow-md"
            style={{ border: "1px solid var(--border)" }}
          >
            <Image
              src="/images/finland/aalto-finland.jpg"
              alt="ODOS Program at Aalto University, Finland"
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />

            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.22) 45%, transparent 100%)",
              }}
            />

            <div className="absolute bottom-7 left-7 md:bottom-10 md:left-10 z-10">
              <h3 className="font-serif text-3xl md:text-4xl text-white">
                Finland · Aalto University
              </h3>
              <p className="mt-1.5 text-sm md:text-base text-white/85">
                ODOS International Program · Finland
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
