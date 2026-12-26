"use client";
import { useEffect, useRef } from "react";

// React Bits "Target Cursor" style: spinning reticle, brackets lock onto targets.
export default function TargetCursor() {
  const wrapRef = useRef(null);
  const cornersRef = useRef([]);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const wrap = wrapRef.current;
    let mx = innerWidth / 2, my = innerHeight / 2, x = mx, y = my;
    let target = null, raf;
    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      const el = e.target.closest("a, button, [data-cursor-target]");
      target = el;
    };
    const loop = () => {
      x += (mx - x) * 0.22; y += (my - y) * 0.22;
      wrap.style.transform = `translate(${x}px, ${y}px)`;
      const corners = cornersRef.current;
      if (target) {
        const r = target.getBoundingClientRect();
        const pad = 8;
        const pts = [
          [r.left - pad - x, r.top - pad - y],
          [r.right + pad - x, r.top - pad - y],
          [r.right + pad - x, r.bottom + pad - y],
          [r.left - pad - x, r.bottom + pad - y],
        ];
        corners.forEach((c, i) => {
          if (c) c.style.transform = `translate(${pts[i][0]}px, ${pts[i][1]}px) rotate(${i * 90}deg)`;
        });
        wrap.classList.add("locked");
      } else {
        corners.forEach((c, i) => {
          if (c) c.style.transform = `translate(${[-26, 26, 26, -26][i]}px, ${[-26, -26, 26, 26][i]}px) rotate(${i * 90}deg)`;
        });
        wrap.classList.remove("locked");
      }
      raf = requestAnimationFrame(loop);
    };
    addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={wrapRef} className="target-cursor" aria-hidden="true">
      <div className="tc-dot" />
      <div className="tc-ring" />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} ref={(el) => (cornersRef.current[i] = el)} className="tc-corner" />
      ))}
    </div>
  );
}
