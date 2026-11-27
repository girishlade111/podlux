"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  className = "",
}: AnimatedCounterProps) {
  const elRef = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(`${target.toLocaleString()}${suffix}`);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(`${target.toLocaleString()}${suffix}`);
      return;
    }

    const obj = { value: 0 };
    const tween = gsap.to(obj, {
      value: target,
      duration: 3,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
        once: true,
      },
      onUpdate: () => {
        const val = Math.floor(obj.value);
        setDisplay(`${val.toLocaleString()}${suffix}`);
      },
      onComplete: () => {
        setDisplay(`${target.toLocaleString()}${suffix}`);
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [target, suffix]);

  return (
    <span ref={elRef} className={`counter ${className}`}>
      {display}
    </span>
  );
}
