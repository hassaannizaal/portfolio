import Image from "next/image";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import type { Project } from "@/lib/types";
import { ArchDiagram } from "./ArchDiagram";
import { ProjectCard } from "./ProjectCard";
import { ProjectNav, type NavItem } from "./ProjectNav";

interface ProjectDetailProps {
  project: Project;
  others: Project[];
}

function SubHeading({
  index,
  title,
  id,
}: {
  index: string;
  title: string;
  id: string;
}) {
  return (
    <div
      id={id}
      className="flex scroll-mt-24 items-baseline gap-3.5 border-b border-hairline pb-3"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
        {index}
      </span>
      <h2 className="font-display text-[32px] font-normal leading-tight text-ink sm:text-[36px]">
        {title}
      </h2>
    </div>
  );
}

export function ProjectDetail({ project, others }: ProjectDetailProps) {
  const detail = project.detail;

  const navItems: NavItem[] = detail
    ? [
        { id: "overview", index: "01", label: "Overview" },
        { id: "decisions", index: "02", label: "Decisions" },
        { id: "diagrams", index: "03", label: "Architecture" },
        { id: "stack", index: "04", label: "Stack" },
        { id: "features", index: "05", label: "Breakdown" },
        { id: "outcome", index: "06", label: "Outcomes" },
      ]
    : [{ id: "overview", index: "01", label: "Overview" }];

  return (
    <div className="px-5 pb-24 pt-10 sm:px-8 sm:pt-14 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <div className="mb-10 flex items-center gap-3 border-b border-hairline pb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
          <Link
            href="/#proj"
            className="text-ink-secondary transition-colors hover:text-accent"
          >
            ← Home
          </Link>
          <span>/</span>
          <Link
            href="/projects"
            className="text-ink-secondary transition-colors hover:text-accent"
          >
            Projects
          </Link>
        </div>

        {/* Header */}
        <header className="mb-16 border-b border-hairline pb-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">
                {project.tag} · {project.period}
              </p>
              <h1 className="mt-3 font-display text-[56px] font-light leading-[0.94] tracking-[-0.025em] text-ink sm:text-[74px]">
                {project.title}
              </h1>
              <p className="mt-5 max-w-xl font-sans text-[16.5px] font-light leading-[1.75] text-ink-secondary">
                {project.summary}
              </p>

              <p className="mt-7 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                {project.role}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-[340px] select-none">
                <Image
                  src="/imgs/odin-sketch-light.png"
                  alt={`${project.title} mechanical architecture sketch`}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 80vw, 340px"
                  className="theme-light-only object-contain"
                />
                <Image
                  src="/imgs/odin-sketch-dark.png"
                  alt={`${project.title} mechanical architecture engraving`}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 80vw, 340px"
                  className="theme-dark-only object-contain"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <aside className="hidden lg:sticky lg:top-24 lg:col-span-3 lg:block">
            <ProjectNav items={navItems} />
          </aside>

          <div className="space-y-16 lg:col-span-9">
            {detail ? (
              <>
                <section className="space-y-8">
                  <SubHeading id="overview" index="01" title="Overview" />

                  <div className="grid gap-8 md:grid-cols-2">
                    <div>
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Summary
                      </p>
                      <p className="font-sans text-[14.5px] font-light leading-[1.78] text-ink-secondary">
                        {detail.overview}
                      </p>
                    </div>
                    <div>
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Problem
                      </p>
                      <p className="font-sans text-[14.5px] font-light leading-[1.78] text-ink-secondary">
                        {detail.problem}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-8 border-y border-hairline py-6 sm:grid-cols-2">
                    <div>
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                        Owned
                      </p>
                      <ul className="space-y-2">
                        {detail.owned.map((item) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-2.5 font-sans text-[14px] font-light text-ink-secondary"
                          >
                            <span
                              aria-hidden="true"
                              className="size-1 shrink-0 rounded-full bg-accent/70"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-t border-hairline pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Shared
                      </p>
                      <ul className="space-y-2">
                        {detail.shared.map((item) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-2.5 font-sans text-[14px] font-light text-ink-secondary"
                          >
                            <span
                              aria-hidden="true"
                              className="size-1 shrink-0 rounded-full bg-ink-muted/60"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="space-y-8">
                  <SubHeading id="decisions" index="02" title="Decisions" />

                  <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                    {detail.decisions.map((decision) => (
                      <div
                        key={decision.title}
                        className="border-t border-hairline pt-4"
                      >
                        <h3 className="font-display text-[24px] font-normal leading-snug text-ink">
                          {decision.title}
                        </h3>
                        <p className="mt-2 font-sans text-[14px] font-light leading-[1.72] text-ink-secondary">
                          {decision.why}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-8">
                  <SubHeading id="diagrams" index="03" title="Architecture" />

                  <div className="space-y-10">
                    {detail.diagrams.map((spec) => (
                      <ArchDiagram key={spec.id} spec={spec} />
                    ))}
                  </div>
                </section>

                <section className="space-y-8">
                  <SubHeading id="stack" index="04" title="Stack" />

                  <div className="grid gap-8 sm:grid-cols-3">
                    {detail.layers.map((layer) => (
                      <div
                        key={layer.title}
                        className="border-t border-hairline pt-4"
                      >
                        <h3 className="font-display text-[24px] font-normal text-ink">
                          {layer.title}
                        </h3>
                        <p className="mt-2 font-sans text-[13.5px] font-light leading-[1.7] text-ink-secondary">
                          {layer.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <dl className="grid gap-6 border-y border-hairline py-6 sm:grid-cols-2 lg:grid-cols-3">
                    {(
                      [
                        ["Languages", detail.stack.lang],
                        ["Frontend", detail.stack.frontend],
                        ["Backend", detail.stack.backend],
                        ["Data & Queues", detail.stack.data],
                        ["Infrastructure", detail.stack.infra],
                        ["Auth", detail.stack.auth],
                      ] as const
                    ).map(([label, items]) => (
                      <div key={label}>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-muted">
                          {label}
                        </dt>
                        <dd className="mt-1.5 font-mono text-[11px] leading-relaxed text-ink">
                          {items.join(" · ")}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section className="space-y-8">
                  <SubHeading id="features" index="05" title="Breakdown" />

                  <div className="divide-y divide-hairline border-b border-hairline">
                    {detail.featureGroups.map((group) => (
                      <div key={group.id} className="py-8 first:pt-2">
                        <div className="mb-5">
                          <h3 className="font-display text-[28px] font-normal text-ink">
                            {group.title}
                          </h3>
                          <p className="mt-1 font-sans text-[13.5px] font-light text-ink-muted">
                            {group.blurb}
                          </p>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                          {group.items.map((item) => (
                            <div key={item.name}>
                              <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
                                {item.name}
                              </h4>
                              <p className="mt-1.5 font-sans text-[14px] font-light leading-[1.7] text-ink-secondary">
                                {item.how}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Also Shipped
                    </p>
                    <ul className="grid gap-y-2 sm:grid-cols-2 sm:gap-x-8">
                      {detail.alsoShipped.map((item) => (
                        <li
                          key={item}
                          className="flex items-baseline gap-2.5 font-sans text-[14px] font-light text-ink-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="size-1 shrink-0 rounded-full bg-accent/70"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section className="space-y-8">
                  <SubHeading id="outcome" index="06" title="Outcomes" />

                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-slate">
                        Shipped
                      </p>
                      <ul className="space-y-2.5">
                        {detail.outcome.map((item) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-2.5 font-sans text-[14px] font-light leading-relaxed text-ink-secondary"
                          >
                            <span
                              aria-hidden="true"
                              className="size-1 shrink-0 rounded-full bg-accent-slate/80"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        Next
                      </p>
                      <ul className="space-y-2.5">
                        {detail.next.map((item) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-2.5 font-sans text-[14px] font-light leading-relaxed text-ink-secondary"
                          >
                            <span
                              aria-hidden="true"
                              className="size-1 shrink-0 rounded-full bg-accent/70"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-y border-hairline py-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Walkthrough
                    </p>
                    <p className="mt-2 max-w-2xl font-sans text-[14.5px] font-light leading-relaxed text-ink-secondary">
                      {detail.demo}
                    </p>
                    <a
                      href={`mailto:${portfolio.email}?subject=ODIN%20Walkthrough`}
                      className="editorial-link mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink hover:text-accent"
                    >
                      Request walkthrough →
                    </a>
                  </div>
                </section>
              </>
            ) : (
              <section id="overview">
                <p className="font-sans text-[15px] font-light leading-[1.75] text-ink-secondary">
                  {project.summary}
                </p>
              </section>
            )}

            {others.length > 0 && (
              <section className="border-t border-hairline pt-12">
                <h2 className="mb-6 font-display text-[32px] font-normal text-ink">
                  More Projects
                </h2>
                <div className="divide-y divide-hairline border-y border-hairline">
                  {others.map((other) => (
                    <ProjectCard key={other.slug} project={other} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
