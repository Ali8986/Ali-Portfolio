import type { Metadata } from "next";
import { ArrowDownRight } from "lucide-react";
import Link from "next/link";
import { ProjectCard } from "@/components/work/project-card";
import { ProjectGrid } from "@/components/work/project-grid";
import {
  independentProjects,
  professionalProjects,
} from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected work by Ali Osama.",
  openGraph: {
    title: "Work — Ali Osama",
    description:
      "Professional client work and independent portfolio projects by Ali Osama.",
  },
  twitter: {
    card: "summary",
    title: "Work — Ali Osama",
    description:
      "Professional client work and independent portfolio projects by Ali Osama.",
  },
};

export default function WorkPage() {
  return (
    <main className="work-page page-gutter">
      <header className="work-page__hero content-width">
        <p className="eyebrow editorial-page__eyebrow">
          Selected work / 11 projects
        </p>
        <h1 className="editorial-page__title">Made with intent.</h1>
        <p className="editorial-page__description">
          Professional client work built with a team, alongside independent
          projects made to explore ideas.
        </p>
        <nav className="work-page__jump-links" aria-label="Project categories">
          <Link href="#professional-work">
            Professional work <ArrowDownRight aria-hidden="true" size={15} />
          </Link>
          <Link href="#independent-projects">
            Independent projects{" "}
            <ArrowDownRight aria-hidden="true" size={15} />
          </Link>
        </nav>
      </header>

      <section
        aria-labelledby="professional-work-title"
        className="work-section work-section--professional content-width"
        id="professional-work"
      >
        <div className="work-section__heading">
          <p className="eyebrow">
            <span>01</span>
            <span className="eyebrow-rule" aria-hidden="true" />
            Meta Logix / Sep 2024 – Present
          </p>
          <div className="work-section__title-row">
            <h2 id="professional-work-title">Professional work</h2>
            <p>
              Client projects developed at Meta Logix. Contributions are
              identified on each project.
            </p>
          </div>
        </div>

        <ProjectGrid className="project-grid project-grid--editorial project-grid--professional">
          {professionalProjects.map((project, index) => (
            <ProjectCard
              featured={index === 0}
              columns={2}
              index={index}
              key={project.slug}
              project={project}
            />
          ))}
        </ProjectGrid>
      </section>

      <section
        aria-labelledby="independent-projects-title"
        className="work-section work-section--independent content-width"
        id="independent-projects"
      >
        <div className="work-section__heading">
          <p className="eyebrow">
            <span>02</span>
            <span className="eyebrow-rule" aria-hidden="true" />
            Self-initiated / portfolio demos
          </p>
          <div className="work-section__title-row">
            <h2 id="independent-projects-title">Independent projects</h2>
            <p>
              Personal explorations, clearly separate from client work.
              Backend, local-storage, and simulated flows are described as
              implemented.
            </p>
          </div>
        </div>

        <ProjectGrid className="project-grid project-grid--editorial project-grid--independent">
          {independentProjects.map((project, index) => (
            <ProjectCard
              index={professionalProjects.length + index}
              columns={3}
              key={project.slug}
              project={project}
            />
          ))}
        </ProjectGrid>
      </section>
    </main>
  );
}
