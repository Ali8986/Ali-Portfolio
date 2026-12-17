"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { createGsapContext } from "@/lib/motion/gsap";
import { motionTokens } from "@/lib/motion/tokens";

type HomeScrollStoryProps = {
  children: ReactNode;
};

function revealOnEnter(
  root: HTMLElement,
  trigger: Element | null,
  selector: string,
  distance: number,
) {
  const targets = root.querySelectorAll(selector);
  if (!trigger || targets.length === 0) return;

  gsap.fromTo(
    targets,
    { autoAlpha: 0.35, y: distance },
    {
      autoAlpha: 1,
      duration: motionTokens.duration.slow,
      ease: motionTokens.easing.gsap,
      stagger: motionTokens.reveal.stagger.standard,
      y: 0,
      scrollTrigger: {
        once: true,
        start: motionTokens.scroll.start,
        trigger,
      },
    },
  );
}

export function HomeScrollStory({ children }: HomeScrollStoryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const progress = progressRef.current;
    if (!root || !progress) return;

    let media: ReturnType<typeof gsap.matchMedia> | undefined;
    const context = createGsapContext(
      root,
      () => {
        gsap.fromTo(
          progress,
          { scaleX: 0 },
          {
            ease: "none",
            scaleX: 1,
            scrollTrigger: {
              end: "max",
              scrub: true,
              start: "top top",
              trigger: root,
            },
          },
        );

        media = gsap.matchMedia(root);
        media.add(
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          () => {
            const intro = root.querySelector(".intro-section");
            const introLabel = root.querySelector(".intro-section__label");
            const introTitle = root.querySelector(".intro-section__title");
            const introAside = root.querySelector(".intro-section__aside");

            if (intro && introLabel && introTitle && introAside) {
              gsap
                .timeline({
                  scrollTrigger: {
                    end: motionTokens.storytelling.identityEnd,
                    scrub: motionTokens.storytelling.desktopScrub,
                    start: motionTokens.storytelling.identityStart,
                    trigger: intro,
                  },
                })
                .fromTo(
                  introLabel,
                  { autoAlpha: 0.55, y: 24 },
                  { autoAlpha: 1, duration: 1, ease: "none", y: 0 },
                  0,
                )
                .fromTo(
                  introTitle,
                  { autoAlpha: 0.62, scale: 0.96, yPercent: 7 },
                  {
                    autoAlpha: 1,
                    duration: 1,
                    ease: "none",
                    scale: 1,
                    yPercent: 0,
                  },
                  0.08,
                )
                .fromTo(
                  introAside,
                  { autoAlpha: 0.6, x: 24 },
                  { autoAlpha: 1, duration: 0.8, ease: "none", x: 0 },
                  0.22,
                );
            }

            revealOnEnter(
              root,
              root.querySelector(".capabilities-section"),
              ".capabilities-section__heading h2, .capability-list__row",
              motionTokens.reveal.largeDistance,
            );
            revealOnEnter(
              root,
              root.querySelector(".playground-section"),
              ".playground-section__heading, .playground__controls",
              motionTokens.reveal.distance,
            );

            const waveform = root.querySelector(".playground__waveform");
            const playground = root.querySelector(".playground-section");
            if (waveform && playground) {
              gsap.fromTo(
                waveform,
                { clipPath: motionTokens.image.fromClipPath },
                {
                  clipPath: motionTokens.image.toClipPath,
                  duration: motionTokens.image.duration,
                  ease: motionTokens.easing.gsap,
                  scrollTrigger: {
                    once: true,
                    start: motionTokens.scroll.start,
                    trigger: playground,
                  },
                },
              );
            }

            const threshold = root.querySelector(".work-threshold");
            const work = root.querySelector(".home-work-section--professional");
            if (threshold && work) {
              gsap.fromTo(
                threshold,
                { scaleX: 0 },
                {
                  duration: motionTokens.duration.cinematic,
                  ease: motionTokens.easing.gsap,
                  scaleX: 1,
                  transformOrigin: "left center",
                  scrollTrigger: {
                    once: true,
                    start: motionTokens.storytelling.workTransitionStart,
                    trigger: work,
                  },
                },
              );
            }
          },
        );

        media.add(
          "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          () => {
            revealOnEnter(
              root,
              root.querySelector(".intro-section"),
              ".intro-section__label, .intro-section__title, .intro-section__aside",
              motionTokens.reveal.distance,
            );
            revealOnEnter(
              root,
              root.querySelector(".capabilities-section"),
              ".capabilities-section__heading h2, .capability-list__row",
              motionTokens.reveal.distance,
            );
            revealOnEnter(
              root,
              root.querySelector(".playground-section"),
              ".playground-section__heading, .playground__controls",
              motionTokens.reveal.distance / 2,
            );

            const threshold = root.querySelector(".work-threshold");
            const work = root.querySelector(".home-work-section--professional");
            if (threshold && work) {
              gsap.fromTo(
                threshold,
                { scaleX: 0 },
                {
                  duration: motionTokens.duration.normal,
                  ease: motionTokens.easing.gsap,
                  scaleX: 1,
                  transformOrigin: "left center",
                  scrollTrigger: {
                    once: true,
                    start: motionTokens.storytelling.workTransitionStart,
                    trigger: work,
                  },
                },
              );
            }
          },
        );
      },
      { scrollTrigger: true },
    );

    return () => {
      media?.revert();
      context?.revert();
    };
  }, []);

  return (
    <div className="home-story" ref={rootRef}>
      {children}
      <span
        aria-hidden="true"
        className="home-scroll-progress"
        ref={progressRef}
      />
    </div>
  );
}
