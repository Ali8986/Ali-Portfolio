import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { EditorialPage } from "@/components/layout/editorial-page";

const skills = [
  "TypeScript",
  "JavaScript (ES6+)",
  "React.js",
  "Next.js",
  "Redux",
  "REST API integration",
  "Socket.io",
  "Tailwind CSS",
  "HTML5 & CSS3",
  "Responsive design",
  "Git & GitHub",
  "Jest & React Testing Library",
];

export const metadata: Metadata = {
  title: "About",
  description:
    "Ali Osama is a front-end developer specialising in React.js, Next.js, and TypeScript, with four years in web development.",
  openGraph: {
    title: "About — Ali Osama",
    description:
      "Front-end developer specialising in React.js, Next.js, and TypeScript.",
  },
  twitter: {
    card: "summary",
    title: "About — Ali Osama",
    description:
      "Front-end developer specialising in React.js, Next.js, and TypeScript.",
  },
};

export default function AboutPage() {
  return (
    <EditorialPage
      description="Front-End Developer | React.js, Next.js & TypeScript. Four years in web development, specialising in modern front-end applications."
      eyebrow="A little about me"
      title="Design-minded. Detail-driven."
    >
      <div className="profile-content">
        <section
          aria-labelledby="about-experience-title"
          className="profile-section"
        >
          <p className="eyebrow">01 / Experience</p>
          <h2 className="visually-hidden" id="about-experience-title">
            Professional experience
          </h2>
          <div className="experience-list">
            <article className="experience-list__item">
              <div>
                <h3>Front-End Developer</h3>
                <p>Meta Logix</p>
              </div>
              <p className="experience-list__date">September 2024 – Present</p>
              <ul>
                <li>
                  Own the complete front end of Hisab Kitab 360, a CRM and
                  e-invoicing platform used by 1,000+ active businesses,
                  covering CRM, FBR/POS, invoicing, point-of-sale, and
                  analytics.
                </li>
                <li>
                  Ship production features across six React.js and Next.js
                  products, working with UI/UX designers to turn wireframes
                  into responsive, accessible interfaces.
                </li>
                <li>
                  Build Socket.io real-time features: a chatbot and live
                  notifications on Media Globe, and live notifications on
                  Praetorian Ex AI.
                </li>
                <li>
                  Deliver CRUD modules, features, fixes, and REST API
                  integration across five further products: Media Globe,
                  Ticketfios, Talent Source, Praetorian Ex AI, and Royal
                  Irrigation.
                </li>
              </ul>
            </article>
            <article className="experience-list__item">
              <div>
                <h3>Front-End Developer</h3>
                <p>Vector Coder</p>
              </div>
              <p className="experience-list__date">June 2023 – August 2024</p>
              <ul>
                <li>
                  Built responsive client websites from scratch with HTML5,
                  CSS3, and JavaScript, translating designs into pixel-accurate,
                  mobile-first, cross-browser layouts.
                </li>
              </ul>
            </article>
            <article className="experience-list__item">
              <div>
                <h3>WordPress Developer</h3>
                <p>SK Solutions</p>
              </div>
              <p className="experience-list__date">November 2022 – May 2023</p>
              <ul>
                <li>
                  Built and customised client WordPress websites, including
                  custom themes, plugins, and responsive layouts.
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section aria-labelledby="about-skills-title" className="profile-section">
          <p className="eyebrow">02 / Technical skills</p>
          <h2 className="profile-section__title" id="about-skills-title">
            Tools for thoughtful interfaces.
          </h2>
          <ul className="profile-skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="about-education-title"
          className="profile-section profile-education"
        >
          <p className="eyebrow">03 / Education</p>
          <div>
            <h2 id="about-education-title">
              Government College University Faisalabad
            </h2>
            <p>BSc Computer Science / 2019–2023</p>
            <p>CGPA: 3.27/4.0</p>
          </div>
        </section>

        <Link className="profile-link" href="/resume">
          View resume and download CV
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </EditorialPage>
  );
}
