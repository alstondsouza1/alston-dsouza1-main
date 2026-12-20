import Link from "next/link";
import Image from "next/image";
import PageFrame from "@/components/PageFrame";
import {
  additionalProjects,
  caseStudyDetails,
  featuredProjects,
} from "@/data/projects";

export const metadata = {
  title: "Projects | Alston Dsouza",
  description:
    "Software projects by Alston Dsouza, spanning full-stack development, applied AI, and computer vision.",
  alternates: { canonical: "/projects" },
};

function ProjectCard({ project, className = "" }) {
  const featured = className.includes("featured-project-primary");
  return (
    <article className={`simple-project ${className}`}>
      {project.image && (
        <div className="project-image">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(max-width: 700px) 92vw, 45vw"
            quality={75}
            loading={featured ? "eager" : "lazy"}
            fetchPriority={featured ? "high" : "auto"}
          />
        </div>
      )}
      <h2>{project.title}</h2>
      {project.projectType && (
        <p className="project-kind">{project.projectType}</p>
      )}
      <p>{project.description}</p>
      <ul className="tag-list" aria-label={`${project.title} technologies`}>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {project.note && <p className="project-note">{project.note}</p>}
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
  );
}

function ProjectGrid({ projects, className = "" }) {
  return (
    <div className={`projects-page-grid ${className}`}>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <PageFrame
      title="Projects"
      intro="A selection of software work across web development, applied AI, and computer vision."
    >
      <section className="project-group" aria-labelledby="featured-projects">
        <h2 id="featured-projects">Featured work</h2>
        <div className="featured-project-layout">
          <ProjectCard
            project={featuredProjects.find(
              (project) => project.id === "running-start-support-portal"
            )}
            className="featured-project-primary"
          />
          <div className="featured-project-secondary">
            {featuredProjects
              .filter(
                (project) => project.id !== "running-start-support-portal"
              )
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </div>
      </section>
      <section className="project-group" aria-labelledby="additional-projects">
        <h2 id="additional-projects">Additional projects</h2>
        <ProjectGrid
          projects={additionalProjects}
          className="additional-project-grid"
        />
      </section>
    </PageFrame>
  );
}
