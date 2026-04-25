"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github, Twitter, Instagram, Mail,
  ArrowRight, ArrowUpRight, Activity,
  Zap, Code2, Sparkles, ExternalLink,
  ChevronDown,
} from "lucide-react";
import dynamic from "next/dynamic";
import Navigation from "@/components/Navigation";

// Lazy-load heavy 3D component
const ThreeCanvas = dynamic(() => import("@/components/ThreeCanvas"), { ssr: false });
const VideoScroll = dynamic(() => import("@/components/VideoScroll"), { ssr: false });

/* ── DATA ───────────────────────────────────────────────────────────────────── */
const SKILLS = [
  "Midjourney", "Stable Diffusion", "ComfyUI", "Runway Gen-3",
  "Sora", "ElevenLabs", "LoRA Training", "ControlNet",
  "Three.js", "WebGL", "React", "Next.js",
  "GSAP", "Framer Motion", "Figma", "Blender",
  "Python", "AI Automation", "Prompt Engineering", "Creative Direction",
];

const PROJECTS = [
  {
    num: "01",
    title: "NEURAL DREAMS",
    category: "Generative Art",
    year: "2025",
    desc: "Exploring the subconscious of algorithms. A series of 200 generative images born from model hallucinations and intentional glitch injection.",
    tags: ["Midjourney", "ComfyUI", "LoRA"],
    color: "#3b6eff",
    height: "h-[600px]",
  },
  {
    num: "02",
    title: "QUANTUM UI",
    category: "Interface Design",
    year: "2025",
    desc: "Next-generation spatial control systems that break traditional UX patterns — designed for a fictional AI OS interface.",
    tags: ["Figma", "Framer", "Three.js"],
    color: "#a855f7",
    height: "h-[440px]",
  },
  {
    num: "03",
    title: "SYNTHETIC VOICES",
    category: "Audio AI",
    year: "2024",
    desc: "Sonic landscapes architected using state-of-the-art voice synthesis models. 12 original AI-generated music pieces.",
    tags: ["ElevenLabs", "Suno", "Ableton"],
    color: "#06b6d4",
    height: "h-[500px]",
  },
  {
    num: "04",
    title: "AETHER CORE",
    category: "WebGL / 3D",
    year: "2024",
    desc: "Interactive 3D experience that visualizes the generative process in real-time. Built in Three.js with scroll-driven narrative.",
    tags: ["Three.js", "GSAP", "WebGL"],
    color: "#f97316",
    height: "h-[680px]",
  },
];

const PROCESS_STEPS = [
  { n: "01", title: "Chaos Input",      desc: "Raw data, broken prompts, noise — I start with intentional entropy to find unexpected patterns." },
  { n: "02", title: "Neural Filter",    desc: "Running through multiple AI models simultaneously, cross-referencing outputs for the unexpected intersection." },
  { n: "03", title: "Artifact Mining",  desc: "Identifying which errors and hallucinations are actually creative gold. Not all noise is equal." },
  { n: "04", title: "Rigorous Editing", desc: "The hyper-minimalist phase. Removing 90% of output. Only the pure signal survives." },
];

