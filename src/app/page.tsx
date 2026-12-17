import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { CinematicOpening } from "@/components/experience/cinematic-opening";
import { CustomCursor } from "@/components/experience/custom-cursor";
import { ImmersiveHeroVisual } from "@/components/experience/immersive-hero-visual";
import { KineticTitle } from "@/components/experience/kinetic-title";
import { SoundControl } from "@/components/experience/sound-control";
import { TechnicalPlayground } from "@/components/experience/technical-playground";
import { HomeScrollStory } from "@/components/motion/home-scroll-story";
import { ProjectCard } from "@/components/work/project-card";
import { ProjectGrid } from "@/components/work/project-grid";
import {
  independentProjects,
  professionalProjects,
} from "@/lib/projects";

export default function Home() {
  return (
    <main>
      <CinematicOpening />
      <HomeScrollStory>
      <section className="hero page-gutter" aria-labelledby="hero-title">
        <ImmersiveHeroVisual />

        <div className="hero__content content-width">
          <p className="eyebrow hero__eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Front-end developer / creative technologist
          </p>

          <KineticTitle className="hero__title">
            <span className="hero__title-line">
              <span>I build</span>
            </span>
            <span className="hero__title-line">
              <span>
                digital <span className="hero__accent">experiences.</span>
              </span>
            </span>
          </KineticTitle>

          <div className="hero__bottom">
            <p className="hero__statement">
              Thoughtful code.
              <br />
              Unforgettable details.
            </p>
            <div className="hero__actions">
              <Link
                className="action-link action-link--primary"
                data-interface-sound
                href="/work"
              >
                Explore selected work
                <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.7} />
              </Link>
              <Link
                className="action-link action-link--quiet"
                data-interface-sound
                href="/contact"
              >
                Get in touch
                <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.7} />
              </Link>
              <SoundControl />
            </div>
          </div>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span>Scroll to explore</span>
          <ArrowDownRight size={15} strokeWidth={1.5} />
        </div>
      </section>

      <section
        className="intro-section page-gutter"
        aria-labelledby="intro-title"
      >
        <div className="intro-section__inner content-width">
          <p className="eyebrow intro-section__label">
            <span>01</span>
            <span className="eyebrow-rule" aria-hidden="true" />
            Ali Osama / Digital experiences
          </p>

          <div className="intro-section__body">
            <h2 className="intro-section__title" id="intro-title">
              Front-end developer
              <br />
              <span>creative technologist.</span>
            </h2>
            <div className="intro-section__aside">
              <p>
                I work with React.js, Next.js, and modern front-end
                technologies. Since September 2024, I&apos;ve been a
                Front-End Developer at Meta Logix, contributing to client
                products as part of a team and owning one product&apos;s
                front end.
              </p>
              <Link className="text-link" href="/about">
                <span>More about me</span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.7}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="capabilities-title"
        className="capabilities-section page-gutter"
      >
        <div className="content-width capabilities-section__inner">
          <div className="capabilities-section__heading">
            <p className="eyebrow">
              <span>02</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              Tools & practice
            </p>
            <h2 id="capabilities-title">
              Technology is a means.
              <br />
              <span>Clarity is the point.</span>
            </h2>
          </div>

          <div className="capability-list">
            <div className="capability-list__row">
              <span>Professional work</span>
              <p>React.js / Next.js / REST API integration</p>
            </div>
            <div className="capability-list__row">
              <span>Real-time features</span>
              <p>Socket.io chatbot and notifications</p>
            </div>
            <div className="capability-list__row">
              <span>Independent demos</span>
              <p>
                TypeScript / JavaScript / Tailwind CSS / Zustand / Motion /
                GSAP
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="playground-title"
        className="playground-section page-gutter"
      >
        <div className="content-width">
          <div className="home-section-heading playground-section__heading">
            <p className="eyebrow">
              <span>03</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              Small experiments
            </p>
            <div className="home-section-heading__row">
              <div>
                <h2 id="playground-title">A signal, in motion.</h2>
                <p>
                  A small interactive study in frequency and form.
                </p>
              </div>
            </div>
          </div>
          <TechnicalPlayground />
        </div>
      </section>

      <section
        aria-labelledby="professional-preview-title"
        className="home-work-section home-work-section--professional page-gutter"
      >
        <span aria-hidden="true" className="work-threshold" />
        <div className="content-width">
          <div className="home-section-heading">
            <p className="eyebrow">
              <span>04</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              Meta Logix / Sep 2024 – Present
            </p>
            <div className="home-section-heading__row">
              <div>
                <h2 id="professional-preview-title">Professional work</h2>
                <p>
                  Client projects, built with the front-end teams at Meta
                  Logix.
                </p>
              </div>
              <Link
                className="text-link"
                data-interface-sound
                href="/work#professional-work"
              >
                All six projects
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>

          <ProjectGrid className="project-grid project-grid--editorial project-grid--home-professional">
            {professionalProjects.slice(0, 3).map((project, index) => (
              <ProjectCard
                featured={index === 0}
                columns={2}
                index={index}
                key={project.slug}
                project={project}
              />
            ))}
          </ProjectGrid>
        </div>
      </section>

      <section
        aria-labelledby="independent-preview-title"
        className="home-work-section home-work-section--independent page-gutter"
      >
        <div className="content-width">
          <div className="home-section-heading">
            <p className="eyebrow">
              <span>05</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              Self-initiated / portfolio demos
            </p>
            <div className="home-section-heading__row">
              <div>
                <h2 id="independent-preview-title">Independent projects</h2>
                <p>
                  Personal explorations, separate from professional client
                  work.
                </p>
              </div>
              <Link
                className="text-link"
                data-interface-sound
                href="/work#independent-projects"
              >
                All five projects
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>

          <ProjectGrid className="project-grid project-grid--editorial project-grid--home-independent">
            {independentProjects.slice(0, 2).map((project, index) => (
              <ProjectCard
                index={professionalProjects.length + index}
                columns={2}
                key={project.slug}
                project={project}
              />
            ))}
          </ProjectGrid>
        </div>
      </section>

      <section
        aria-labelledby="about-preview-title"
        className="about-preview page-gutter"
      >
        <div className="content-width about-preview__inner">
          <p className="eyebrow">
            <span>06</span>
            <span className="eyebrow-rule" aria-hidden="true" />
            A little more
          </p>
          <h2 id="about-preview-title">
            Front-end developer
            <br />
            <span>at Meta Logix.</span>
          </h2>
          <p>
            Working with React.js, Next.js, and product teams since September
            2024.
          </p>
          <Link className="text-link" href="/about">
            About Ali
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="contact-close-title"
        className="contact-close page-gutter"
      >
        <div className="content-width contact-close__inner">
          <p className="eyebrow">
            <span>07</span>
            <span className="eyebrow-rule" aria-hidden="true" />
            Next conversation
          </p>
          <h2 id="contact-close-title">
            Have a project
            <br />
            <span>in mind?</span>
          </h2>
          <div className="contact-close__aside">
            <p>
              Visit the contact page for the available ways to get in touch.
            </p>
            <Link
              className="action-link action-link--primary"
              data-interface-sound
              href="/contact"
            >
              Get in touch
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>
      <CustomCursor />
      </HomeScrollStory>
    </main>
  );
}
