import Link from "next/link";
import PageFrame from "@/components/PageFrame";
import { operationsCaseStudies } from "@/data/operations";

export const metadata = {
  title: "Operations & Leadership | Alston Dsouza",
  description:
    "Selected program delivery, international guest operations, and workforce coordination experience by Alston Dsouza.",
  alternates: { canonical: "/operations" },
};

export default function OperationsPage() {
  return (
    <PageFrame
      title="Operations & Leadership"
      intro="Selected work in campus programs, international event operations, and workforce coordination."
    >
      <p className="operations-pathway-note">
        These examples sit alongside my software engineering and AI work. See
        the{" "}
        <Link href="/experience?pathway=operations">
          full operations experience
        </Link>
        . The Expo City Dubai Project Coordinator role is listed separately in{" "}
        <Link href="/experience?pathway=operations#expo-city-project-coordinator">
          Experience
        </Link>
        .
      </p>
      <div className="operations-list">
        {operationsCaseStudies.map((study) => (
          <article className="operations-card" key={study.id}>
            <div className="operations-card-meta">
              <p>{study.organization}</p>
              <span>{study.date}</span>
            </div>
            <div>
              <h2>
                <Link href={`/operations/${study.id}`}>{study.title}</Link>
              </h2>
              <p className="operations-card-summary">{study.summary}</p>
              <p className="operations-card-role">
                {study.role} · {study.location}
              </p>
              <ul
                className="operations-card-metrics"
                aria-label={`${study.title} scope and outcomes`}
              >
                {study.outcomes.map((outcome) => (
                  <li key={`${outcome.value}-${outcome.label}`}>
                    <strong>{outcome.value}</strong>
                    <span>{outcome.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              className="section-link operations-card-link"
              href={`/operations/${study.id}`}
              aria-label={`Read case study: ${study.title}`}
            >
              Read case study <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}
