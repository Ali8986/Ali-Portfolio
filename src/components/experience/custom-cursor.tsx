"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion/preferences";

type CursorMode = "interactive" | "text" | "default";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(min-width: 761px) and (hover: hover) and (pointer: fine)",
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateEnabled = () => {
      setEnabled(finePointer.matches && !prefersReducedMotion());
    };

    updateEnabled();
    finePointer.addEventListener("change", updateEnabled);
    reducedMotion.addEventListener("change", updateEnabled);
    window.addEventListener("resize", updateEnabled);

    return () => {
      finePointer.removeEventListener("change", updateEnabled);
      reducedMotion.removeEventListener("change", updateEnabled);
      window.removeEventListener("resize", updateEnabled);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !enabled) return;

    document.body.classList.add("has-custom-cursor");
    let frame = 0;
    let currentX = -100;
    let currentY = -100;
    let targetX = -100;
    let targetY = -100;

    const renderFrame = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      if (
        Math.abs(targetX - currentX) > 0.1 ||
        Math.abs(targetY - currentY) > 0.1
      ) {
        frame = window.requestAnimationFrame(renderFrame);
      } else {
        frame = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(renderFrame);

      const target = event.target;
      if (!(target instanceof Element)) return;

      const nextMode: CursorMode = target.closest(
        "a, button, [role='button'], [data-cursor='interactive']",
      )
        ? "interactive"
        : target.closest(
              "p, h1, h2, h3, h4, li, blockquote, label, input, textarea, [contenteditable='true']",
            )
          ? "text"
          : "default";

      setMode((currentMode) =>
        currentMode === nextMode ? currentMode : nextMode,
      );
    };

    const handlePointerLeave = () => {
      cursor.classList.add("is-outside");
    };

    const handlePointerEnter = () => {
      cursor.classList.remove("is-outside");
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    document.documentElement.addEventListener("pointerenter", handlePointerEnter);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
      document.documentElement.removeEventListener(
        "pointerenter",
        handlePointerEnter,
      );
      document.body.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  return (
    <div
      aria-hidden="true"
      className={`custom-cursor${enabled ? " is-enabled" : ""}${mode === "interactive" ? " is-interactive" : ""}${mode === "text" ? " is-text" : ""}`}
      ref={cursorRef}
    >
      <span className="custom-cursor__dot" />
      <span className="custom-cursor__ring" />
    </div>
  );
}
