"use client";

import { skillGroups } from "@/data/skills";
import { useInView } from "@/lib/useInView";

export default function SkillsSection() {
  const { ref, inView } = useInView();

  return (
    <section
      ref={ref}
      data-visible={inView}
      id="skills"
      className="reveal bg-gray-100 px-4 py-12 sm:px-10 sm:py-16 md:px-20 md:py-20 dark:bg-gray-900"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-3xl font-bold text-gray-800 dark:text-gray-100">
          Skills
        </h2>
        <p className="mb-8 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          Technologies I use to build full-stack web applications, backend
          systems, databases, and AI-powered tools.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow dark:border-gray-800 dark:bg-gray-950"
            >
              <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-gray-50">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
