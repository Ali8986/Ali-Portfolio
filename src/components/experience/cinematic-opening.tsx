"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { createGsapTimeline } from "@/lib/motion/gsap";
import { prefersReducedMotion } from "@/lib/motion/preferences";
import { motionTokens } from "@/lib/motion/tokens";

const SESSION_KEY = "ali-osama-home-opening-seen";
let openingAttemptedInMemory = false;

function hasSeenOpening() {
  if (openingAttemptedInMemory) return true;

  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

function rememberOpening() {
  openingAttemptedInMemory = true;
  try {
    window.sessionStorage.setItem(SESSION_KEY, "true");
  } catch {
    // Storage can be unavailable; the page remains usable without persistence.
  }
}

export function CinematicOpening() {
  const [isVisible, setIsVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const contextRef = useRef<ReturnType<typeof createGsapTimeline>>(null);
  const finishRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    if (hasSeenOpening() || prefersReducedMotion()) return;

    let active = true;
    let safetyTimer: number | undefined;
    let animationFrame = 0;
    let context: ReturnType<typeof createGsapTimeline> = null;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };

    const skipForReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) finish();
    };

    const finish = (revertAnimation = true) => {
      if (!active) return;
      active = false;
      if (safetyTimer !== undefined) window.clearTimeout(safetyTimer);
      window.removeEventListener("keydown", onKeyDown);
      motionQuery.removeEventListener("change", skipForReducedMotion);
      if (revertAnimation) context?.revert();
      contextRef.current = null;
      setIsVisible(false);
    };

    finishRef.current = finish;
    motionQuery.addEventListener("change", skipForReducedMotion);
    window.addEventListener("keydown", onKeyDown);

    const startTimer = window.setTimeout(() => {
      rememberOpening();
      setIsVisible(true);
      safetyTimer = window.setTimeout(
        finish,
        motionTokens.opening.safetyDuration * 1000,
      );

      animationFrame = window.requestAnimationFrame(() => {
        if (!active) return;

        const overlay = overlayRef.current;
        const wordmark = wordmarkRef.current;
        const progress = progressRef.current;
        if (!overlay || !wordmark || !progress) {
          finish();
          return;
        }

        try {
          context = createGsapTimeline(overlay, (timeline) => {
            timeline
              .fromTo(
                wordmark,
                { opacity: 0, y: 12 },
                {
                  duration: motionTokens.opening.brandDuration,
                  ease: motionTokens.easing.gsap,
                  opacity: 1,
                  y: 0,
                },
                0,
              )
              .fromTo(
                progress,
                { scaleX: 0, transformOrigin: "left center" },
                {
                  duration: motionTokens.opening.progressDuration,
                  ease: motionTokens.easing.gsap,
                  scaleX: 1,
                },
                0.2,
              )
              .to(
                overlay,
                {
                  duration: motionTokens.opening.exitDuration,
                  ease: "power3.inOut",
                  yPercent: -100,
                },
                motionTokens.opening.exitDelay,
              )
              .eventCallback("onComplete", () => finish(false));
          });
          contextRef.current = context;
          if (!context) finish();
        } catch (error) {
          console.error("Could not initialize the portfolio opening animation.", error);
          finish();
        }
      });
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(startTimer);
      if (safetyTimer !== undefined) window.clearTimeout(safetyTimer);
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("keydown", onKeyDown);
      motionQuery.removeEventListener("change", skipForReducedMotion);
      context?.revert();
      contextRef.current = null;
      finishRef.current = () => undefined;
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="cinematic-opening" ref={overlayRef}>
      <div className="cinematic-opening__identity">
        <span aria-hidden="true" className="cinematic-opening__wordmark" ref={wordmarkRef}>
          ALI OSAMA
        </span>
        <span aria-hidden="true" className="cinematic-opening__descriptor">
          Digital experiences / Creative technology
        </span>
        <span
          aria-hidden="true"
          className="cinematic-opening__progress"
          ref={progressRef}
        />
      </div>
      <button
        className="cinematic-opening__skip"
        onClick={() => finishRef.current()}
        type="button"
      >
        Skip intro
        <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.6} />
      </button>
    </div>
  );
}
