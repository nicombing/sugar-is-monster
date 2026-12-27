"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SUGAR_MONSTERS } from "@/data/monsters";
import { MonsterCard } from "./MonsterCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MonsterGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".monster-card-item", {
          opacity: 0,
          scale: 0.94,
          y: 20,
          duration: 0.45,
          stagger: { each: 0.08, from: "start" },
          ease: "back.out(1.4)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 86%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {SUGAR_MONSTERS.map((monster) => (
        <MonsterCard key={monster.id} monster={monster} />
      ))}
    </div>
  );
}
