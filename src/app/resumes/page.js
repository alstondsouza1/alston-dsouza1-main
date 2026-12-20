import PageFrame from "@/components/PageFrame";
import { resumes } from "@/data/resumes";

export const metadata = {
  title: "Resumes | Alston Dsouza",
  description:
    "View or download Alston Dsouza's software engineering and operations resumes.",
  alternates: { canonical: "/resumes" },
};
export default function ResumesPage() {
  return (
    <PageFrame
      title="Resumes"
      intro="Choose the version that best fits the role."
    >
      <div className="resume-page-list">
        {resumes.map((resume) => (
          <article key={resume.id}>
            <div>
              <h2>{resume.title.replace(" Resume", "")}</h2>
              <p>{resume.description}</p>
            </div>
            <div className="resume-page-actions">
              <a
                href={resume.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View PDF: ${resume.title.toLowerCase()}`}
              >
                View PDF
              </a>
              <a
                href={resume.url}
                download
                aria-label={`Download PDF: ${resume.title.toLowerCase()}`}
              >
                Download PDF
              </a>
            </div>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}
