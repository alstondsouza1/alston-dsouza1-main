import Link from "next/link";
import PageFrame from "@/components/PageFrame";
import { education } from "@/data/education";
import { skillGroups } from "@/data/skills";
import { recognition, communityInvolvement } from "@/data/community";
import { profile } from "@/data/profile";
import Image from "next/image";

export const metadata = {
  title: "About | Alston Dsouza",
  description:
    "Learn about Alston Dsouza's journey from Dubai to Seattle, education, leadership, and professional interests.",
  alternates: { canonical: "/about" },
};
export default function AboutPage() {
  return (
    <PageFrame
      title="About Me"
      intro="I was born and raised in Dubai and later moved to Washington State."
    >
      <section className="about-copy about-chapters">
        <article>
          <p className="eyebrow">01 / Dubai · Communication</p>
          <h2>Stories, people, and place.</h2>
          <p>
            I was born and raised in Dubai, where I studied Mass Communication
            and Journalism at MODUL University Dubai from September 2018 to July
            2020. My early professional experience included customer service,
            workforce operations, protocol and guest services, and project
            coordination with Expo 2020 Dubai and Expo City Dubai.
          </p>
        </article>
        <article>
          <p className="eyebrow">02 / Washington · Software</p>
          <h2>A new field of study.</h2>
          <p>
            After moving to Washington, I completed a Bachelor of Applied
            Science in Software Development at Green River College in June 2026.
            My work there has included IT support, full-stack development, and
            campus program coordination. I have also built backend services at
            Spotify and an enterprise AI retrieval application at PACCAR Parts.
          </p>
        </article>
        <article>
          <p className="eyebrow">03 / Campus · Community</p>
          <h2>Making room for people.</h2>
          <p>
            Communication runs through these roles: understanding stakeholder
            needs, coordinating people and resources, and supporting software
            and programs used by others. I was Green River College&apos;s 2026
            Commencement Speaker and received its Student Civic Leadership Award
            in 2024. Outside of work, I enjoy{" "}
            {profile.interests.slice(1, 5).join(", ").toLowerCase()} and
            exploring emerging technologies.
          </p>
        </article>
      </section>
      <figure className="about-commencement-photo">
        <Image
          src="/images/graduation-celebration-optimized.webp"
          alt="Alston Dsouza waving to the audience during Green River College commencement"
          width={1600}
          height={1067}
          sizes="(max-width: 700px) 100vw, 720px"
          quality={75}
        />
        <figcaption>Green River College commencement, 2026</figcaption>
      </figure>
      <section className="page-subsection">
        <h2>Education</h2>
        <div className="plain-list">
          {education.map((item) => (
            <article key={item.id}>
              <div>
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
              </div>
              <span>{item.date}</span>
            </article>
          ))}
        </div>
      </section>
      <section className="page-subsection" id="recognition">
        <h2>Leadership &amp; Recognition</h2>
        <div className="plain-list">
          {recognition.map((item) => (
            <article key={item.id}>
              <div>
                <h3>
                  {item.title.replace(
                    "Commencement Graduation Speaker",
                    "Commencement Speaker"
                  )}
                </h3>
                <p>{item.organization}</p>
              </div>
              <span>{item.year}</span>
            </article>
          ))}
        </div>
        <ul className="community-list">
          {communityInvolvement.map((item) => (
            <li key={item.id}>
              {item.role} · {item.organization}
              {item.year ? ` · ${item.year}` : ""}
              {item.relationship === "volunteer" ? " (volunteer)" : ""}
            </li>
          ))}
        </ul>
      </section>
      <section className="page-subsection">
        <h2>Skills</h2>
        <div className="skills-list">
          {skillGroups.map((group) => (
            <article key={group.id}>
              <h3>{group.title}</h3>
              <p>{group.skills.join(" · ")}</p>
            </article>
          ))}
        </div>
      </section>
      <p className="page-backlink">
        <Link href="/experience">View my professional experience →</Link>
      </p>
    </PageFrame>
  );
}
