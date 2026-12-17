# Motion architecture

The portfolio uses a small shared motion layer rather than a new animation
framework. Motion values live in `src/lib/motion/tokens.ts`; matching CSS custom
properties are defined beside the design tokens in `src/app/globals.css`.
Keep those CSS duration values synchronized when editing the TypeScript tokens.

## Responsibilities

- **GSAP + ScrollTrigger:** scroll-driven sequences, reveals, pinning, and
  complex timelines. Use the scoped helpers in `src/lib/motion/gsap.ts`.
- **Motion:** navigation/menu presence and small React UI transitions. Use
  shared duration/easing tokens for timing.
- **CSS:** simple hover/focus feedback and lightweight decorative transitions.
  Use the `--motion-*` custom properties.
- **Three.js / React Three Fiber:** movement and visual behavior inside the
  existing 3D scene only.
- **Homepage opening and hero entrance:** a short, session-only brand opening
  and the coordinated hero entrance use the shared GSAP timeline helper. Keep
  the page content rendered underneath; the opening is skippable and omitted
  for reduced-motion users.
- **Homepage scroll narrative:** `HomeScrollStory` owns scoped ScrollTriggers
  for the intro, capabilities, technical playground, work threshold, and page
  progress. It uses no pinned scenes: these content and control sections read
  more naturally in document flow. Desktop gets a restrained scrubbed intro;
  narrower viewports use short, one-time reveals.
- **Project grids:** `ProjectGrid` scopes one-time card entrances to each grid.
  Keep image hover movement in CSS, use the same component on the homepage and
  work catalogue, and leave the underlying links/content usable without JS.
- **Scrolling:** native browser scrolling with CSS smooth behavior. Do not
  introduce scroll-jacking or a second scroll engine without a demonstrated
  need.

## Shared tokens

`motionTokens.duration` provides `instant`, `fast`, `normal`, `slow`, and
`cinematic` durations in seconds. Use `motionTokens.easing.gsap` for GSAP and
`motionTokens.easing.motion` for Motion. `motionTokens.reveal`,
`motionTokens.image`, `motionTokens.pageTransition`, and `motionTokens.scroll`
hold reusable distances, staggers, image timing, transition timing, and
ScrollTrigger defaults.

## GSAP lifecycle and helpers

Create animations inside `useEffect` and scope them to the owning element. Keep
the returned context and revert it during cleanup:

```tsx
useEffect(() => {
  const element = elementRef.current;
  if (!element) return;

  const context = createScrollReveal(element);
  return () => context?.revert();
}, []);
```

Available helpers:

- `createGsapContext(scope, setup, options)` creates a reduced-motion-aware,
  scoped GSAP context. Set `scrollTrigger: true` when its setup creates
  ScrollTriggers; plugin registration is centralized and performed once.
- `createGsapTimeline(scope, setup)` creates a timeline inside the same scoped,
  reduced-motion-aware context for coordinated entrance sequences.
- `createScrollReveal(element, options)` creates a one-time, transform/opacity
  reveal using shared scroll defaults.
- `createStaggerReveal(scope, selector, options)` staggers scoped elements.
- `createImageReveal(element, options)` reveals an image with a clip-path
  transition.

Always call `context.revert()` on unmount. This reverts GSAP work and associated
ScrollTriggers, making the pattern safe for App Router route changes and React
Strict Mode effect cleanup/replay. Do not create triggers from unscoped global
selectors.

## Reduced motion and responsive work

`prefersReducedMotion()` is shared by GSAP, the hero-scene eligibility check,
and custom cursor eligibility. GSAP helpers return `null` without hiding or
moving content when reduced motion is requested. Continue to keep essential
content visible before JavaScript runs. CSS provides a global reduced-motion
fallback; Motion's `MotionConfig reducedMotion="user"` remains in the mobile
navigation.

Avoid pinning or large movement on small/touch devices; check viewport and
capability before creating expensive scenes. Prefer transform and opacity,
avoid persistent `will-change`, and do not add per-frame scroll listeners.
`HomeScrollStory` uses `gsap.matchMedia()` so the desktop choreography is
removed on narrow viewports or when the user enables reduced motion. Keep
content visible in its unanimated state and scope new triggers to the story
root.

## Existing scrolling

Lenis is not installed. Native scrolling and the existing CSS smooth behavior
are sufficient for the current site. If a future milestone demonstrates a
specific need for Lenis, connect it to ScrollTrigger through GSAP's ticker,
call `ScrollTrigger.update()` from the Lenis scroll event, and remove ticker
and event subscriptions on cleanup. Reassess reduced-motion and native anchor
behavior before enabling it.
