"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { SectionTitle } from "./SectionTitle";

const experience = [
  {
    role: "Software Developer",
    company: "wAI Industries",
    detail: "ISSM Labelling Solution",
    period: "Aug 2025 — Present",
    current: true,
    points: [
      "Built full-stack MERN applications with responsive UI and fast backend workflows.",
      "Scaled Node.js microservices and optimized MongoDB schemas and aggregation queries.",
      "Automated builds and deployments with Azure CI/CD pipelines.",
      "Shipped AI features end-to-end across existing MERN services.",
    ],
    skills: ["MERN", "Node.js", "MongoDB", "Azure CI/CD", "Microservices"],
  },
  {
    role: "Full Stack Intern",
    company: "UNLOOP",
    detail: null,
    period: "2024 — 2025",
    current: false,
    points: [
      "Built cross-platform iOS and Android apps with React Native and Flutter.",
      "Shipped full-stack MERN features connecting Node.js APIs with web and mobile clients.",
      "Cut latency on data-heavy views by optimizing API calls and state management.",
    ],
    skills: ["MERN", "React Native", "Flutter"],
  },
];

const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Operating Systems",
  "Computer Networks",
  "Database Design",
  "Software Engineering",
  "Information Security",
  "Parallel & Distributed Computing",
  "Artificial Intelligence",
  "Data Science",
];

export function BackgroundSection() {
  const [tab, setTab] = useState<"experience" | "education">("experience");

  return (
    <section
      id="bg"
      className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionTitle index="03" label="Background" />
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left Rail: Tab Switcher + Caliper Sketch */}
            <div className="lg:col-span-4">
              <div className="flex gap-2 border-b border-hairline pb-5">
                <button
                  type="button"
                  onClick={() => setTab("experience")}
                  className={`flex-1 border px-3.5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors ${
                    tab === "experience"
                      ? "border-ink bg-ink text-paper"
                      : "border-hairline bg-paper-elevated text-ink-secondary hover:border-hairline-strong hover:text-ink"
                  }`}
                >
                  Experience
                </button>
                <button
                  type="button"
                  onClick={() => setTab("education")}
                  className={`flex-1 border px-3.5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors ${
                    tab === "education"
                      ? "border-ink bg-ink text-paper"
                      : "border-hairline bg-paper-elevated text-ink-secondary hover:border-hairline-strong hover:text-ink"
                  }`}
                >
                  Education
                </button>
              </div>

              <div className="relative mx-auto mt-8 hidden aspect-square w-full max-w-[260px] select-none lg:block">
                <Image
                  src="/imgs/caliper-sketch-light.png"
                  alt="Renaissance ink sketch of calipers over a compass rose"
                  fill
                  unoptimized
                  sizes="260px"
                  className="theme-light-only object-contain opacity-90"
                />
                <Image
                  src="/imgs/caliper-sketch-dark.png"
                  alt="Ivory and brass engraving of calipers over a compass rose"
                  fill
                  unoptimized
                  sizes="260px"
                  className="theme-dark-only object-contain opacity-85"
                />
              </div>
            </div>

            {/* Right Column: Experience / Education */}
            <div className="lg:col-span-8">
              {tab === "experience" ? (
                <div className="relative border-y border-hairline">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-8 left-[5px] top-8 hidden w-px bg-hairline sm:block"
                  />

                  <ul className="divide-y divide-hairline">
                    {experience.map((job) => (
                      <li
                        key={job.company}
                        className="relative py-8 sm:pl-9"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-10 hidden size-[11px] rounded-full border sm:block ${
                            job.current
                              ? "beacon-pulse border-accent bg-accent"
                              : "border-hairline-strong bg-paper"
                          }`}
                        />

                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-[32px] font-normal leading-tight text-ink">
                            {job.role}
                          </h3>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                            {job.period}
                          </span>
                        </div>

                        <p className="mt-1 font-sans text-[14px] text-ink-secondary">
                          {job.company}
                          {job.detail && (
                            <span className="text-ink-muted">
                              {" "}
                              — {job.detail}
                            </span>
                          )}
                        </p>

                        <ul className="mt-5 space-y-2">
                          {job.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-baseline gap-3 font-sans text-[14.5px] font-light leading-[1.7] text-ink-secondary"
                            >
                              <span
                                aria-hidden="true"
                                className="size-1 shrink-0 rounded-full bg-accent/70"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                          {job.skills.join(" · ")}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="specimen-surface p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        Oct 2021 — Jul 2025
                      </p>
                      <h3 className="mt-1 font-display text-[34px] font-normal leading-tight text-ink">
                        BS Computer Science
                      </h3>
                      <p className="mt-1 font-sans text-[14.5px] text-ink-secondary">
                        Air University
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
                      CGPA 3.41 / 4.0
                    </span>
                  </div>

                  <div className="mt-6">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Coursework
                    </p>
                    <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                      {coursework.map((course) => (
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
                  </div>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
