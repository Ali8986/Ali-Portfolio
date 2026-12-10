import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer page-gutter">
      <div className="site-footer__inner content-width">
        <div className="site-footer__top">
          <div>
            <p className="eyebrow site-footer__eyebrow">
              Have something in mind?
            </p>
            <p className="site-footer__heading">
              Let&apos;s make it
              <br />
              <span>matter.</span>
            </p>
          </div>
          <Link
            className="footer-cta"
            data-interface-sound
            href="/contact"
          >
            Start a conversation
            <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.6} />
          </Link>
        </div>

        <div className="site-footer__bottom">
          <Link className="footer-wordmark" href="/">
            ALI OSAMA<span>.</span>
          </Link>
          <p>Front-end developer / creative technologist</p>
          <p>© Ali Osama</p>
        </div>
      </div>
    </footer>
  );
}
