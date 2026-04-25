"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function VideoScroll() {
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const progressRef  = useRef(0);
  const rafRef       = useRef<number | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const canvas = canvasRef.current;
    const ctx    = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    /* ── Resize ── */
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      render(progressRef.current);
    };
    resize();
    window.addEventListener("resize", resize);

    /* ── Particle system ── */
    const PARTICLE_COUNT = 120;
    type Particle = {
      x: number; y: number;
      vx: number; vy: number;
      r: number; alpha: number;
      hue: number;
    };
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x:     Math.random() * window.innerWidth,
      y:     Math.random() * window.innerHeight,
      vx:    (Math.random() - 0.5) * 0.4,
      vy:    (Math.random() - 0.5) * 0.4,
      r:     Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.05,
      hue:   210 + Math.random() * 60, // blue-purple range
    }));

    /* ── Grid lines ── */
    function drawGrid(progress: number, w: number, h: number) {
      const cols = 16, rows = 10;
      const cw   = w / cols;
      const rh   = h / rows;
      ctx!.strokeStyle = `rgba(59,110,255,${0.03 + progress * 0.05})`;
      ctx!.lineWidth   = 0.5;

      for (let i = 0; i <= cols; i++) {
        ctx!.beginPath();
        ctx!.moveTo(i * cw, 0);
        ctx!.lineTo(i * cw + progress * 20, h);
        ctx!.stroke();
      }
      for (let j = 0; j <= rows; j++) {
        ctx!.beginPath();
        ctx!.moveTo(0, j * rh);
        ctx!.lineTo(w, j * rh + progress * 15);
        ctx!.stroke();
      }
    }

    /* ── Orb ── */
    function drawOrb(progress: number, w: number, h: number) {
      const cx   = w * 0.5 + Math.sin(Date.now() * 0.0003) * 40;
      const cy   = h * 0.5 + Math.cos(Date.now() * 0.0004) * 30;
      const size = Math.min(w, h) * (0.3 + progress * 0.15);

      const grad = ctx!.createRadialGradient(cx, cy, 0, cx, cy, size);
      grad.addColorStop(0,   `rgba(59,110,255,${0.12 + progress * 0.1})`);
      grad.addColorStop(0.5, `rgba(168,85,247,${0.06 + progress * 0.05})`);
      grad.addColorStop(1,   "rgba(5,5,5,0)");
      ctx!.fillStyle = grad;
      ctx!.beginPath();
      ctx!.arc(cx, cy, size, 0, Math.PI * 2);
      ctx!.fill();
    }

    /* ── Scan line ── */
    function drawScanLine(progress: number, w: number, h: number) {
      const y = (Date.now() * 0.04 * (1 + progress)) % h;
      const g = ctx!.createLinearGradient(0, y - 40, 0, y + 40);
      g.addColorStop(0,   "rgba(59,110,255,0)");
      g.addColorStop(0.5, `rgba(59,110,255,${0.03 + progress * 0.04})`);
      g.addColorStop(1,   "rgba(59,110,255,0)");
      ctx!.fillStyle = g;
      ctx!.fillRect(0, y - 40, w, 80);
    }

    /* ── Ring ── */
    function drawRing(progress: number, w: number, h: number) {
      const cx = w / 2, cy = h / 2;
      const r  = Math.min(w, h) * (0.18 + progress * 0.08);
      ctx!.strokeStyle = `rgba(59,110,255,${0.08 + progress * 0.12})`;
      ctx!.lineWidth   = 1;
      ctx!.beginPath();
      ctx!.arc(cx, cy, r, 0, Math.PI * 2);
      ctx!.stroke();

      // Second ring (offset)
      ctx!.strokeStyle = `rgba(168,85,247,${0.05 + progress * 0.08})`;
      ctx!.beginPath();
      ctx!.arc(cx + 60 * progress, cy - 40 * progress, r * 0.6, 0, Math.PI * 2);
      ctx!.stroke();
    }

    /* ── Main render ── */
    function render(progress: number) {
      if (!canvas || !ctx) return;
      const w = canvas.width, h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Background — deep dark
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, w, h);

      // Grid
      drawGrid(progress, w, h);

      // Orb glow
      drawOrb(progress, w, h);

      // Rings
      drawRing(progress, w, h);

      // Particles
      particles.forEach(p => {
        p.x += p.vx * (1 + progress * 2);
        p.y += p.vy * (1 + progress * 2);
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        const hue = p.hue + progress * 30;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue},80%,70%,${p.alpha * (0.5 + progress * 0.5)})`;
        ctx.fill();
      });

      // Scan line
      drawScanLine(progress, w, h);
    }

    /* ── Animation loop ── */
    function loop() {
      render(progressRef.current);
      rafRef.current = requestAnimationFrame(loop);
    }
    loop();

    /* ── Scroll trigger ── */
    ScrollTrigger.create({
      trigger: document.body,
      start:   "top top",
      end:     "bottom bottom",
      scrub:   1,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        // Update scroll progress bar
        const bar = document.getElementById("scroll-progress");
        if (bar) (bar as HTMLElement).style.transform = `scaleX(${self.progress})`;
      },
    });

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ mixBlendMode: "normal" }}
      />
    </div>
  );
}