/* ── COMPONENT ──────────────────────────────────────────────────────────────── */
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroOpacity  = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY        = useTransform(scrollYProgress, [0, 0.12], [0, -60]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Stagger reveal for section elements
    document.querySelectorAll(".reveal-up").forEach((el) => {
      gsap.fromTo(el,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );
    });

    // Horizontal marquee pause on hover
    const track = document.querySelector(".marquee-track") as HTMLElement;
    if (track) {
      track.addEventListener("mouseenter", () => {
        track.style.animationPlayState = "paused";
      });
      track.addEventListener("mouseleave", () => {
        track.style.animationPlayState = "running";
      });
    }

    // Custom cursor
    const dot  = document.querySelector(".cursor-dot")  as HTMLElement;
    const ring = document.querySelector(".cursor-ring") as HTMLElement;
    let mx = 0, my = 0, rx = 0, ry = 0;
    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    document.addEventListener("mousemove", onMove);
    const animateCursor = () => {
      if (dot)  { dot.style.left  = mx + "px"; dot.style.top  = my + "px"; }
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ring) { ring.style.left = rx + "px"; ring.style.top = ry + "px"; }
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Ring hover effect
    document.querySelectorAll("a, button, .glass-card, .project-card").forEach(el => {
      el.addEventListener("mouseenter", () => ring?.classList.add("hovered"));
      el.addEventListener("mouseleave", () => ring?.classList.remove("hovered"));
    });

    return () => {
      document.removeEventListener("mousemove", onMove);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      {/* ── Noise & Cursor overlays ── */}
      <div className="noise-overlay" aria-hidden />
      <div className="cursor-dot"  aria-hidden />
      <div className="cursor-ring" aria-hidden />

      <main className="relative" ref={containerRef}>
        <VideoScroll />
        <ThreeCanvas />
        <Navigation />

        <div className="relative z-10">

          {/* ════════════════ HERO ════════════════ */}
          <section id="hero" className="min-h-screen flex flex-col justify-center px-6 md:px-20 lg:px-32 pt-28">
            <motion.div style={{ opacity: heroOpacity, y: heroY }}>

              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-3 mb-10"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
                  Available for projects — 2026
                </span>
              </motion.div>

              {/* Giant headline */}
              <h1 className="font-[family-name:var(--font-display)] text-[clamp(3.5rem,10vw,9rem)] font-bold leading-[0.88] tracking-tighter text-white mb-10">
                {["TURNING", "NOISE", "INTO", "MEANING."].map((word, i) => (
                  <motion.span
                    key={word}
                    className={`block overflow-hidden ${i === 1 ? "gradient-text" : ""}`}
                    initial={{ y: 120, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.1, delay: 0.3 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              {/* Sub copy + CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.9 }}
                className="flex flex-col md:flex-row items-start md:items-end gap-8 max-w-4xl"
              >
                <p className="text-base md:text-lg text-white/50 leading-relaxed max-w-sm font-light">
                  AI creator & visual experience engineer. I work where generative art meets brutalist UI. 3+ years deep in neural networks.
                </p>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <a href="#work"    className="btn-glow">View Work <ArrowRight size={14} /></a>
                  <a href="#contact" className="btn-ghost">Let&apos;s Talk</a>
                </div>
              </motion.div>

              {/* Scroll hint */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/20">scroll</span>
                <ChevronDown size={16} className="text-white/20 animate-bounce" />
              </motion.div>
            </motion.div>
          </section>

          {/* ════════════════ MARQUEE ════════════════ */}
          <section className="py-12 border-y border-white/5 overflow-hidden">
            <div className="flex">
              <div className="marquee-track">
                {[...SKILLS, ...SKILLS].map((s, i) => (
                  <span key={i} className="flex items-center gap-4 font-[family-name:var(--font-display)] text-lg font-semibold uppercase tracking-widest text-white/20">
                    {s}
                    <span className="text-[var(--accent)] text-xl">✦</span>
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* ════════════════ PHILOSOPHY ════════════════ */}
          <section id="philosophy" className="min-h-screen py-32 px-6 md:px-20 lg:px-32 grid-bg">
            <div className="max-w-5xl ml-auto">
              <div className="section-label mb-8 reveal-up">02 / Philosophy</div>

              <h2
                className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,6vw,6rem)] font-bold uppercase text-white leading-none mb-16 reveal-up glitch"
                data-text="Controlled Chaos + Rigorous Editing"
              >
                Controlled Chaos +<br />Rigorous Editing
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-20">
                <div className="glass-card reveal-up">
                  <p className="text-base md:text-lg text-white/70 leading-relaxed font-light mb-6">
                    I don&apos;t just use AI tools — I explore their limits. Every glitch, artifact, and model hallucination becomes material for creativity.
                  </p>
                  <p className="text-sm text-white/40 leading-relaxed">
                    I work at the intersection of generative art, UI/UX, and immersive 3D. The result is visual systems that are both functional and provocative.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 reveal-up">
                  {[
                    { val: "3+",  label: "Years Deep", icon: Activity },
                    { val: "50+", label: "Artifacts Created", icon: Sparkles },
                    { val: "∞",   label: "Iterations", icon: Zap },
                    { val: "01",  label: "Vision", icon: Code2 },
                  ].map((stat, i) => (
                    <div key={i} className="glass-card flex flex-col justify-between aspect-square p-5">
                      <stat.icon size={20} className="text-[var(--accent)]" strokeWidth={1.5} />
                      <div>
                        <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-white mb-1">{stat.val}</div>
                        <div className="text-[10px] uppercase tracking-widest text-white/30">{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process steps */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PROCESS_STEPS.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.7 }}
                    className="glass-card group"
                  >
                    <div className="font-mono text-[11px] text-[var(--accent)] mb-4 tracking-widest">{step.n}</div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white mb-3 group-hover:text-[var(--accent)] transition-colors uppercase">
                      {step.title}
                    </h3>
                    <p className="text-xs text-white/40 leading-relaxed">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ════════════════ SKILLS ════════════════ */}
          <section id="skills" className="py-32 px-6 md:px-20 lg:px-32">
            <div className="section-label mb-12 reveal-up">03 / Capabilities</div>

            <div className="flex flex-wrap gap-3 reveal-up">
              {SKILLS.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03, duration: 0.4 }}
                  className="skill-pill cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            {/* Animated border feature card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-16 animated-border rounded-3xl p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <div className="font-mono text-[11px] text-[var(--accent)] uppercase tracking-widest mb-3">Core Expertise</div>
                  <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-white uppercase">
                    Generative AI<br />Creative Direction
                  </h3>
                </div>
                <p className="text-sm text-white/50 max-w-xs leading-relaxed md:text-right">
                  Translating complex AI capabilities into human-centered visual narratives. The technical and the poetic — simultaneously.
                </p>
              </div>
            </motion.div>
          </section>

          {/* ════════════════ WORK ════════════════ */}
          <section id="work" className="py-32 px-6 md:px-20 lg:px-32">
            <div className="flex items-end justify-between mb-16">
              <div>
                <div className="section-label mb-6 reveal-up">04 / Selected Work</div>
                <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,6vw,6rem)] font-bold uppercase text-white leading-none reveal-up">
                  Digital<br />Artifacts
                </h2>
              </div>
              <a href="#contact" className="hidden md:flex btn-ghost items-center gap-2 reveal-up">
                All Projects <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {PROJECTS.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: (i % 2) * 0.15 }}
                  className={`project-card ${p.height} ${i % 2 === 1 ? "md:mt-20" : ""}`}
                >
                  {/* Background gradient */}
                  <div
                    className="absolute inset-0 opacity-[0.07] transition-opacity duration-700 group-hover:opacity-15"
                    style={{ background: `radial-gradient(ellipse at 30% 50%, ${p.color}88, transparent 70%)` }}
                  />

                  {/* Noise texture */}
                  <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
                  />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-between p-8">
                    {/* Top */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em]">{p.num}</span>
                        <span
                          className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white border"
                          style={{ borderColor: p.color + "44", background: p.color + "18" }}
                        >
                          {p.category}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-white/30">{p.year}</span>
                    </div>

                    {/* Bottom */}
                    <div>
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-5">
                        {p.tags.map(tag => (
                          <span key={tag} className="skill-pill text-[9px]">{tag}</span>
                        ))}
                      </div>

                      <h3
                        className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-white mb-4 uppercase transition-colors duration-500 group-hover:text-[var(--accent)]"
                      >
                        {p.title}
                      </h3>

                      <p className="text-xs text-white/40 leading-relaxed max-w-sm mb-6">
                        {p.desc}
                      </p>

                      <button className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors group/btn">
                        <span>View Project</span>
                        <ExternalLink size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ════════════════ CONTACT ════════════════ */}
          <section id="contact" className="min-h-[90vh] flex flex-col justify-center items-center px-6 text-center py-32 relative overflow-hidden">
            {/* Ambient glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
                style={{ background: "radial-gradient(ellipse, rgba(59,110,255,0.12) 0%, transparent 70%)" }}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative z-10 w-full max-w-4xl"
            >
              <div className="section-label justify-center mb-10">05 / Contact</div>

              <h2 className="font-[family-name:var(--font-display)] text-[clamp(3rem,10vw,8rem)] font-bold text-white uppercase leading-none mb-6 hover:gradient-text transition-all duration-700 cursor-default">
                LET&apos;S BUILD<br />REALITY.
              </h2>

              <p className="text-white/40 text-base mb-14 max-w-md mx-auto leading-relaxed">
                Have a project in mind? I&apos;m open to select collaborations. Let&apos;s create something that hasn&apos;t existed before.
              </p>

              <a
                href="mailto:hello@aether.ai"
                className="inline-flex items-center gap-4 glass-card px-10 py-5 rounded-full mb-16 group hover:border-[var(--accent)] transition-all duration-500"
              >
                <Mail size={20} strokeWidth={1.5} className="text-[var(--accent)] group-hover:scale-110 transition-transform" />
                <span className="font-[family-name:var(--font-display)] text-lg md:text-2xl font-semibold text-white/80 group-hover:text-white transition-colors uppercase tracking-wide">
                  hello@aether.ai
                </span>
                <ArrowUpRight size={18} className="text-white/30 group-hover:text-[var(--accent)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>

              <div className="flex justify-center gap-6 flex-wrap">
                {[
                  { icon: Github,    label: "Github",    href: "#" },
                  { icon: Twitter,   label: "Twitter",   href: "#" },
                  { icon: Instagram, label: "Instagram", href: "#" },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors group"
                  >
                    <Icon size={15} strokeWidth={1.5} className="group-hover:-translate-y-0.5 transition-transform" />
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Footer */}
            <div className="absolute bottom-8 left-0 right-0 flex justify-between items-center px-6 md:px-20">
              <span className="font-mono text-[10px] text-white/15 uppercase tracking-widest">© 2026 AETHER</span>
              <span className="font-mono text-[10px] text-white/15 uppercase tracking-widest">Digital Cortex</span>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
