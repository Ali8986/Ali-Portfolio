"use client";

import { gsap } from "gsap";
import { useEffect, useRef, type ReactNode } from "react";

type KineticTitleProps = {
  children: ReactNode;
  className?: string;
};

export function KineticTitle({ children, className }: KineticTitleProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    if (
      !title ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        title.querySelectorAll(".hero__title-line"),
        { y: 28, opacity: 0.72 },
        {
          delay: 0.16,
          duration: 0.85,
          ease: "power3.out",
          opacity: 1,
          stagger: 0.12,
          y: 0,
        },
      );
    }, title);

    return () => context.revert();
  }, []);

  return (
    <h1 className={className} id="hero-title" ref={titleRef}>
      {children}
    </h1>
  );
}
