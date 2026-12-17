export const motionTokens = {
  duration: {
    instant: 0.16,
    fast: 0.18,
    normal: 0.32,
    slow: 0.8,
    cinematic: 1.1,
    hover: 0.2,
    featured: 0.45,
  },
  easing: {
    css: "cubic-bezier(0.22, 1, 0.36, 1)",
    gsap: "power3.out",
    motion: "easeOut",
  },
  reveal: {
    distance: 22,
    largeDistance: 40,
    titleEntranceDuration: 0.85,
    stagger: {
      tight: 0.06,
      standard: 0.12,
      relaxed: 0.18,
    },
  },
  opening: {
    brandDuration: 0.42,
    progressDuration: 0.85,
    exitDuration: 0.65,
    exitDelay: 1.3,
    safetyDuration: 2.4,
  },
  image: {
    duration: 0.85,
    fromClipPath: "inset(0 100% 0 0)",
    toClipPath: "inset(0 0% 0 0)",
  },
  pageTransition: {
    enter: 0.35,
    exit: 0.2,
  },
  scroll: {
    start: "top 88%",
    once: true,
    scrub: false,
    pin: false,
    pinSpacing: true,
    revealDuration: 0.8,
  },
  storytelling: {
    identityStart: "top 82%",
    identityEnd: "center 48%",
    desktopScrub: 0.65,
    workTransitionStart: "top 88%",
  },
  entranceDelay: 0.16,
} as const;
