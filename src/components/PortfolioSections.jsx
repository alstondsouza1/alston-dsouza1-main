import Image from "next/image";
import Link from "next/link";
import { impactMetrics } from "@/data/impact";
import { experiences } from "@/data/experience";
import { projects, caseStudyDetails } from "@/data/projects";
import { education } from "@/data/education";
import { skillGroups } from "@/data/skills";
import { recognition, communityInvolvement } from "@/data/community";
import { resumes } from "@/data/resumes";

function Heading({ number, label, title, description }) {
  return (
    <div className="editorial-heading">
      <div>
        <p className="ds-eyebrow">
          {number} / {label}
        </p>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

export function Credibility() {
  return (
    <section className="credibility" aria-label="Selected organizations">
      <div className="ds-container credibility-inner">
        <p className="ds-eyebrow">
          Experience across
          <br />
          technology & people
        </p>
        <ul>
          <li>Spotify</li>
          <li>PACCAR Parts</li>
          <li>Expo 2020 Dubai</li>
          <li>Green River College</li>
        </ul>
      </div>
    </section>
  );
}

export function Impact() {
  const ids = [
    "paccar-users",
    "grc-programs",
    "expo-interviews",
    "expo-delegations",
  ];
  const contexts = {
    "paccar-users":
      "Users served by systems supported by enterprise data sources",
    "grc-programs": "Campus programs and events planned annually",
    "expo-interviews":
      "Candidate interviews conducted for workforce initiatives",
    "expo-delegations":
      "International delegations supported alongside VIPs and officials",
  };
  const orgs = {
    "paccar-users": "PACCAR Parts",
    "grc-programs": "Green River College",
    "expo-interviews": "Expo 2020 Dubai · HR",
    "expo-delegations": "Expo 2020 Dubai · Protocol",
  };
  return (
    <section
      className="ds-container editorial-section"
      aria-labelledby="impact-title"
    >
      <div className="impact-intro">
        <p className="ds-eyebrow">A few numbers, in context</p>
        <h2 id="impact-title">
          Work that moves
          <br />
          <em>things forward.</em>
        </h2>
      </div>
      <div className="impact-grid">
        {ids.map((id) => {
          const metric = impactMetrics.find((item) => item.id === id);
          return (
            <article key={id}>
              <p className="impact-number">{metric.value}</p>
              <p className="impact-context">{contexts[id]}</p>
              <p className="ds-eyebrow impact-org">{orgs[id]}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Pathways() {
  return (
    <section id="pathways" className="pathways-section">
      <div className="ds-container editorial-section">
        <Heading
          number="01"
          label="What I do"
          title="Different disciplines. Shared purpose."
          description="I bring a technical mindset and a people-first approach to the work in front of me."
        />
        <div className="pathway-grid">
          <article className="pathway pathway-engineering">
            <div className="pathway-top">
              <span className="ds-eyebrow">01 / The builder</span>
              <span aria-hidden="true">↗</span>
            </div>
            <h3>
              Engineering
              <br />
              &amp; AI
            </h3>
            <p>
              Building useful software, from backend services and full-stack
              products to applied AI in enterprise environments.
            </p>
            <ul>
              <li>Backend engineering</li>
              <li>Full-stack development</li>
              <li>Applied AI</li>
              <li>Enterprise technology</li>
            </ul>
            <div className="pathway-links">
              <a href="#projects">See projects ↗</a>
              <a href="#experience">See experience ↗</a>
              <a href="#skills">See skills ↗</a>
              <a href={resumes[0].url}>Engineering resume ↗</a>
            </div>
          </article>
          <article className="pathway pathway-operations">
            <div className="pathway-top">
              <span className="ds-eyebrow">02 / The connector</span>
              <span aria-hidden="true">↗</span>
            </div>
            <h3>
              Operations
              <br />
              &amp; Leadership
            </h3>
            <p>
              Bringing people, details, and moving parts together across
              programs, events, and international environments.
            </p>
            <ul>
              <li>Program coordination</li>
              <li>Event operations</li>
              <li>People &amp; workforce operations</li>
              <li>International experience</li>
            </ul>
            <div className="pathway-links">
              <a href="#experience">See experience ↗</a>
              <a href="#about">See my journey ↗</a>
              <a href="#skills">See skills ↗</a>
              <a href={resumes[1].url}>Operations resume ↗</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjects() {
  return (
    <section id="projects" className="ds-container editorial-section">
      <Heading
        number="02"
        label="Selected work"
        title="Ideas, made useful."
        description="A selection of projects spanning applied AI, web products, and computer vision."
      />
      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-row" key={project.id}>
            <div className="project-index ds-eyebrow">
              {String(index + 1).padStart(2, "0")}{" "}
              <span>/ {project.date || "Selected project"}</span>
            </div>
            <div className="project-main">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {project.note && <p className="project-note">{project.note}</p>}
            </div>
            <div className="project-links">
              {caseStudyDetails[project.id] && (
                <Link
                  href={`/projects/${project.id}`}
                  aria-label={`Read the ${project.title} case study`}
                >
                  Case study ↗
                </Link>
              )}
              {project.project_site && (
                <a
                  href={project.project_site}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live site ↗
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source code ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ExperienceTimeline() {
  return (
    <section id="experience" className="experience-section">
      <div className="ds-container editorial-section">
        <Heading
          number="03"
          label="Experience"
          title="The work behind the work."
          description="Engineering, operations, and the teams and communities in between."
        />
        <div className="experience-filter">
          <fieldset className="filter-controls">
            <legend className="sr-only">Filter experience</legend>
            <label>
              <input
                type="radio"
                name="experience-filter"
                id="experience-all"
                defaultChecked
              />{" "}
              <span>All Experience</span>
            </label>
            <label>
              <input
                type="radio"
                name="experience-filter"
                id="experience-engineering"
              />{" "}
              <span>Engineering &amp; AI</span>
            </label>
            <label>
              <input
                type="radio"
                name="experience-filter"
                id="experience-operations"
              />{" "}
              <span>Operations &amp; Leadership</span>
            </label>
          </fieldset>
          <div className="experience-list">
            {experiences.map((role) => (
              <article
                className="experience-row"
                key={role.id}
                data-engineering={
                  role.categories.includes("engineering") ? "true" : undefined
                }
                data-operations={
                  role.categories.includes("operations") ? "true" : undefined
                }
              >
                <div className="experience-meta">
                  <p>{role.date}</p>
                  <p>{role.location}</p>
                </div>
                <div>
                  <p className="experience-company">{role.company}</p>
                  <h3>{role.role}</h3>
                  <ul>
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
                <span className="experience-category">
                  {role.categories
                    .map((c) =>
                      c === "engineering" ? "Engineering" : "Operations"
                    )
                    .join(" / ")}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <>
      <section id="about" className="ds-container editorial-section journey">
        <div>
          <p className="ds-eyebrow">04 / A little more personal</p>
          <h2>
            From Dubai
            <br />
            <em>to Seattle.</em>
          </h2>
          <p className="journey-lead">
            A path through communication, international events, technology, and
            community.
          </p>
          <p>
            Born and raised in Dubai, I studied mass communication and
            journalism at MODUL University Dubai before working across Expo 2020
            Dubai and Expo City Dubai.
          </p>
          <p>
            In Washington State, I moved into software development while
            contributing to campus programs and community life. My experience
            has since included work at Green River College, PACCAR Parts, and
            Spotify.
          </p>
          <p>
            I graduated from Green River College in June 2026 with a Bachelor of
            Applied Science in Software Development. Outside work, I enjoy golf,
            soccer, travel, volunteering, and exploring emerging technologies.
          </p>
        </div>
        <figure className="story-photo">
          <Image
            src="/images/me.webp"
            alt="Alston Dsouza standing on a forest canopy walkway in Washington"
            width={1200}
            height={2134}
            sizes="(max-width: 767px) 70vw, 24vw"
            quality={75}
          />
          <figcaption>A moment in Washington</figcaption>
        </figure>
      </section>
      <section id="recognition" className="recognition-section">
        <div className="ds-container editorial-section recognition-layout">
          <div className="recognition-copy">
            <p className="ds-eyebrow">Leadership &amp; recognition</p>
            <h2>
              In service of
              <br />
              <em>community.</em>
            </h2>
            <p className="recognition-intro">
              Programs, teams, and community have been a meaningful part of my
              work alongside technology.
            </p>
            <div className="recognition-list">
              {recognition.map((item) => (
                <div className="recognition-feature" key={item.id}>
                  <span>{item.year}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.organization}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="recognition-community">
              <p className="ds-eyebrow">Community involvement</p>
              <ul>
                {communityInvolvement.map((item) => (
                  <li key={item.id}>
                    {item.role} · {item.organization}
                    {item.year ? ` · ${item.year}` : ""}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <figure className="celebration-photo">
            <Image
              src="/images/graduation-celebration-optimized.webp"
              alt="Alston Dsouza waving to the audience during graduation"
              width={1600}
              height={1067}
              sizes="(max-width: 767px) 90vw, 44vw"
              quality={75}
            />
            <figcaption>Green River College graduation · 2026</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}

export function EducationSkills() {
  return (
    <section className="details-section">
      <div className="ds-container editorial-section">
        <div id="education">
          <Heading number="05" label="Education" title="Always learning." />
          <div className="education-grid">
            {education.map((item) => (
              <article key={item.id}>
                <p className="ds-eyebrow">{item.date}</p>
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
                <p className="ds-secondary">{item.location}</p>
                {item.id === "grc-bas-software-development" && (
                  <figure className="diploma-photo">
                    <Image
                      src="/images/graduation-diploma-optimized.webp"
                      alt="Alston Dsouza receiving his diploma at Green River College commencement"
                      width={927}
                      height={1200}
                      sizes="(max-width: 767px) 75vw, 25vw"
                      quality={75}
                    />
                    <figcaption>
                      Green River College commencement · 2026
                    </figcaption>
                  </figure>
                )}
              </article>
            ))}
          </div>
        </div>
        <div id="skills" className="skills-block">
          <Heading
            number="06"
            label="Capabilities"
            title="Tools and ways of working."
          />
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <h3>{group.title}</h3>
                <p>{group.skills.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ResumeCenter() {
  return (
    <section id="resumes" className="ds-container editorial-section">
      <Heading
        number="07"
        label="Resumes"
        title="Two perspectives. One story."
        description="Choose the experience most relevant to your team."
      />
      <div className="resume-grid">
        {resumes.map((resume, index) => (
          <article className="resume-link" key={resume.id}>
            <span className="ds-eyebrow">0{index + 1} / PDF resume</span>
            <strong>{resume.title.replace(" Resume", "")}</strong>
            <span>{resume.description}</span>
            <div className="resume-actions">
              <a href={resume.url} target="_blank" rel="noopener noreferrer">
                View PDF ↗<span className="sr-only">: {resume.title}</span>
              </a>
              <a href={resume.url} download>
                Download PDF ↓<span className="sr-only">: {resume.title}</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
