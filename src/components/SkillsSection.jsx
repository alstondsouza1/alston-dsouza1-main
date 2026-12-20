"use client";

import { skillGroups } from "@/data/skills";
import { Tag } from "@/components/ui/Foundations";
import { useInView } from "@/lib/useInView";

export default function SkillsSection() {
  const { ref, inView } = useInView();

  return (
    <section
      ref={ref}
      data-visible={inView}
      id="skills"
      className="reveal ds-surface px-4 py-12 sm:px-10 sm:py-16 md:px-20 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="section-title ds-primary mb-4 text-3xl font-bold">
          Skills
        </h2>
        <p className="ds-secondary mb-8 max-w-2xl text-sm leading-relaxed">
          Skills across software development, enterprise technology, project
          coordination, and operations.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="ds-border ds-card rounded-xl border p-6 shadow transition hover:-translate-y-1"
            >
              <h3 className="ds-primary mb-4 text-lg font-bold">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
