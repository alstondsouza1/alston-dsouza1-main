import Link from "next/link";
import Image from "next/image";
import { GitHub, Linkedin, Mail } from "react-feather";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { featuredProjects, caseStudyDetails } from "@/data/projects";
import { experiences } from "@/data/experience";
import { resumes } from "@/data/resumes";
import { profile } from "@/data/profile";
import { homeStructuredData, jsonLd } from "@/lib/seo";

const featuredIds = [
  "spotify-backend-intern",
  "paccar-it-operations-intern",
  "grc-event-program-coordinator",
  "expo-protocol-guest-service",
];
const featuredExperience = experiences.filter((item) =>
  featuredIds.includes(item.id)
);

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(homeStructuredData()) }}
      />
      <Header />
      <main id="main-content" className="site-main" tabIndex="-1">
        <section id="home" className="home-hero page-container">
          <div className="home-hero-copy">
            <p className="eyebrow">Seattle, Washington</p>
            <h1>Hi, I&apos;m Alston Dsouza.</h1>
            <p className="hero-role">
              Software Engineer &amp; Operations Professional
            </p>
            <p className="hero-summary">
              I&apos;ve built backend services, developed enterprise AI
              solutions, and coordinated campus programs and international
              events across Washington and Dubai. My experience brings together
              software engineering, operational planning, communication, and
              process improvement to solve problems involving both technology
              and people.
            </p>
            <p className="hero-credential">
              BAS in Software Development · Class of 2026
            </p>
            <div className="hero-actions">
              <Link className="button-primary" href="/projects">
                Engineering &amp; AI
              </Link>
              <Link className="button-primary" href="/operations">
                Operations &amp; Leadership
              </Link>
              <Link className="button-secondary" href="/resumes">
                View resumes
              </Link>
            </div>
            <nav
              className="inline-links hero-social"
              aria-label="Professional profiles"
            >
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHub aria-hidden="true" size={17} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin aria-hidden="true" size={17} />
                <span>LinkedIn</span>
              </a>
              <a href="mailto:alstondsouza35@gmail.com">
                <Mail aria-hidden="true" size={17} />
                <span>Email</span>
              </a>
            </nav>
          </div>
          <figure className="home-portrait">
            <Image
              src="/images/professional-portrait-optimized.webp"
              alt="Studio portrait of Alston Dsouza"
              fill
              priority
              sizes="(max-width: 700px) 72vw, 288px"
              quality={75}
            />
          </figure>
        </section>

        <section className="company-strip" aria-label="Selected experience">
          <div className="page-container company-strip-inner">
            <span className="eyebrow">Previously</span>
            <ul>
              <li>Spotify</li>
              <li>PACCAR Parts</li>
              <li>Expo 2020 Dubai</li>
              <li>Green River College</li>
            </ul>
          </div>
        </section>

        <section id="projects" className="page-container content-section">
          <div className="section-heading">
            <div>
              <h2>Selected Projects</h2>
            </div>
            <Link href="/projects" className="section-link">
              All projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="simple-project-grid">
            {featuredProjects.map((project) => (
              <article className="simple-project" key={project.id}>
                {project.image && (
                  <div className="project-image">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(max-width: 700px) 92vw, 30vw"
                      quality={75}
                    />
                  </div>
                )}
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label="Technologies">
                  {project.tags.slice(0, 5).map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="card-links">
                  {caseStudyDetails[project.id] && (
                    <Link
                      href={`/projects/${project.id}`}
                      aria-label={`View ${project.title} case study`}
                    >
                      Case study
                    </Link>
                  )}
                  {project.project_site && (
                    <a
                      href={project.project_site}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live demo`}
                    >
                      Live demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="content-section home-experience">
          <div className="page-container">
            <div className="section-heading">
              <div>
                <h2>Experience</h2>
              </div>
              <Link href="/experience" className="section-link">
                View full experience <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="selected-roles">
              {featuredExperience.map((item) => (
                <article className="selected-role" key={item.id}>
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                    <p className="role-highlight">{item.homepageHighlight}</p>
                    <ul
                      className="tag-list role-tags"
                      aria-label={`${item.company} technologies and focus`}
                    >
                      {item.homepageTags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    {item.operationsCaseStudyId && (
                      <Link
                        className="experience-case-link"
                        href={`/operations/${item.operationsCaseStudyId}`}
                        aria-label={`Related operations case study for ${item.role}`}
                      >
                        Related operations case study{" "}
                        <span aria-hidden="true">↗</span>
                      </Link>
                    )}
                  </div>
                  <span>{item.date}</span>
                </article>
              ))}
            </div>
            <p className="operations-pathway-note home-operations-link">
              For program delivery and international operations, see the{" "}
              <Link href="/operations">
                Operations &amp; Leadership case studies
              </Link>
              .
            </p>
          </div>
        </section>

        <section
          id="about"
          className="page-container compact-about content-section"
        >
          <div>
            <p className="eyebrow">A little about me</p>
            <h2>About Me</h2>
          </div>
          <div>
            <p>
              Born and raised in Dubai, I later moved to Washington State. I
              studied communication in Dubai, worked in international events,
              then built a career across software development, enterprise
              technology, and campus programs.
            </p>
            <p>
              I was Green River College&apos;s Commencement Speaker in 2026 and
              received its Student Civic Leadership Award in 2024.{" "}
            </p>
            <Link href="/about" className="section-link">
              More about my story &amp; leadership{" "}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section id="resumes" className="content-section home-resumes">
          <div className="page-container resume-inline">
            <div>
              <p className="eyebrow">For recruiters</p>
              <h2>Resumes</h2>
            </div>
            <div className="resume-inline-links">
              {resumes.map((resume) => (
                <a
                  key={resume.id}
                  href={resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${resume.title.toLowerCase()}`}
                >
                  {resume.title.replace(" Resume", "")}{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              <Link href="/resumes">
                View and download <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="page-container contact-inline content-section"
        >
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Contact</h2>
          </div>
          <p>
            For work, collaboration, or a conversation, reach me by email or
            connect on a professional profile.
          </p>
          <nav aria-label="Contact links" className="inline-links">
            <a href="mailto:alstondsouza35@gmail.com">Email</a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <Link href="/contact">Contact form</Link>
          </nav>
        </section>
      </main>
      <Footer />
    </>
  );
}
