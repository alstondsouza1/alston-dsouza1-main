"use client";

import { Layout, GitHub, Lock } from "react-feather";
import { projects } from "@/data/projects";
import { useInView } from "@/lib/useInView";

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section
      id="projects"
      className="ds-surface px-4 py-12 sm:px-10 sm:py-16 md:px-20 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="section-title ds-primary mb-8 text-3xl font-bold">
          Projects
        </h2>

        <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.id}
              data-visible={inView}
              // Stagger via per-card delay instead of framer-motion variants.
              style={{ "--reveal-delay": `${index * 120}ms` }}
              className="reveal ds-card ds-primary flex h-full flex-col rounded-xl p-6 shadow transition hover:-translate-y-1"
            >
              <h3 className="mb-4 text-xl font-bold">{project.title}</h3>

              <p className="ds-secondary mb-5 flex-1 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="ds-tag ds-primary rounded-full px-3 py-1 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.note && (
                  <p className="ds-muted flex items-start gap-2 text-xs leading-relaxed">
                    <Lock
                      aria-hidden="true"
                      size={14}
                      className="mt-0.5 shrink-0"
                    />
                    {project.note}
                  </p>
                )}

                {project.project_site && (
                  <a
                    href={project.project_site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-border inline-flex items-center gap-2 rounded border px-3 py-2 text-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Layout aria-hidden="true" size={18} />
                    Live site
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-border inline-flex items-center gap-2 rounded border px-3 py-2 text-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <GitHub aria-hidden="true" size={18} />
                    Source code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
