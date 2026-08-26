"use client";

import Link from "next/link";
import { Layout, GitHub, Lock } from "react-feather";
import { projects } from "@/data/projects";
import { useInView } from "@/lib/useInView";

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section
      id="projects"
      className="bg-gray-100 px-4 py-12 sm:px-10 sm:py-16 md:px-20 md:py-20 dark:bg-gray-900"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold text-gray-800 dark:text-gray-100">
          Projects
        </h2>

        <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              data-visible={inView}
              // Stagger via per-card delay instead of framer-motion variants.
              style={{ "--reveal-delay": `${index * 120}ms` }}
              className="reveal flex h-full flex-col rounded-xl bg-gray-800 p-6 text-white shadow transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="mb-4 text-xl font-bold">
                <Link
                  href={`/projects/${project.slug}`}
                  className="rounded underline decoration-gray-600 underline-offset-4 transition hover:decoration-white"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-300">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-700 px-3 py-1 text-xs text-gray-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.note && (
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-gray-400">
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
                    className="inline-flex items-center gap-2 rounded border border-gray-600 px-3 py-2 text-sm transition hover:border-blue-300 hover:text-blue-300"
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
                    className="inline-flex items-center gap-2 rounded border border-gray-600 px-3 py-2 text-sm transition hover:border-purple-400 hover:text-purple-400"
                  >
                    <GitHub aria-hidden="true" size={18} />
                    Source code
                  </a>
                )}

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded border border-gray-600 px-3 py-2 text-sm transition hover:border-white hover:text-white"
                >
                  Details
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
