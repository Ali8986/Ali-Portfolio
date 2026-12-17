"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createScrollReveal } from "@/lib/motion/gsap";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
};

export function ScrollReveal({ children, className }: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const context = createScrollReveal(element);

    return () => context?.revert();
  }, []);

  return (
    <div className={className} ref={elementRef}>
      {children}
    </div>
  );
}
