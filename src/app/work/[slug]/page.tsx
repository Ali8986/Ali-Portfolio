import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getProjectCategoryLabel,
  independentProjects,
  professionalProjects,
  projects,
} from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} — Ali Osama`,
      description: project.description,
    },
    twitter: {
      card: "summary",
      title: `${project.title} — Ali Osama`,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const isProfessional = project.category === "professional";
  const relatedProjects = isProfessional
    ? professionalProjects
    : independentProjects;

  return (
    <main className="project-detail page-gutter">
      <div className="project-detail__inner content-width">
        <Link
          className="project-detail__back"
          href={`/work#${isProfessional ? "professional-work" : "independent-projects"}`}
        >
          <ArrowLeft aria-hidden="true" size={15} />
          Back to {isProfessional ? "professional work" : "independent projects"}
        </Link>

        <header className="project-detail__hero">
          <p className="eyebrow editorial-page__eyebrow">
            {getProjectCategoryLabel(project.category)}
            {isProfessional && (
              <>
                <span className="eyebrow-rule" aria-hidden="true" />
                Meta Logix
              </>
            )}
          </p>
          <h1 className="editorial-page__title">{project.title}</h1>
          <p className="editorial-page__description">{project.description}</p>
          {project.category === "independent" && (
            <p className="project-detail__demo-note">
              Self-initiated portfolio demo
            </p>
          )}
        </header>

        {project.screenshots && (
          <section
            aria-label={`${project.title} screenshots`}
            className="project-detail__gallery"
          >
            {project.screenshots.map((screenshot, index) => (
              <figure className="project-detail__figure" key={screenshot.src}>
                <Image
                  alt={screenshot.alt}
                  className="project-detail__image"
                  height={screenshot.height}
                  sizes="(max-width: 760px) calc(100vw - 2.5rem), (max-width: 1600px) 90vw, 1440px"
                  src={screenshot.src}
                  width={screenshot.width}
                />
                <figcaption className="visually-hidden">
                  {index === 0 ? "Primary project screenshot" : "Additional project screenshot"}
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        <div className="project-detail__body">
          <section aria-labelledby="project-contribution">
            <p className="eyebrow">01 / Contribution</p>
            <h2 id="project-contribution">{project.contribution}</h2>
            {isProfessional && (
              <p className="project-detail__context">
                Front-End Developer at Meta Logix / September 2024 – Present
              </p>
            )}
          </section>

          <section aria-labelledby="project-technology">
            <p className="eyebrow">02 / Technology</p>
            <h2 id="project-technology">Verified project stack</h2>
            <ul className="project-detail__technologies">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </section>
        </div>

        {(project.live || project.github) && (
          <nav className="project-detail__links" aria-label="Project links">
            {project.live && (
              <a
                className="action-link action-link--primary"
                href={project.live.url}
                rel="noreferrer"
                target="_blank"
              >
                {project.live.label}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            )}
            {project.github && (
              <a
                className="action-link action-link--quiet"
                href={project.github.url}
                rel="noreferrer"
                target="_blank"
              >
                <Code2 aria-hidden="true" size={16} />
                {project.github.label}
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            )}
          </nav>
        )}

        <nav className="project-detail__related" aria-label="More projects">
          <span>
            {relatedProjects.length} {isProfessional ? "professional" : "independent"}{" "}
            projects
          </span>
          <Link
            href={`/work#${isProfessional ? "professional-work" : "independent-projects"}`}
          >
            Explore the collection
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </nav>
      </div>
    </main>
  );
}
