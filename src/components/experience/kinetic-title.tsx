"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createGsapTimeline } from "@/lib/motion/gsap";
import { motionTokens } from "@/lib/motion/tokens";

type KineticTitleProps = {
  children: ReactNode;
  className?: string;
};

export function KineticTitle({ children, className }: KineticTitleProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const hero = title?.closest(".hero");
    if (!hero) return;

    const context = createGsapTimeline(hero, (timeline) => {
      timeline
        .fromTo(
          ".hero-visual__fallback",
          { opacity: 0.55, scale: 0.96 },
          {
            duration: motionTokens.duration.cinematic,
            ease: motionTokens.easing.gsap,
            opacity: 1,
            scale: 1,
          },
          0,
        )
        .fromTo(
          ".hero__eyebrow",
          { opacity: 0.3, y: motionTokens.reveal.distance / 2 },
          {
            duration: motionTokens.duration.normal,
            ease: motionTokens.easing.gsap,
            opacity: 1,
            y: 0,
          },
          0.04,
        )
        .fromTo(
          ".hero__title-line",
          { opacity: 0.45, y: motionTokens.reveal.distance * 1.4 },
          {
            duration: motionTokens.reveal.titleEntranceDuration,
            ease: motionTokens.easing.gsap,
            opacity: 1,
            stagger: motionTokens.reveal.stagger.standard,
            y: 0,
          },
          motionTokens.entranceDelay,
        )
        .fromTo(
          ".hero__statement",
          { opacity: 0.35, y: motionTokens.reveal.distance / 2 },
          {
            duration: motionTokens.duration.normal,
            ease: motionTokens.easing.gsap,
            opacity: 1,
            y: 0,
          },
          0.78,
        )
        .fromTo(
          ".hero__actions > *",
          { opacity: 0.35, y: motionTokens.reveal.distance / 2 },
          {
            duration: motionTokens.duration.normal,
            ease: motionTokens.easing.gsap,
            opacity: 1,
            stagger: motionTokens.reveal.stagger.tight,
            y: 0,
          },
          0.86,
        )
        .fromTo(
          ".hero__scroll",
          { opacity: 0 },
          {
            duration: motionTokens.duration.normal,
            ease: motionTokens.easing.gsap,
            opacity: 1,
          },
          1.08,
        );
    });

    return () => context?.revert();
  }, []);

  return (
    <h1 className={className} id="hero-title" ref={titleRef}>
      {children}
    </h1>
  );
}
