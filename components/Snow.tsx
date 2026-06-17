"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight canvas snowfall. Fixed, full-viewport, non-interactive, and
 * sits behind page content (z-0). Respects prefers-reduced-motion.
 */
export default function Snow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvasRef.current;
    if (!node) return;
    const context = node.getContext("2d");
    if (!context) return;
    // Explicitly-typed non-null aliases so the type survives into the
    // nested animation closures below.
    const el: HTMLCanvasElement = node;
    const ctx: CanvasRenderingContext2D = context;

    let width = 0;
    let height = 0;
    let raf = 0;
    let angle = 0;

    type Flake = { x: number; y: number; r: number; speed: number; drift: number; alpha: number };
    let flakes: Flake[] = [];

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function makeFlakes() {
      const count = Math.min(160, Math.floor((width * height) / 14000));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.4 + 0.6,
        speed: Math.random() * 0.8 + 0.4,
        drift: Math.random() * 0.6 - 0.3,
        alpha: Math.random() * 0.5 + 0.4,
      }));
    }

    function resize() {
      const doc = document.documentElement;
      width = window.innerWidth || doc.clientWidth || el.clientWidth;
      height = window.innerHeight || doc.clientHeight || el.clientHeight;
      if (!width || !height) return; // layout not ready yet
      el.width = width * dpr;
      el.height = height * dpr;
      el.style.width = `${width}px`;
      el.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeFlakes();
    }

    function drawFlakes() {
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 240, 255, ${f.alpha})`;
        ctx.fill();
      }
    }

    function step() {
      ctx.clearRect(0, 0, width, height);
      angle += 0.006;
      for (const f of flakes) {
        f.y += f.speed;
        f.x += f.drift + Math.sin(angle + f.y * 0.01) * 0.4;
        if (f.y > height + 5) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        if (f.x > width + 5) f.x = -5;
        else if (f.x < -5) f.x = width + 5;
      }
      drawFlakes();
      raf = requestAnimationFrame(step);
    }

    resize();
    window.addEventListener("resize", resize);

    // Self-heal if the canvas mounts before layout has a real size.
    const ro = new ResizeObserver(() => {
      if (!width || !height) resize();
    });
    ro.observe(document.documentElement);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      ctx.clearRect(0, 0, width, height);
      drawFlakes();
    } else {
      raf = requestAnimationFrame(step);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
