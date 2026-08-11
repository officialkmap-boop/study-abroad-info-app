"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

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
        const motionItems = gsap.utils.toArray<HTMLElement>(
          "[data-motion-item]",
          scope.current,
        );
        const motionAccents = gsap.utils.toArray<HTMLElement>(
          "[data-motion-accent]",
          scope.current,
        );
        const parallaxItems = gsap.utils.toArray<HTMLElement>(
          "[data-motion-parallax]",
          scope.current,
        );
        const floatItems = gsap.utils.toArray<HTMLElement>(
          "[data-motion-float]",
          scope.current,
        );

        if (motionItems.length) {
          motionItems.forEach((item, index) => {
            const isInitiallyVisible = item.getBoundingClientRect().top <= window.innerHeight * 0.92;
            gsap.fromTo(
              item,
              { autoAlpha: 0, y: 34, scale: 0.985 },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.82,
                delay: (index % 3) * 0.04,
                ease: "power3.out",
                overwrite: "auto",
                clearProps: "opacity,visibility,transform",
                scrollTrigger: isInitiallyVisible ? undefined : {
                  trigger: item,
                  start: "top 92%",
                  once: true,
                },
              },
            );
          });
        }

        if (motionAccents.length) {
          gsap.from(motionAccents, {
            scale: 0.97,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power2.out",
            clearProps: "opacity,visibility,transform",
          });
        }

        parallaxItems.forEach((item, index) => {
          gsap.fromTo(
            item,
            { y: index % 2 === 0 ? 22 : -18 },
            {
              y: index % 2 === 0 ? -34 : 28,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "clamp(top bottom)",
                end: "clamp(bottom top)",
                scrub: 0.8,
              },
            },
          );
        });

        if (floatItems.length) {
          gsap.to(floatItems, {
            y: (index) => index % 2 === 0 ? -9 : 9,
            rotation: (index) => index % 2 === 0 ? 1.2 : -1.2,
            duration: 3.6,
            stagger: 0.35,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
