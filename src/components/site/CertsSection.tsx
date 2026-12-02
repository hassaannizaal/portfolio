"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { SectionTitle } from "./SectionTitle";

const courses = [
  "Technical Support Fundamentals",
  "The Bits and Bytes of Computer Networking",
  "Operating Systems and You: Becoming a Power User",
  "System Administration and IT Infrastructure Services",
  "IT Security: Defense against the digital dark arts",
];

export function CertsSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="certs"
      className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionTitle index="02" label="Certifications" />
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="specimen-surface relative p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1.5 -top-1.5 font-mono text-[11px] leading-none text-ink-muted"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1.5 -top-1.5 font-mono text-[11px] leading-none text-ink-muted"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 -left-1.5 font-mono text-[11px] leading-none text-ink-muted"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 -right-1.5 font-mono text-[11px] leading-none text-ink-muted"
            >
              +
            </span>

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-5">
                <div className="shrink-0 border border-hairline bg-paper p-2">
                  <Image
                    src="https://images.credly.com/size/340x340/images/ae2f5bae-b110-4ea1-8e26-77cf5f76c81e/GCC_badge_IT_Support_1000x1000.png"
                    alt="Google IT Support badge"
                    width={52}
                    height={52}
                    className="size-[52px] shrink-0"
                  />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    Google · Coursera · March 2024
                  </p>
                  <h3 className="mt-1 font-display text-[32px] font-normal leading-tight text-ink sm:text-[36px]">
                    Google IT Support
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="https://www.coursera.org/account/accomplishments/specialization/WUWRV3476BR4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-[10.5px] uppercase tracking-[0.15em] text-ink hover:text-accent"
                >
                  Coursera ↗
                </a>
                <a
                  href="https://www.credly.com/earner/earned/share/90b8f3e2-db4e-45f7-90ad-f9d624beaaab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-[10.5px] uppercase tracking-[0.15em] text-ink hover:text-accent"
                >
                  Credly ↗
                </a>
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-ink-muted transition-colors hover:text-ink"
                >
                  {expanded ? "Hide courses ↑" : "5 courses ↓"}
                </button>
              </div>
            </div>

            {expanded && (
              <ul className="mt-6 grid gap-x-8 gap-y-2 border-t border-hairline pt-6 sm:grid-cols-2">
                {courses.map((course) => (
                  <li
                    key={course}
                    className="flex items-baseline gap-2.5 font-sans text-[13.5px] font-light text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1 shrink-0 rounded-full bg-accent/70"
                    />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
