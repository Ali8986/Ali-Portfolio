import { ArrowDownRight, ArrowUpRight, Code2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import {
  getProjectCategoryLabel,
  type Project,
} from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
  featured?: boolean;
  columns?: 2 | 3;
};

function ProjectArtwork({ index }: { index: number }) {
  const variant = index % 5;

  return (
    <div className={`project-artwork project-artwork--${variant}`} aria-hidden="true">
      <span className="project-artwork__index">
        FIELD STUDY / {String(index + 1).padStart(2, "0")}
      </span>
      <svg
        className="project-artwork__graphic"
        fill="none"
        viewBox="0 0 360 260"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle className="project-artwork__orbit project-artwork__orbit--outer" cx="180" cy="130" r="95" />
        <circle className="project-artwork__orbit project-artwork__orbit--inner" cx="180" cy="130" r="61" />
        {variant === 0 && (
          <>
            <path d="M66 158c42-95 65 64 108-28s65-54 120-28" />
            <path d="M66 176c42-95 65 64 108-28s65-54 120-28" />
            <path d="M66 194c42-95 65 64 108-28s65-54 120-28" />
          </>
        )}
        {variant === 1 && (
          <>
            <path d="M90 73h180v114H90z" />
            <path d="M116 99h128M116 121h82M116 143h106M116 165h54" />
            <circle cx="238" cy="165" r="9" />
          </>
        )}
        {variant === 2 && (
          <>
            <path d="m108 175 43-78 32 52 28-43 42 69H108Z" />
            <circle cx="218" cy="95" r="12" />
            <path d="M111 194h138" />
          </>
        )}
        {variant === 3 && (
          <>
            <path d="m95 155 45-50 37 37 31-59 57 70" />
            <path d="M95 177h170" />
            <circle cx="140" cy="105" r="5" />
            <circle cx="208" cy="83" r="5" />
          </>
        )}
        {variant === 4 && (
          <>
            <path d="M115 82h130v96H115z" />
            <path d="M137 105h86M137 126h52M137 147h68" />
            <path d="m221 156 12 12 22-27" />
          </>
        )}
        <circle className="project-artwork__point" cx="278" cy="79" r="3" />
      </svg>
      <span className="project-artwork__caption">Abstract visual study</span>
    </div>
  );
}

export function ProjectCard({
  project,
  index,
  featured = false,
  columns = 2,
}: ProjectCardProps) {
  const screenshot = project.screenshots?.[0];
  const projectNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`project-card project-card--editorial${featured ? " project-card--featured" : ""}`}
      style={{ "--project-index": index } as CSSProperties}
    >
      <Link
        aria-label={`Read about ${project.title}`}
        className="project-card__main"
        href={`/work/${project.slug}`}
      >
        {screenshot ? (
          <div
            className="project-artwork project-artwork--image"
            style={{
              aspectRatio: `${screenshot.width} / ${screenshot.height}`,
            }}
          >
            <Image
              alt={screenshot.alt}
              className="project-artwork__image"
              height={screenshot.height}
              sizes={
                featured
                  ? "(max-width: 760px) calc(100vw - 2.5rem), (max-width: 1200px) 48vw, 42vw"
                  : columns === 2
                    ? "(max-width: 760px) calc(100vw - 2.5rem), (max-width: 1200px) 46vw, 44vw"
                    : "(max-width: 760px) calc(100vw - 2.5rem), (max-width: 900px) 46vw, 30vw"
              }
              src={screenshot.src}
              width={screenshot.width}
            />
          </div>
        ) : (
          <ProjectArtwork index={index} />
        )}
        <div className="project-card__body">
          <div className="project-card__eyebrow">
            <span className="project-card__number" aria-hidden="true">
              {projectNumber}
            </span>
            <span>{getProjectCategoryLabel(project.category)}</span>
            {featured && <span className="project-card__flag">Main project</span>}
          </div>
          <div className="project-card__heading">
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <span className="project-card__arrow" aria-hidden="true">
              <ArrowDownRight size={19} strokeWidth={1.5} />
            </span>
          </div>
          <p className="project-card__contribution">{project.contribution}</p>
        </div>
      </Link>

      <div className="project-card__meta">
        <ul className="project-card__technologies" aria-label="Technologies">
          {project.technologies.slice(0, featured ? 5 : 4).map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="project-card__links">
          {project.live && (
            <a
              aria-label={project.live.label}
              href={project.live.url}
              rel="noreferrer"
              target="_blank"
            >
              Live <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          )}
          {project.github && (
            <a
              aria-label={project.github.label}
              href={project.github.url}
              rel="noreferrer"
              target="_blank"
            >
              <Code2 aria-hidden="true" size={14} />
              Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
