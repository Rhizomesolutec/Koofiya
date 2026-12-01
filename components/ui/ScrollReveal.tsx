"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/utils/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** Animation style */
  variant?: "fade-up" | "fade" | "image" | "heading";
  delay?: number;
  /** Stagger child elements matching selector */
  staggerChildren?: string;
};

export function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  staggerChildren,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduce || !ref.current) return;

      const el = ref.current;

      if (staggerChildren) {
        gsap.set(el, { opacity: 1 });
        const items = el.querySelectorAll(staggerChildren);
        gsap.set(items, { opacity: 0, y: 20, force3D: true });
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          delay,
          ease: "power2.out",
          force3D: true,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
        return;
      }

      const from: gsap.TweenVars =
        variant === "fade"
          ? { opacity: 0 }
          : variant === "image"
            ? { opacity: 0, scale: 1.03, y: 16, force3D: true }
            : variant === "heading"
              ? { opacity: 0, y: 22, force3D: true }
              : { opacity: 0, y: 20, force3D: true };

      const to: gsap.TweenVars =
        variant === "fade"
          ? { opacity: 1, duration: 0.5, delay, ease: "power2.out" }
          : variant === "image"
            ? {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.65,
                delay,
                ease: "power2.out",
                force3D: true,
                clearProps: "transform",
              }
            : {
                opacity: 1,
                y: 0,
                duration: 0.55,
                delay,
                ease: "power2.out",
                force3D: true,
                clearProps: "transform",
              };

      gsap.fromTo(el, from, {
        ...to,
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      });
    },
    { dependencies: [reduce, variant, delay, staggerChildren], scope: ref },
  );

  return (
    <div
      ref={ref}
      className={className}
      style={reduce ? undefined : { opacity: 0 }}
    >
      {children}
    </div>
  );
}

/** Subtle parallax zoom on scroll for desktop feature images (disabled on touch/mobile for 60fps native scroll) */
export function ParallaxImageFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduce || !ref.current) return;
      const img = ref.current.querySelector("img");
      if (!img) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (pointer: fine)", () => {
        gsap.fromTo(
          img,
          { scale: 1.07, force3D: true },
          {
            scale: 1,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { dependencies: [reduce], scope: ref },
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
