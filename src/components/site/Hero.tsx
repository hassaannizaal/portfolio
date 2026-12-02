"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { AboutModal } from "./AboutModal";
import { CodexHeroDiagram } from "./CodexHeroDiagram";
import { ContactModal } from "./ContactModal";

export function Hero() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const [firstName, ...restName] = portfolio.headline.split(" ");
  const lastName = restName.join(" ");

  return (
    <>
      <section
        id="top"
        className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:px-12"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Identity */}
            <div className="fade-up lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 border border-hairline bg-paper-elevated px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary backdrop-blur-xs">
                <span className="beacon-pulse size-1.5 rounded-full bg-accent" />
                <span>{portfolio.title}</span>
              </div>

              <h1 className="mt-6 font-display text-[60px] font-light leading-[0.9] tracking-[-0.03em] text-ink sm:text-[78px] lg:text-[92px]">
                {firstName}
                <br />
                <span className="italic font-normal text-ink/90">
                  {lastName}
                </span>
              </h1>

              <div className="scale-rule mt-7 w-24" aria-hidden="true" />

              <p className="mt-6 max-w-md font-sans text-[15.5px] font-light leading-[1.8] text-ink-secondary sm:text-[16.5px]">
                {portfolio.bio}.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <button
                  type="button"
                  onClick={() => setAboutOpen(true)}
                  className="ink-button inline-flex min-h-11 items-center gap-2.5 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em]"
                >
                  <span>About</span>
                  <span aria-hidden="true">↗</span>
                </button>

                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="editorial-link font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
                >
                  Contact <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>

            {/* Right Column: Renaissance Armillary Sketch */}
            <div className="fade-up-delay lg:col-span-6">
              <CodexHeroDiagram />
            </div>
          </div>
        </div>
      </section>

      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
