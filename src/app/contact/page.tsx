import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { EditorialPage } from "@/components/layout/editorial-page";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Ali Osama by email or find him on GitHub.",
  openGraph: {
    title: "Contact — Ali Osama",
    description: "Get in touch with Ali Osama by email.",
  },
  twitter: {
    card: "summary",
    title: "Contact — Ali Osama",
    description: "Get in touch with Ali Osama by email.",
  },
};

export default function ContactPage() {
  return (
    <EditorialPage
      description="Have a thoughtful challenge, an interesting collaboration, or just want to say hello?"
      eyebrow="Start a conversation"
      title="Good things start with a hello."
    >
      <div className="profile-content contact-details">
        <a className="contact-details__item" href="mailto:aliusama8986@gmail.com">
          <span className="eyebrow">Email</span>
          <span>aliusama8986@gmail.com</span>
          <Mail aria-hidden="true" size={17} />
        </a>
        <div className="contact-details__item">
          <span className="eyebrow">Location</span>
          <span>Sahiwal, Pakistan</span>
        </div>
        <a
          className="contact-details__item"
          href="https://github.com/Ali8986"
          rel="noreferrer"
          target="_blank"
        >
          <span className="eyebrow">GitHub</span>
          <span>github.com/Ali8986</span>
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
        <p className="contact-details__note">
          There is no contact form on this page. Email opens your mail
          application; this site does not send messages.
        </p>
      </div>
    </EditorialPage>
  );
}
