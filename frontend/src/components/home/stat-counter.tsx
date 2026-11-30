"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyFigure } from "@/content/company";

type StatCounterProps = {
  figure: KeyFigure;
};

const numberFormat = new Intl.NumberFormat("es-ES");

export function StatCounter({ figure }: StatCounterProps) {
  const [value, setValue] = useState(figure.value);
  const elementRef = useRef<HTMLSpanElement>(null);
  const suffix = figure.suffix ?? "";
  const finalValue = `${numberFormat.format(figure.value)}${suffix}`;

  useEffect(() => {
    const element = elementRef.current;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (!element || reduceMotion || !("IntersectionObserver" in window)) return;

    let frame = 0;
    const start = (timestamp: number) => {
      const duration = 1200;
      const initialTime = timestamp;
      setValue(0);

      const update = (now: number) => {
        const progress = Math.min(1, (now - initialTime) / duration);
        const eased = 1 - (1 - progress) ** 3;
        setValue(Math.round(figure.value * eased));
        if (progress < 1) frame = window.requestAnimationFrame(update);
      };

      frame = window.requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      frame = window.requestAnimationFrame(start);
    }, { threshold: 0.4 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [figure.value]);

  return (
    <span ref={elementRef} className="stat-counter">
      <span aria-hidden="true">{numberFormat.format(value)}{suffix}</span>
      <span className="visually-hidden">{finalValue} {figure.label}</span>
    </span>
  );
}