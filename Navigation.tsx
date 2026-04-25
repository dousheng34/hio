"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Home, User, Briefcase, Mail, Layers, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#hero",       label: "Index",    icon: Home },
  { href: "#philosophy", label: "Concept",  icon: User },
  { href: "#skills",     label: "Skills",   icon: Layers },
  { href: "#work",       label: "Work",     icon: Briefcase },
  { href: "#contact",    label: "Contact",  icon: Mail },
];

export default function Navigation() {
  const [active, setActive]       = useState("#hero");
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [time, setTime]           = useState("");

  // Live time display
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Scroll-based section detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = NAV_ITEMS.map(n => n.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          setActive("#" + id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── TOP BAR ─────────────────────────────────────────────────── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-500 ${
          scrolled
            ? "glass border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <a href="#hero" className="group flex items-center gap-3">
          <div className="relative w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center overflow-hidden group-hover:border-[var(--accent)] transition-colors duration-300">
            <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--accent)]">A</span>
            <div className="absolute inset-0 bg-[var(--accent)] opacity-0 group-hover:opacity-10 transition-opacity" />
          </div>
          <span className="hidden md:block font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.2em] text-white/70 group-hover:text-white transition-colors uppercase">
            AETHER
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 glass px-3 py-2 rounded-2xl">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-xl text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                  isActive ? "text-white" : "text-white/40 hover:text-white/80"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[var(--accent)] rounded-xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <span className="hidden md:block font-mono text-[11px] text-white/30 tracking-widest">
            {time}
          </span>
          <a
            href="#contact"
            className="hidden md:inline-flex btn-glow text-[11px] px-5 py-2.5"
          >
            Let&apos;s Talk
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 glass rounded-xl flex items-center justify-center text-white/70 hover:text-white transition-colors"
          >
            {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </motion.header>

      {/* ── MOBILE MENU ────────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-40 mx-4 glass rounded-2xl p-4 md:hidden"
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-widest transition-colors ${
                  active === item.href
                    ? "bg-[var(--accent)] text-white"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon size={16} strokeWidth={1.5} />
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── SCROLL PROGRESS LINE ───────────────────────────────────── */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] z-[100] origin-left"
        style={{ scaleX: 0 }}
        id="scroll-progress"
      />
    </>
  );
}
