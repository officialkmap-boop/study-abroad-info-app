"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

gsap.registerPlugin(useGSAP);

type MotionRevealProps = {
  children: React.ReactNode;
  className?: string;
};

export function MotionReveal({ children, className }: MotionRevealProps) {
  const scope = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-motion-item]", {
          y: 28,
          autoAlpha: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        });

        gsap.from("[data-motion-accent]", {
          scale: 0.97,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform",
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
