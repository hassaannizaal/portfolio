import Image from "next/image";
import Link from "next/link";
import { stackList } from "@/data/projects";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const stack = stackList(project);

  return (
    <article className="py-12 sm:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Summary */}
        <div className="lg:col-span-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            {project.tag} · {project.period}
          </p>

          <h3 className="mt-2 font-display text-[48px] font-normal leading-[0.95] tracking-[-0.025em] text-ink sm:text-[58px]">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-5 max-w-lg font-sans text-[15.5px] font-light leading-[1.8] text-ink-secondary">
            {project.summary}
          </p>

          <p className="mt-6 border-t border-hairline pt-5 font-mono text-[10.5px] leading-relaxed tracking-[0.06em] text-ink-muted">
            {stack.join(" · ")}
          </p>

          <div className="mt-8">
            <Link
              href={`/projects/${project.slug}`}
              className="ink-button inline-flex min-h-11 items-center gap-2.5 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em]"
            >
              <span>Case Study</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Right Sketch */}
        <div className="lg:col-span-6">
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title} case study`}
            className="specimen-surface group relative block p-6 sm:p-8"
          >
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

            <div className="relative mx-auto aspect-square w-full max-w-[380px] select-none transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <Image
                src="/imgs/odin-sketch-light.png"
                alt={`${project.title} mechanical architecture sketch`}
                fill
                unoptimized
                sizes="(max-width: 1024px) 88vw, 380px"
                className="theme-light-only object-contain"
              />
              <Image
                src="/imgs/odin-sketch-dark.png"
                alt={`${project.title} mechanical architecture engraving`}
                fill
                unoptimized
                sizes="(max-width: 1024px) 88vw, 380px"
                className="theme-dark-only object-contain"
              />
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
