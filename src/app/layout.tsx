import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ali Osama — Front-end Developer & Creative Technologist",
    template: "%s — Ali Osama",
  },
  description:
    "Ali Osama is a front-end developer and creative technologist building thoughtful digital experiences.",
  openGraph: {
    title: "Ali Osama — Front-End Developer & Creative Technologist",
    description:
      "Ali Osama builds thoughtful digital experiences with React.js, Next.js, and TypeScript.",
    siteName: "Ali Osama",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ali Osama — Front-End Developer & Creative Technologist",
    description:
      "Ali Osama builds thoughtful digital experiences with React.js, Next.js, and TypeScript.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html data-scroll-behavior="smooth" lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
