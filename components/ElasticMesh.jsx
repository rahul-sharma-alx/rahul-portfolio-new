"use client";
import { useEffect, useRef } from "react";

// React Bits "Elastic Mesh" style: jelly letters you can poke and drag.
export default function ElasticMesh({ text = "fast" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const letters = [...el.querySelectorAll(".em-letter")];
    const state = letters.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    let drag = -1, px = 0, py = 0, raf;
    const down = (e) => {
      const i = letters.findIndex((l) => l.contains(e.target));
      if (i >= 0) { drag = i; px = e.clientX; py = e.clientY; }
    };
    const move = (e) => {
      if (drag < 0) return;
      const s = state[drag];
      s.x += e.clientX - px; s.y += e.clientY - py;
      px = e.clientX; py = e.clientY;
      // neighbours follow with falloff
      state.forEach((o, i) => {
        if (i === drag) return;
        const f = Math.max(0, 1 - Math.abs(i - drag) * 0.45);
        o.x += (s.x * f - o.x) * 0.35; o.y += (s.y * f - o.y) * 0.35;
      });
    };
    const up = () => (drag = -1);
    const loop = () => {
      state.forEach((s, i) => {
        if (i !== drag) {
          s.vx += (-s.x * 0.14 - s.vx * 0.16);
          s.vy += (-s.y * 0.14 - s.vy * 0.16);
          s.x += s.vx; s.y += s.vy;
        }
        const stretch = 1 + Math.min(0.55, Math.hypot(s.x, s.y) / 220);
        letters[i].style.transform =
          `translate(${s.x}px, ${s.y}px) scale(${stretch}, ${2 - stretch > 0.6 ? 2 - stretch : 0.6}) rotate(${s.x * 0.06}deg)`;
      });
      raf = requestAnimationFrame(loop);
    };
    el.addEventListener("pointerdown", down);
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    raf = requestAnimationFrame(loop);
    return () => {
      el.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <span ref={ref} className="elastic-mesh" data-cursor-target title="Poke me">
      {[...text].map((ch, i) => (
        <span key={i} className="em-letter">{ch}</span>
      ))}
    </span>
  );
}
