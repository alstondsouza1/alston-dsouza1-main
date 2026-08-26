import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Layout, GitHub, Lock } from "react-feather";
import { projects, getProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found | Alston Dsouza" };
  }

  return {
    title: `${project.title} | Alston Dsouza`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${project.title} | Alston Dsouza`,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <main className="min-h-dvh bg-gray-950 px-4 py-12 text-white sm:px-10 sm:py-16 md:px-20">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded text-sm text-gray-300 transition hover:text-white"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          All projects
        </Link>

        <h1 className="mt-6 text-3xl font-bold sm:text-4xl">{project.title}</h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-200"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-8 leading-relaxed text-gray-300">
          {project.description}
        </p>

        {project.highlights.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold">What I built</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-gray-300">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </section>
        )}

        {project.note && (
          <p className="mt-10 flex items-start gap-3 rounded-lg border border-gray-800 bg-gray-900 p-4 text-sm leading-relaxed text-gray-400">
            <Lock aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
            {project.note}
          </p>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          {project.project_site && (
            <a
              href={project.project_site}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-gray-600 px-4 py-3 text-sm font-bold transition hover:border-blue-300 hover:text-blue-300"
            >
              <Layout aria-hidden="true" size={18} />
              Live site
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-gray-600 px-4 py-3 text-sm font-bold transition hover:border-purple-400 hover:text-purple-400"
            >
              <GitHub aria-hidden="true" size={18} />
              Source code
            </a>
          )}

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded border border-gray-300 px-4 py-3 text-sm font-bold transition hover:bg-white hover:text-black"
          >
            Ask me about this
          </Link>
        </div>
      </div>
    </main>
  );
}
