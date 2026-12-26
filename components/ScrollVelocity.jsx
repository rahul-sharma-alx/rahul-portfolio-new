"use client";
import { useEffect, useRef } from "react";

// React Bits "Scroll Velocity" style: marquee speed + skew react to scroll velocity.
export default function ScrollVelocity({ text = "LARAVEL · APIs · REDIS · AI · DOCKER · AWS · " }) {
  const trackRef = useRef(null);
  useEffect(() => {
    let x = 0, vel = 0, lastY = scrollY, raf;
    const onScroll = () => {
      vel = (scrollY - lastY) * 0.55;
      lastY = scrollY;
    };
    const loop = () => {
      vel *= 0.92;
      x -= 1.1 + vel;
      const w = trackRef.current.scrollWidth / 2;
      if (w > 0) x = ((x % w) + w) % w - w;
      const skew = Math.max(-14, Math.min(14, vel * 0.55));
      trackRef.current.style.transform = `translateX(${x}px) skewX(${skew}deg)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const row = text.repeat(4);
  return (
    <div className="scroll-velocity" aria-hidden="true">
      <div ref={trackRef} className="sv-track">
        <span>{row}</span><span>{row}</span>
      </div>
    </div>
  );
}
