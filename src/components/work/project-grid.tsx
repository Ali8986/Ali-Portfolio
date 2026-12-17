"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { createGsapContext } from "@/lib/motion/gsap";
import { motionTokens } from "@/lib/motion/tokens";

type ProjectGridProps = {
  children: ReactNode;
  className: string;
};

export function ProjectGrid({ children, className }: ProjectGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    let media: ReturnType<typeof gsap.matchMedia> | undefined;
    const context = createGsapContext(
      grid,
      () => {
        media = gsap.matchMedia(grid);
        media.add("(prefers-reduced-motion: no-preference)", () => {
          grid.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
            const imageFrame = card.querySelector(".project-artwork--image");
            const timeline = gsap.timeline({
              scrollTrigger: {
                once: true,
                start: "top 92%",
                trigger: card,
              },
            });

            timeline.fromTo(
              card,
              { autoAlpha: 0.62, y: motionTokens.reveal.distance },
              {
                autoAlpha: 1,
                duration: motionTokens.duration.slow,
                ease: motionTokens.easing.gsap,
                y: 0,
              },
            );

            if (imageFrame) {
              timeline.fromTo(
                imageFrame,
                { clipPath: motionTokens.image.fromClipPath },
                {
                  clipPath: motionTokens.image.toClipPath,
                  duration: motionTokens.image.duration,
                  ease: motionTokens.easing.gsap,
                },
                0.08,
              );
            }
          });
        });
      },
      { scrollTrigger: true },
    );

    return () => {
      media?.revert();
      context?.revert();
    };
  }, []);

  return (
    <div className={className} ref={gridRef}>
      {children}
    </div>
  );
}
