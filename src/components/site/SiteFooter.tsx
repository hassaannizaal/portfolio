"use client";

import { useState } from "react";
import { contactLinks, portfolio } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";

export function SiteFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-hairline px-5 pb-12 pt-20 text-ink sm:px-8 sm:pt-28 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                04
              </p>
              <h2 className="mt-3 font-display text-[46px] font-light leading-[0.98] tracking-[-0.025em] text-ink sm:text-[56px]">
                Get in <span className="italic font-normal">touch.</span>
              </h2>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="ink-button inline-flex min-h-11 items-center gap-2.5 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em]"
                >
                  {copied ? "Copied ✓" : "Copy Email"}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-hairline border-y border-hairline">
                {contactLinks.map((link) => {
                  const external = link.href.startsWith("http");
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="group flex min-h-14 items-center justify-between gap-4 px-1 py-3.5 transition-colors hover:bg-paper-soft/45 hover:text-accent"
                      >
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted transition-colors group-hover:text-accent">
                          {link.label}
                        </span>
                        <span className="truncate font-mono text-[12px] text-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent">
                          {link.value} ↗
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-16 flex items-center justify-between gap-4 border-t border-hairline pt-6 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-muted">
          <span>
            © {new Date().getFullYear()} {portfolio.name}
          </span>
          <a
            href="#top"
            className="editorial-link text-ink-secondary hover:text-accent"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
