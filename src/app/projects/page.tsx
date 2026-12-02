import Link from "next/link";
import { CodexBackdrop } from "@/components/site/CodexBackdrop";
import { ProjectCard } from "@/components/site/ProjectCard";
import { SectionTitle } from "@/components/site/SectionTitle";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects · Hassaan Nizaal",
  description: "Software engineering projects by Hassaan Nizaal.",
};

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen text-ink">
      <CodexBackdrop />
      <SiteHeader />
      <main className="px-5 pb-24 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            <Link
              href="/"
              className="text-ink-secondary transition-colors hover:text-accent"
            >
              ← Home
            </Link>
          </div>

          <SectionTitle label="Projects" />

          <div className="divide-y divide-hairline border-y border-hairline">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
