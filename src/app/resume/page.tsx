import type { Metadata } from "next";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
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
  title: "Resume",
  description:
    "Resume of Ali Osama, Front-End Developer specialising in React.js, Next.js, and TypeScript.",
  openGraph: {
    title: "Resume — Ali Osama",
    description:
      "Professional experience, technical skills, and education for Ali Osama.",
  },
  twitter: {
    card: "summary",
    title: "Resume — Ali Osama",
    description:
      "Professional experience, technical skills, and education for Ali Osama.",
  },
};

export default function ResumePage() {
  return (
    <EditorialPage
      description="Front-End Developer | React.js, Next.js & TypeScript"
      eyebrow="Resume"
      title="Experience in practice."
    >
      <div className="profile-content">
        <a
          aria-label="Download Ali-Osama-CV.pdf"
          className="resume-download"
          download="Ali-Osama-CV.pdf"
          href="/documents/Ali-Osama-CV.pdf"
        >
          Download official CV (PDF)
          <ArrowDownToLine aria-hidden="true" size={17} />
        </a>

        <section aria-labelledby="resume-summary-title" className="profile-section">
          <p className="eyebrow">01 / Summary</p>
          <h2 className="profile-section__title" id="resume-summary-title">
            Front-end developer with 2+ years specialising in React.js,
            Next.js, and TypeScript; 4 years in web development overall.
          </h2>
          <p className="profile-section__copy">
            Sole front-end owner of Hisab Kitab 360, a CRM and e-invoicing
            platform used by 1,000+ active businesses. Strengths include Redux,
            REST APIs, Socket.io, and responsive, accessible interfaces.
          </p>
        </section>

        <section aria-labelledby="resume-experience-title" className="profile-section">
          <p className="eyebrow">02 / Experience</p>
          <h2 className="visually-hidden" id="resume-experience-title">
            Employment history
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
                  Own the complete front end of Hisab Kitab 360, used by 1,000+
                  active businesses, across CRM, FBR/POS, invoicing,
                  point-of-sale, and analytics.
                </li>
                <li>
                  Ship production features across six React.js and Next.js
                  products and collaborate with UI/UX designers on responsive,
                  accessible interfaces.
                </li>
                <li>
                  Build Socket.io chatbot and live notifications for Media
                  Globe, plus live notifications for Praetorian Ex AI.
                </li>
                <li>
                  Deliver CRUD modules, features, fixes, and REST API
                  integration with the front-end teams on Media Globe,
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
                  CSS3, and JavaScript; created pixel-accurate, mobile-first,
                  cross-browser layouts from designs.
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
                  Built and customised WordPress websites for clients with
                  custom themes, plugins, and responsive layouts.
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section aria-labelledby="resume-skills-title" className="profile-section">
          <p className="eyebrow">03 / Technical skills</p>
          <h2 className="visually-hidden" id="resume-skills-title">
            Technical skills
          </h2>
          <ul className="profile-skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="resume-education-title"
          className="profile-section profile-education"
        >
          <p className="eyebrow">04 / Education</p>
          <div>
            <h2 id="resume-education-title">
              Government College University Faisalabad
            </h2>
            <p>BSc Computer Science / 2019–2023</p>
            <p>CGPA: 3.27/4.0</p>
          </div>
        </section>

        <section aria-labelledby="resume-contact-title" className="profile-section">
          <p className="eyebrow">05 / Contact</p>
          <h2 className="visually-hidden" id="resume-contact-title">
            Contact details
          </h2>
          <Link className="profile-link" href="/contact">
            Contact Ali Osama
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </section>
      </div>
    </EditorialPage>
  );
}
