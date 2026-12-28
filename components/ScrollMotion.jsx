"use client";
import { useEffect } from "react";

// Motion-only enhancement layer: staggered reveals for elements that do not
// already use AnimatedContent (GitHub cards, contact form rows, footer),
// plus restrained scroll-linked parallax on the journey's decorative
// glow/grid. No content, layout, or styling of existing components changes.
// Content is visible by default; hidden states only apply under
// html.js-motion (set pre-paint in layout), so no-JS never hides anything.
const REVEAL_SELECTORS = [
  "#github .gh-card",
  "#contact .form-row label",
  "#contact .contact-form > label",
  "#contact .send-row",
  "#contact .cta-row a",
  "footer",
].join(",");

export default function ScrollMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.documentElement.classList.remove("js-motion");
      document.querySelectorAll(".animated-content").forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    const arm = (root = document) => {
      root.querySelectorAll(REVEAL_SELECTORS).forEach((el) => {
        if (el.classList.contains("sm-reveal")) return;
        const siblings = el.parentElement
          ? [...el.parentElement.querySelectorAll(":scope > .gh-card, :scope > label, :scope > a")]
          : [];
        const i = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = `${Math.min(i, 5) * 90}ms`;
        el.classList.add("sm-reveal");
        io.observe(el);
      });
    };
    arm();

    // GitHub cards arrive after a fetch; arm them when they appear.
    const mo = new MutationObserver(() => arm());
    mo.observe(document.body, { childList: true, subtree: true });

    // Scroll-linked depth: journey glow drifts up slowly, grid shifts less,
    // so "The ride up" gains parallax against its scrubbed scenes.
    const journey = document.querySelector(".journey");
    let raf;
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!journey) return;
      const rect = journey.getBoundingClientRect();
      const total = journey.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      journey.style.setProperty("--sm-glow-y", `${(0.5 - p) * 90}px`);
      journey.style.setProperty("--sm-grid-y", `${(0.5 - p) * 36}px`);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
