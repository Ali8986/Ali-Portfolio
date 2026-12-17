"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motionTokens } from "@/lib/motion/tokens";

const navigation = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

function isCurrentRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  return <SiteHeaderContent key={pathname} pathname={pathname} />;
}

function SiteHeaderContent({ pathname }: { pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header page-gutter">
      <div className="site-header__inner content-width">
        <Link
          aria-label="Ali Osama — home"
          className="wordmark"
          href="/"
          onClick={() => setMenuOpen(false)}
        >
          <span>ALI OSAMA</span>
          <span className="wordmark__mark" aria-hidden="true">
            .
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const current = isCurrentRoute(pathname, item.href);
            return (
              <Link
                aria-current={current ? "page" : undefined}
                className={`nav-link${current ? " is-current" : ""}`}
                data-interface-sound
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <Link
            className="resume-link"
            data-interface-sound
            href="/resume"
          >
            Resume
            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.7} />
          </Link>

          <button
            aria-controls={menuOpen ? "mobile-navigation" : undefined}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="menu-toggle"
            data-interface-sound
            onClick={() => setMenuOpen((open) => !open)}
            ref={menuButtonRef}
            type="button"
          >
            {menuOpen ? (
              <X aria-hidden="true" size={21} strokeWidth={1.5} />
            ) : (
              <Menu aria-hidden="true" size={21} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <MotionConfig reducedMotion="user">
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              animate={{ opacity: 1, y: 0 }}
              aria-label="Mobile navigation"
              className="mobile-nav"
              exit={{ opacity: 0, y: -8 }}
              id="mobile-navigation"
              initial={{ opacity: 0, y: -8 }}
              transition={{
                duration: motionTokens.duration.fast,
                ease: motionTokens.easing.motion,
              }}
            >
              {navigation.map((item, index) => {
                const current = isCurrentRoute(pathname, item.href);
                return (
                  <Link
                    aria-current={current ? "page" : undefined}
                    className={`mobile-nav__link${current ? " is-current" : ""}`}
                    data-interface-sound
                    href={item.href}
                    key={item.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="mobile-nav__index">0{index + 1}</span>
                    {item.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mobile-nav__icon"
                      size={18}
                      strokeWidth={1.5}
                    />
                  </Link>
                );
              })}
              <Link
                className="mobile-nav__resume"
                data-interface-sound
                href="/resume"
                onClick={() => setMenuOpen(false)}
              >
                View resume
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </MotionConfig>
    </header>
  );
}
