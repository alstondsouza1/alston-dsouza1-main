"use client";

import { Linkedin, GitHub } from "react-feather";
import { profile } from "@/data/profile";
import { resumes } from "@/data/resumes";
import { Button } from "@/components/ui/Foundations";
import { useInView } from "@/lib/useInView";

export default function AboutSection() {
  const { ref, inView } = useInView();

  return (
    <section
      ref={ref}
      data-visible={inView}
      id="about"
      className="reveal ds-page px-6 py-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 md:flex-row">
        <div className="w-full flex-1 space-y-4">
          <InfoRow label="Name" value={profile.name} />
          <InfoRow label="Focus" value="Engineering & Operations" />
          <InfoRow label="Location" value={profile.location} />
          <InfoRow label="School" value="Green River College" />

          <div className="ds-secondary flex gap-6 pt-4">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="transition hover:text-blue-600" />
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <GitHub className="transition hover:text-purple-600" />
            </a>
          </div>
        </div>

        <div className="ds-secondary w-full flex-1 space-y-6">
          <div>
            <h2 className="section-title ds-primary mb-4 text-3xl font-bold">
              A little bit about me...
            </h2>

            <p className="mb-4 leading-relaxed">{profile.positioning}</p>
            <p className="mb-4 leading-relaxed">{profile.background}</p>
            <p className="leading-relaxed">
              My interests include {profile.interests.join(", ").toLowerCase()}.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {resumes.map((resume) => (
              <Button
                key={resume.id}
                href={resume.url}
                download
                variant="secondary"
              >
                {resume.title}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="ds-border flex justify-between gap-6 border-b pb-3">
      <span className="ds-primary font-bold">{label}:</span>
      <span className="ds-muted text-right">{value}</span>
    </div>
  );
}
