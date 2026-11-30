"use client";

import { useEffect } from "react";

export function TimelineFallback() {
  useEffect(() => {
    if (CSS.supports("(animation-timeline: view()) and (animation-range: entry)")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const list = document.querySelector<HTMLOListElement>("#trayectoria-timeline");
    if (!list) return;

    list.classList.add("timeline-fallback");
    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const bounds = list.getBoundingClientRect();
        const travel = bounds.height - window.innerHeight;
        const progress = travel <= 0 ? 1 : Math.min(1, Math.max(0, -bounds.top / travel));
        list.style.setProperty("--timeline-progress", String(progress));
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      list.classList.remove("timeline-fallback");
      list.style.removeProperty("--timeline-progress");
    };
  }, []);

  return null;
}