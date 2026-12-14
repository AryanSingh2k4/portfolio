"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      const root = ref.current!;
      const chars = root.querySelectorAll(".letter");
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      if (chars.length)
        intro.fromTo(
          chars,
          { yPercent: 118, rotation: 8 },
          { yPercent: 0, rotation: 0, duration: 0.88, stagger: 0.046 },
          0.13,
        );
      const leads = root.querySelectorAll(".lead");
      if (leads.length)
        intro.fromTo(
          leads,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.12 },
          0.26,
        );
      const scene = root.querySelector(".scene");
      if (scene)
        gsap.to(scene, {
          yPercent: 17,
          ease: "none",
          scrollTrigger: {
            trigger: root.querySelector(".cover"),
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      root.querySelectorAll(".panel").forEach((panel, i) => {
        gsap.fromTo(
          panel,
          { y: 65, opacity: 0, rotate: i % 2 ? 1.5 : -1.5 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.85,
            ease: "power3.out",
            delay: (i % 3) * 0.06,
            scrollTrigger: { trigger: panel, start: "top 98%", once: true },
          },
        );
      });
    });
    return () => media.revert();
  }, []);
  return (
    <main ref={ref} id="main" tabIndex={-1}>
      {children}
    </main>
  );
}
