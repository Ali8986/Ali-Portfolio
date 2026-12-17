import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionTokens } from "@/lib/motion/tokens";
import { prefersReducedMotion } from "@/lib/motion/preferences";

type ScopedContextOptions = {
  scrollTrigger?: boolean;
};

type RevealOptions = {
  distance?: number;
  duration?: number;
  ease?: string;
  start?: string;
  once?: boolean;
};

type StaggerRevealOptions = {
  distance?: number;
  duration?: number;
  ease?: string;
  delay?: number;
  stagger?: number;
  fromOpacity?: number;
};

let scrollTriggerRegistered = false;

function registerScrollTrigger() {
  if (scrollTriggerRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  scrollTriggerRegistered = true;
}

export function createGsapContext(
  scope: Element,
  setup: () => void,
  options: ScopedContextOptions = {},
) {
  if (prefersReducedMotion()) return null;
  if (options.scrollTrigger) registerScrollTrigger();

  return gsap.context(setup, scope);
}

export function createGsapTimeline(
  scope: Element,
  setup: (timeline: ReturnType<typeof gsap.timeline>) => void,
) {
  return createGsapContext(scope, () => {
    setup(gsap.timeline());
  });
}

export function createScrollReveal(
  element: Element,
  options: RevealOptions = {},
) {
  const {
    distance = motionTokens.reveal.distance,
    duration = motionTokens.scroll.revealDuration,
    ease = motionTokens.easing.gsap,
    start = motionTokens.scroll.start,
    once = motionTokens.scroll.once,
  } = options;

  return createGsapContext(
    element,
    () => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: distance },
        {
          autoAlpha: 1,
          duration,
          ease,
          scrollTrigger: {
            once,
            start,
            trigger: element,
          },
          y: 0,
        },
      );
    },
    { scrollTrigger: true },
  );
}

export function createStaggerReveal(
  scope: Element,
  targets: string,
  options: StaggerRevealOptions = {},
) {
  const {
    distance = motionTokens.reveal.distance,
    duration = motionTokens.duration.slow,
    ease = motionTokens.easing.gsap,
    delay = 0,
    stagger = motionTokens.reveal.stagger.standard,
    fromOpacity = 0,
  } = options;

  return createGsapContext(scope, () => {
    gsap.fromTo(
      targets,
      { autoAlpha: fromOpacity, y: distance },
      {
        autoAlpha: 1,
        delay,
        duration,
        ease,
        stagger,
        y: 0,
      },
    );
  });
}

export function createImageReveal(
  image: Element,
  options: Omit<RevealOptions, "distance"> = {},
) {
  const {
    duration = motionTokens.image.duration,
    ease = motionTokens.easing.gsap,
    start = motionTokens.scroll.start,
    once = motionTokens.scroll.once,
  } = options;

  return createGsapContext(
    image,
    () => {
      gsap.fromTo(
        image,
        { clipPath: motionTokens.image.fromClipPath },
        {
          clipPath: motionTokens.image.toClipPath,
          duration,
          ease,
          scrollTrigger: {
            once,
            start,
            trigger: image,
          },
        },
      );
    },
    { scrollTrigger: true },
  );
}
