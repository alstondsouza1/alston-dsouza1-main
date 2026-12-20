import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { caseStudyProjects, getCaseStudy } from "@/data/projects";
import { siteUrl } from "@/lib/siteUrl";
import { socialImage, projectStructuredData, jsonLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({ slug: project.id }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};
  return {
    title: `${project.title} | Alston Dsouza`,
    description: project.caseStudy.purpose,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${project.title} | Alston Dsouza`,
      description: project.caseStudy.purpose,
      url: `${siteUrl}/projects/${project.id}`,
      type: "website",
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: "Alston Dsouza professional portfolio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Alston Dsouza`,
      description: project.caseStudy.purpose,
      images: [socialImage],
    },
  };
}
export default async function ProjectCaseStudy({ params }) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();
  const { caseStudy } = project;
  return (
    <>
      <a
        href="#main-content"
        className="skip-link fixed top-4 left-4 z-[60] -translate-y-24 rounded bg-white px-4 py-3 font-bold text-black shadow-lg transition focus:translate-y-0"
      >
        Skip to main content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(projectStructuredData(project)),
        }}
      />
      <Header />
      <main id="main-content" className="ds-container case-study" tabIndex="-1">
        <Link href="/#projects" className="case-back">
          ← All projects
        </Link>
        <div className="case-hero">
          <p className="ds-eyebrow">
            Case study {project.date && ` / ${project.date}`}
          </p>
          <h1>{project.title}</h1>
          <p>{caseStudy.purpose}</p>
          <div className="case-actions">
            {project.project_site && (
              <a
                className="ds-button"
                href={project.project_site}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live site: ${project.title}`}
              >
                View live site ↗
              </a>
            )}
            {project.github && (
              <a
                className="text-arrow"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code: ${project.title}`}
              >
                View source code ↗
              </a>
            )}
          </div>
        </div>
        <div className="case-layout">
          <aside className="case-meta">
            {project.projectType && (
              <>
                <p className="ds-eyebrow">Project context</p>
                <p className="case-project-type">{project.projectType}</p>
              </>
            )}
            <p className="ds-eyebrow">Technology</p>
            <ul>
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {project.note && <p className="case-note">{project.note}</p>}
          </aside>
          <div className="case-content">
            {project.image && (
              <figure className="case-screenshot">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(max-width: 760px) 100vw, 68vw"
                  quality={75}
                />
                <figcaption>
                  {project.image.caption ||
                    "Screenshot from the publicly accessible project demo. The interface and displayed content may change."}
                </figcaption>
              </figure>
            )}
            <section className="case-overview">
              <p className="ds-eyebrow">Overview</p>
              <h2>Project context</h2>
              <p>{project.description}</p>
            </section>
            {caseStudy.role ? (
              <section>
                <p className="ds-eyebrow">Collaboration</p>
                <h2>{caseStudy.roleHeading || "My contribution"}</h2>
                <p>{caseStudy.role}</p>
              </section>
            ) : null}
            {caseStudy.sections.map((section) => (
              <section key={section.title}>
                <p className="ds-eyebrow">Project detail</p>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
            {caseStudy.workflow && (
              <section>
                <p className="ds-eyebrow">
                  {caseStudy.workflowLabel || "Workflow"}
                </p>
                <h2>{caseStudy.workflowTitle || "Sequence"}</h2>
                <ol className="case-workflow">
                  {caseStudy.workflow.map((step, index) => (
                    <li key={step}>
                      <span className="case-workflow-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>
        </div>
        <div className="case-end">
          <Link href="/#projects">← Back to all projects</Link>
          <Link href="/#contact">Start a conversation ↗</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
