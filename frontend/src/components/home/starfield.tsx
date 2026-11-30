"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  phase: number;
  rate: number;
  tint: "white" | "blue" | "amber";
  depth: number;
};

type StarfieldProps = {
  className?: string;
};

export function clampDpr(devicePixelRatio: number): number {
  return Math.min(2, Math.max(1, devicePixelRatio));
}

export function starCountFor(width: number, height: number): number {
  return Math.min(900, Math.max(36, Math.round((width * height) / 4200)));
}

export function createStars(seed: number, width: number, height: number): Star[] {
  let state = seed >>> 0;
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const tints: Star["tint"][] = ["white", "white", "white", "white", "blue", "amber"];

  return Array.from({ length: starCountFor(width, height) }, () => ({
    x: random() * width,
    y: random() * height,
    radius: 0.35 + random() * 1.15,
    opacity: 0.2 + random() * 0.7,
    phase: random() * Math.PI * 2,
    rate: 0.12 + random() * 0.4,
    tint: tints[Math.floor(random() * tints.length)],
    depth: 0.25 + random() * 0.75,
  }));
}

export function Starfield({ className }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const host = canvas.parentElement ?? canvas;
    const colors: Record<Star["tint"], string> = {
      white: "#e8eef8",
      blue: "#9cc8f0",
      amber: "#e8b464",
    };
    let layers: HTMLCanvasElement[] = [];
    let stars: Star[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;

    const drawLayer = (target: HTMLCanvasElement, group: Star[], time: number, animate: boolean) => {
      const layerContext = target.getContext("2d");
      if (!layerContext) return;

      layerContext.clearRect(0, 0, target.width, target.height);
      for (let index = 0; index < group.length; index += 1) {
        const star = group[index];
        const twinkles = index % 20 === 0;
        const opacity = animate && twinkles
          ? star.opacity * (0.65 + 0.35 * Math.sin(time * star.rate + star.phase))
          : star.opacity;
        layerContext.globalAlpha = opacity;
        layerContext.fillStyle = colors[star.tint];
        layerContext.beginPath();
        layerContext.arc(star.x * dpr, star.y * dpr, star.radius * dpr, 0, Math.PI * 2);
        layerContext.fill();
      }
      layerContext.globalAlpha = 1;
    };

    const draw = (time: number, animate: boolean) => {
      if (width <= 0 || height <= 0) return;
      context.clearRect(0, 0, canvas.width, canvas.height);
      const groups = [
        stars.filter((star) => star.depth < 0.5),
        stars.filter((star) => star.depth >= 0.5 && star.depth < 0.75),
        stars.filter((star) => star.depth >= 0.75),
      ];

      layers.forEach((layer, index) => {
        drawLayer(layer, groups[index], time, animate);
        const drift = animate ? Math.sin(time * 0.000035 + index) * (index + 1) * dpr : 0;
        context.drawImage(layer, drift, 0);
        if (drift > 0) context.drawImage(layer, drift - layer.width, 0);
        if (drift < 0) context.drawImage(layer, drift + layer.width, 0);
      });
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const tick = (time: number) => {
      if (!visible || document.hidden || reducedMotion.matches) {
        stop();
        return;
      }
      draw(time, true);
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      stop();
      if (reducedMotion.matches || !visible || document.hidden) {
        draw(0, false);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      dpr = clampDpr(window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      stars = createStars(713, width, height);
      layers = Array.from({ length: 3 }, () => {
        const layer = document.createElement("canvas");
        layer.width = canvas.width;
        layer.height = canvas.height;
        return layer;
      });
      start();
    };

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        start();
      }, { rootMargin: "100px" })
      : undefined;
    const resizeObserver = "ResizeObserver" in window
      ? new ResizeObserver(resize)
      : undefined;
    const onVisibilityChange = () => start();
    const onMotionChange = () => start();

    observer?.observe(host);
    resizeObserver?.observe(canvas);
    if (!resizeObserver) window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", onMotionChange);
    resize();

    return () => {
      stop();
      observer?.disconnect();
      resizeObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} data-testid="starfield" aria-hidden="true" />;
}