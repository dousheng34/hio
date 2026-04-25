import { useEffect, useRef, useState } from "react";

/**
 * CustomCursor
 * ─────────────────────────────────────────────────────
 * Three cursor states:
 *  • default  → small blue dot + trailing ring
 *  • heading  → ring uses mix-blend-mode:difference → inverts text colour
 *  • card     → enlarged circle with "VIEW" label
 */
const CustomCursor = () => {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const stateRef = useRef("default"); // track state without re-renders

  const [state, setState] = useState("default"); // "default" | "heading" | "card"

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let rafId;

    // ── Mouse tracking ──────────────────────────────────
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };
    document.addEventListener("mousemove", onMove);

    // ── RAF loop for smooth trailing ring ───────────────
    const loop = () => {
      dot.style.left = mx + "px";
      dot.style.top  = my + "px";

      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + "px";
      ring.style.top  = ry + "px";

      rafId = requestAnimationFrame(loop);
    };
    loop();

    // ── Helper to change state ───────────────────────────
    const setS = (s) => {
      stateRef.current = s;
      setState(s);
    };

    // ── Delegate event listeners ─────────────────────────
    const onEnter = (e) => {
      const el = e.target.closest("[data-cursor]");
      if (!el) return;
      setS(el.dataset.cursor); // "heading" | "card"
    };
    const onLeave = (e) => {
      // Only reset if leaving a data-cursor element
      if (e.target.closest("[data-cursor]")) {
        setS("default");
      }
    };

    document.addEventListener("mouseover",  onEnter);
    document.addEventListener("mouseout",   onLeave);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout",  onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden
        style={{
          position: "fixed",
          zIndex: 10001,
          pointerEvents: "none",
          transform: "translate(-50%, -50%)",
          width:  state === "card"    ? "0px"  : "7px",
          height: state === "card"    ? "0px"  : "7px",
          borderRadius: "50%",
          background: "#1a5cff",
          transition: "width 0.25s, height 0.25s",
          mixBlendMode: state === "heading" ? "difference" : "multiply",
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        aria-hidden
        style={{
          position: "fixed",
          zIndex: 10000,
          pointerEvents: "none",
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          transition:
            "width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1), background 0.3s, border-color 0.3s, mix-blend-mode 0s",

          // ── Per-state styles ──
          ...(state === "default" && {
            width: "30px",
            height: "30px",
            border: "1.5px solid rgba(26,92,255,0.5)",
            background: "transparent",
            mixBlendMode: "normal",
          }),
          ...(state === "heading" && {
            width: "44px",
            height: "44px",
            border: "1.5px solid #ffffff",
            background: "#ffffff",
            mixBlendMode: "difference",
          }),
          ...(state === "card" && {
            width: "88px",
            height: "88px",
            border: "1.5px solid rgba(26,92,255,0.9)",
            background: "rgba(26,92,255,0.92)",
            mixBlendMode: "normal",
          }),
        }}
      >
        {/* "VIEW" label — only visible in card state */}
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#f0efe9",
            opacity: state === "card" ? 1 : 0,
            transition: "opacity 0.2s 0.1s",
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          VIEW
        </span>
      </div>
    </>
  );
};

export default CustomCursor;
