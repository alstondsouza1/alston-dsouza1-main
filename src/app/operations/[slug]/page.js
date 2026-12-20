import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  getOperationsCaseStudy,
  operationsCaseStudies,
} from "@/data/operations";
import { siteUrl } from "@/lib/siteUrl";

export const dynamicParams = false;

export function generateStaticParams() {
  return operationsCaseStudies.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getOperationsCaseStudy(slug);
  if (!study) return {};
  const description = `${study.role} at ${study.organization}: ${study.summary}`;
  return {
    title: `${study.title} | Alston Dsouza`,
    description,
    alternates: { canonical: `/operations/${study.id}` },
    openGraph: {
      title: `${study.title} | Alston Dsouza`,
      description,
      url: `${siteUrl}/operations/${study.id}`,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${study.title} | Alston Dsouza`,
      description,
    },
  };
}

export default async function OperationsCaseStudyPage({ params }) {
  const { slug } = await params;
  const study = getOperationsCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        className="page-container inner-page operations-detail"
        tabIndex="-1"
      >
        <Link href="/operations" className="case-back">
          ← Operations &amp; Leadership
        </Link>
        <header className="operations-detail-heading">
          <p className="eyebrow">
            {study.organization} · {study.date}
          </p>
          <h1>{study.title}</h1>
          <p>{study.summary}</p>
          <p className="operations-detail-role">
            {study.role} · {study.location}
          </p>
        </header>
        <div className="operations-detail-grid">
          <section aria-labelledby="operations-scope">
            <h2 id="operations-scope">Professional context and scope</h2>
            <ul>
              {study.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="operations-contribution">
            <h2 id="operations-contribution">My contribution</h2>
            <ul>
              {study.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
        <section
          className="operations-outcomes"
          aria-labelledby="operations-outcomes-heading"
        >
          <h2 id="operations-outcomes-heading">Scope and outcomes</h2>
          <ul className="operations-card-metrics">
            {study.outcomes.map((outcome) => (
              <li key={`${outcome.value}-${outcome.label}`}>
                <strong>{outcome.value}</strong>
                <span>{outcome.label}</span>
              </li>
            ))}
          </ul>
        </section>
        <section
          className="operations-competencies"
          aria-labelledby="operations-competencies-heading"
        >
          <h2 id="operations-competencies-heading">Relevant competencies</h2>
          <ul className="tag-list">
            {study.competencies.map((competency) => (
              <li key={competency}>{competency}</li>
            ))}
          </ul>
        </section>
        <nav
          className="operations-case-nav"
          aria-label="Operations case studies"
        >
          {operationsCaseStudies
            .filter(({ id }) => id !== study.id)
            .map((item) => (
              <Link key={item.id} href={`/operations/${item.id}`}>
                {item.title}
              </Link>
            ))}
        </nav>
      </main>
      <Footer />
    </>
  );
}
