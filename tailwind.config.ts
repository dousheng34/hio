import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      /* ─── FONTS ─────────────────────────────────────────────────── */
      fontFamily: {
        mono:    ["var(--font-mono)", "JetBrains Mono", "monospace"],
        display: ["var(--font-display)", "Oswald", "sans-serif"],
        sans:    ["var(--font-mono)", "JetBrains Mono", "monospace"], // fallback
      },

      /* ─── COLORS (mapped from :root CSS vars) ───────────────────── */
      colors: {
        bg:           "var(--bg)",
        fg:           "var(--fg)",
        accent: {
          DEFAULT: "var(--accent)",
          glow:    "var(--accent-glow)",
        },
        accent2:      "var(--accent-2)",
        muted:        "var(--muted)",
        border: {
          DEFAULT: "var(--border)",
          hover:   "var(--border-hover)",
        },
        card:         "var(--card-bg)",
        glass:        "var(--glass-bg)",
      },

      /* ─── BACKGROUND IMAGES ─────────────────────────────────────── */
      backgroundImage: {
        "gradient-radial":   "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-accent":   "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
        "noise":             "var(--noise-url)",
        "grid-lines": `
          linear-gradient(rgba(59,110,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(59,110,255,0.04) 1px, transparent 1px)
        `,
      },

      /* ─── BACKGROUND SIZE ───────────────────────────────────────── */
      backgroundSize: {
        "grid": "60px 60px",
        "noise": "256px 256px",
      },

      /* ─── BOX SHADOW — neon + glass ─────────────────────────────── */
      boxShadow: {
        // Glassmorphism
        "glass-sm":   "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "glass":      "0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
        "glass-lg":   "0 16px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)",

        // Neon glow — blue accent
        "neon-sm":    "0 0 10px rgba(59,110,255,0.5)",
        "neon":       "0 0 25px rgba(59,110,255,0.5), 0 0 60px rgba(59,110,255,0.2)",
        "neon-lg":    "0 0 40px rgba(59,110,255,0.6), 0 0 80px rgba(59,110,255,0.3), 0 0 120px rgba(59,110,255,0.1)",

        // Neon glow — purple accent2
        "neon-purple-sm": "0 0 10px rgba(168,85,247,0.5)",
        "neon-purple":    "0 0 25px rgba(168,85,247,0.5), 0 0 60px rgba(168,85,247,0.2)",
        "neon-purple-lg": "0 0 40px rgba(168,85,247,0.6), 0 0 80px rgba(168,85,247,0.3)",

        // Neon glow — dual accent
        "neon-dual":  "0 0 30px rgba(59,110,255,0.4), 0 0 60px rgba(168,85,247,0.2)",

        // Card hover
        "card-hover": "0 0 60px rgba(59,110,255,0.35)",
      },

      /* ─── TEXT SHADOW (via CSS custom property trick) ───────────── */
      // Applied as utilities via the plugin below

      /* ─── BACKDROP BLUR ─────────────────────────────────────────── */
      backdropBlur: {
        xs:   "4px",
        sm:   "8px",
        md:   "16px",
        lg:   "24px",
        xl:   "40px",
        "2xl":"60px",
      },

      /* ─── BORDER RADIUS ─────────────────────────────────────────── */
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },

      /* ─── SPACING ───────────────────────────────────────────────── */
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "88": "22rem",
        "100": "25rem",
        "120": "30rem",
      },

      /* ─── TYPOGRAPHY ────────────────────────────────────────────── */
      letterSpacing: {
        "tightest": "-0.05em",
        "widest-2": "0.2em",
        "widest-3": "0.3em",
      },

      fontSize: {
        "10xl": ["10rem", { lineHeight: "1" }],
        "11xl": ["12rem", { lineHeight: "1" }],
      },

      /* ─── ANIMATIONS ────────────────────────────────────────────── */
      animation: {
        "noise-shift":   "noise-shift 0.3s steps(1) infinite",
        "marquee":       "marquee-scroll 25s linear infinite",
        "marquee-slow":  "marquee-scroll 40s linear infinite",
        "spin-border":   "spin-border 4s linear infinite",
        "float":         "float 6s ease-in-out infinite",
        "float-slow":    "float 9s ease-in-out infinite",
        "pulse-glow":    "pulse-glow 2.5s ease-in-out infinite",
        "glitch-1":      "glitch-1 3.5s infinite linear",
        "glitch-2":      "glitch-2 3.5s infinite linear",
        "loader-fill":   "loader-fill 1.8s cubic-bezier(0.77,0,0.175,1) forwards",
        "fade-up":       "fade-up 0.7s ease forwards",
        "fade-in":       "fade-in 0.5s ease forwards",
        "scale-in":      "scale-in 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards",
        "reveal-clip":   "reveal-clip 0.8s cubic-bezier(0.77,0,0.175,1) forwards",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(59,110,255,0.3)" },
          "50%":      { boxShadow: "0 0 50px rgba(59,110,255,0.7), 0 0 80px rgba(59,110,255,0.3)" },
        },
        "marquee-scroll": {
          from: { transform: "translateX(0)" },
          to:   { transform: "translateX(-50%)" },
        },
        "spin-border": {
          to: { "--border-angle": "360deg" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.85)" },
          to:   { opacity: "1", transform: "scale(1)" },
        },
        "reveal-clip": {
          from: { clipPath: "inset(0 100% 0 0)" },
          to:   { clipPath: "inset(0 0% 0 0)" },
        },
        "glitch-1": {
          "0%,85%,100%": { transform: "translateX(0)", opacity: "0" },
          "86%":  { transform: "translateX(-4px)", opacity: "1" },
          "88%":  { transform: "translateX(3px)",  opacity: "1" },
          "90%":  { transform: "translateX(-2px)", opacity: "1" },
          "92%":  { transform: "translateX(0)",   opacity: "0" },
        },
        "glitch-2": {
          "0%,85%,100%": { transform: "translateX(0)", opacity: "0" },
          "87%":  { transform: "translateX(4px)",  opacity: "1" },
          "89%":  { transform: "translateX(-3px)", opacity: "1" },
          "91%":  { transform: "translateX(2px)",  opacity: "1" },
          "93%":  { transform: "translateX(0)",    opacity: "0" },
        },
        "loader-fill": {
          to: { width: "100%" },
        },
        "noise-shift": {
          "0%":  { backgroundPosition: "0 0" },
          "25%": { backgroundPosition: "-50px -25px" },
          "50%": { backgroundPosition: "25px 50px" },
          "75%": { backgroundPosition: "-25px 75px" },
        },
      },

      /* ─── TRANSITION TIMING ─────────────────────────────────────── */
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },

  plugins: [
    /* ─── Custom utilities plugin ────────────────────────────────── */
    plugin(function ({ addUtilities, addComponents, theme }) {
      /* Text shadows */
      addUtilities({
        ".text-shadow-sm":  { textShadow: "0 2px 10px rgba(0,0,0,0.6)" },
        ".text-shadow-md":  { textShadow: "0 4px 24px rgba(0,0,0,0.8)" },
        ".text-shadow-lg":  { textShadow: "0 8px 40px rgba(0,0,0,0.9)" },
        ".glow-blue":       { textShadow: "0 0 30px rgba(59,110,255,0.7)" },
        ".glow-purple":     { textShadow: "0 0 30px rgba(168,85,247,0.7)" },
        ".glow-dual":       { textShadow: "0 0 30px rgba(59,110,255,0.5), 0 0 60px rgba(168,85,247,0.3)" },
      });

      /* Glassmorphism component classes */
      addComponents({
        ".glass-xs": {
          background: "rgba(255,255,255,0.02)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          border: "1px solid rgba(240,236,228,0.06)",
        },
        ".glass-sm": {
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(240,236,228,0.07)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        },
        ".glass-md": {
          background: "var(--glass-bg)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid var(--border)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
        },
        ".glass-lg": {
          background: "var(--card-bg)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          border: "1px solid var(--border)",
          boxShadow: "0 16px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)",
        },
        /* Neon border effect */
        ".neon-border": {
          border: "1px solid transparent",
          background: `
            linear-gradient(var(--card-bg), var(--card-bg)) padding-box,
            linear-gradient(135deg, var(--accent), var(--accent-2)) border-box
          `,
        },
        /* Gradient text */
        ".text-gradient": {
          background: "linear-gradient(135deg, #fff 0%, var(--accent) 50%, var(--accent-2) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        },
        ".text-gradient-accent": {
          background: "linear-gradient(90deg, var(--accent) 0%, var(--accent-2) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        },
      });
    }),
  ],
};

export default config;
