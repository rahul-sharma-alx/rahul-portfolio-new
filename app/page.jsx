"use client";
import { useEffect, useRef, useState } from "react";
import TargetCursor from "@/components/TargetCursor";
import ElasticMesh from "@/components/ElasticMesh";
import AnimatedContent from "@/components/AnimatedContent";
import ScrollVelocity from "@/components/ScrollVelocity";
import GithubProjects from "@/components/GithubProjects";
import Lanyard from "@/components/Lanyard";
import RotatingText from "@/components/RotatingText";
import AgentRelay from "@/components/AgentRelay";
import Lenis from "lenis";
import { CARD_FRONT, CARD_BACK, BAND } from "@/components/cardImages";

const PROJECTS = [
  {
    name: "PaperPilot AI",
    tag: "Multi-tenant AI SaaS",
    desc: "AI test-paper generator for Indian teachers — CBSE, ICSE, BSEB, UP Board, RBSE, Classes 6–12. RBAC, queues and Redis under the hood.",
    points: ["Response time 450ms → 300ms", "Bug rate down 40%", "Multi-tenant with role-based access"],
  },
  {
    name: "VoiceRx India",
    tag: "Voice-first healthtech",
    desc: "Voice-to-prescription tool for Indian clinics. Doctor speaks, prescription is ready in about a minute — WhatsApp-first delivery to patients.",
    points: ["Provider-swappable AI router", "Patient-data privacy guardrails", "WhatsApp opt-in hybrid delivery"],
  },
  {
    name: "Backend Systems",
    tag: "Laravel · MySQL · Redis",
    desc: "Production backends with queues, caching, Docker and AWS — built to stay up and stay fast under real load.",
    points: ["REST APIs and background jobs", "Redis caching and rate limiting", "Docker + AWS deployments"],
  },
];

const AUTOMATION_OUTPUT = {
  n8n: {
    title: "n8n · lead-routing workflow (example)",
    flow: "Website form → AI qualifies the lead → CRM entry → WhatsApp follow-up",
    lines: [
      "▸ Webhook received        POST /lead-capture        200 OK",
      "▸ AI score                intent: high · budget: fit",
      "▸ CRM                     contact created + tagged",
      "▸ WhatsApp                template sent · delivered ✓",
      "▸ Done in 1.8s            0 manual steps",
    ],
    result: "Every lead answered in seconds, day or night — no spreadsheet, no missed follow-up.",
  },
  zapier: {
    title: "Zapier · order-to-invoice zap (example)",
    flow: "New order → invoice generated → team notified → sheet updated",
    lines: [
      "▸ Trigger                 new order #1042",
      "▸ Invoice                 PDF created + emailed ✓",
      "▸ Slack                   #orders notified",
      "▸ Google Sheets           row appended",
      "▸ Done                    4 apps, 1 zap, 0 copy-paste",
    ],
    result: "The boring admin between your apps happens by itself, every single time.",
  },
  laravel: {
    title: "Laravel queues · bulk jobs (example)",
    flow: "Campaign queued → workers process → retries on failure → report",
    lines: [
      "▸ Job dispatched          SendCampaign · queue: mail",
      "▸ Workers                 4 running · batches of 500",
      "▸ Failed jobs             auto-retry with backoff",
      "▸ Webhook                 delivery status tracked",
      "▸ Done                    user never waits on the page",
    ],
    result: "Heavy work runs in the background — fast pages, nothing lost, failures retry themselves.",
  },
};

const STACK = [
  ["Backend", ["Laravel", "PHP", "MySQL", "Redis", "REST APIs", "Queues"]],
  ["Infra", ["AWS", "Docker", "Linux", "Git", "CI basics"]],
  ["AI", ["Gemini", "Groq", "OpenRouter", "Whisper", "Prompt design"]],
  ["Automation", ["n8n", "Zapier", "Webhooks", "API integrations"]],
  ["Frontend", ["Blade", "JavaScript", "React basics", "Tailwind"]],
];

const EXPERIENCE = [
  { role: "Backend Software Engineer", org: "PicEra", when: "Jan – Jul 2026" },
  { role: "Laravel Developer", org: "Netclues", when: "Jan – Dec 2024" },
  { role: "MCA", org: "Marwadi University", when: "2022 – 2024" },
  { role: "BCA", org: "Gorakh Singh College", when: "" },
];

export default function Home() {
  const [audience, setAudience] = useState("hiring");
  const [route, setRoute] = useState("n8n");
  const heroRef = useRef(null);
  // Forward pointer events to the lanyard canvas so the card can be
  // dragged across the whole hero (overlay), without blocking links/buttons.
  // Buttery smooth scrolling (respect reduced-motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf;
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href"));
      if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -90 }); }
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("click", onClick); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const forward = (e) => {
      if (e.target.closest("a, button")) return;
      const canvas = hero.querySelector(".hero-lanyard canvas");
      if (!canvas || e.target === canvas) return;
      canvas.dispatchEvent(new PointerEvent(e.type, {
        clientX: e.clientX, clientY: e.clientY, pointerId: e.pointerId,
        pointerType: e.pointerType, button: e.button, bubbles: false,
      }));
    };
    const types = ["pointerdown", "pointermove", "pointerup", "pointercancel"];
    types.forEach((t) => hero.addEventListener(t, forward));
    return () => types.forEach((t) => hero.removeEventListener(t, forward));
  }, []);
  return (
    <main>
      <TargetCursor />
      <nav className="nav">
        <span className="logo">RS<span>.</span></span>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#github">GitHub</a>
          <a href="#stack">Stack</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="toggle" role="tablist" aria-label="Audience">
          <button className={audience === "hiring" ? "on" : ""} onClick={() => setAudience("hiring")}>Hiring</button>
          <button className={audience === "client" ? "on" : ""} onClick={() => setAudience("client")}>Client</button>
        </div>
      </nav>

      <header className="hero hero-grid" ref={heroRef}>
        <div className="hero-copy">
        <AnimatedContent variant="blur">
          <p className="kicker">Rahul Sharma · Noida, India · Immediate joiner</p>
        </AnimatedContent>
        <AnimatedContent variant="slide" delay={120}>
          <h1>
            I build backends<br />
            that stay <ElasticMesh text="fast" /><br />
            under real load.
          </h1>
        </AnimatedContent>
        <AnimatedContent variant="slide" delay={240}>
          <p className="lede">
            {audience === "hiring"
              ? "Backend software engineer (Laravel/PHP) with production SaaS experience — APIs, queues, Redis, AWS and AI integrations. Looking for a product team where culture and craft both matter."
              : "Need a Laravel backend, an AI feature, or a full SaaS MVP? I design, build and ship it — clean APIs, queues, caching and deployment included."}
          </p>
        </AnimatedContent>
        <AnimatedContent variant="slide" delay={300}>
          <p className="rotating-line">
            Specialising in{" "}
            <RotatingText
              texts={["Laravel APIs", "AI SaaS", "Queues & Redis", "WhatsApp flows", "n8n + Zapier", "Docker + AWS"]}
              effect="slide"
              direction="up"
              highlight={true}
              highlightColor="#ff6b57"
              staggerFrom="last"
              staggerDuration={0.025}
              splitLevelClassName="rotating-mask"
              rotationInterval={2200}
              pauseOnHover={true}
            />
          </p>
        </AnimatedContent>
        <AnimatedContent variant="scale" delay={360}>
          <div className="cta-row">
            <a className="cta primary" href="#contact">
              {audience === "hiring" ? "Email me about a role" : "Start a project"}
            </a>
            <a className="cta" href="https://github.com/rahul-sharma-alx" target="_blank" rel="noreferrer">GitHub</a>
            <a className="cta" href="https://linkedin.com/in/sharma-rahul-alx" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </AnimatedContent>
        <p className="hint">Psst — poke the word “fast”. It stretches. Drag the ID card, click it to flip.</p>
        </div>
        <div className="hero-lanyard"><Lanyard frontImage={CARD_FRONT} backImage={CARD_BACK} strapImage={BAND} anchor="right" size={0.45} strapLength={0.3} cardColor="#46587a" finish="glossy" /></div>
      </header>

      <ScrollVelocity />

      <section id="work" className="section">
        <AnimatedContent variant="wipe"><h2>Selected work</h2></AnimatedContent>
        <div className="cards">
          {PROJECTS.map((p, i) => (
            <AnimatedContent key={p.name} variant="tilt" delay={i * 120}>
              <article className="card">
                <p className="card-tag">{p.tag}</p>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </article>
            </AnimatedContent>
          ))}
        </div>
      </section>

      <section id="github" className="section">
        <AnimatedContent variant="wipe"><h2>From my GitHub</h2></AnimatedContent>
        <GithubProjects />
      </section>

      <section id="automation" className="section">
        <AnimatedContent variant="wipe"><h2>Automation I build</h2></AnimatedContent>
        <AnimatedContent variant="slide">
          <p className="lede">
            I wire systems together with <strong>n8n</strong> and <strong>Zapier</strong> —
            webhooks, APIs and AI steps routed to the right place. Pick a route:
          </p>
        </AnimatedContent>
        <AnimatedContent variant="scale" delay={120}>
          <div className="relay-wrap">
            <AgentRelay
              label="Router"
              value={route}
              onChange={setRoute}
              width={460}
              agents={[
                { id: "n8n", name: "n8n", task: "Self-hosted workflows", color: "#ff6b57" },
                { id: "zapier", name: "Zapier", task: "App-to-app zaps", color: "#ffb340" },
                { id: "laravel", name: "Laravel Queues", task: "Jobs, retries, webhooks", color: "#2dd4bf" },
              ]}
            />
            <div className="relay-output" key={route}>
              <div className="relay-output-head">
                <span className="relay-dot" /><span className="relay-dot" /><span className="relay-dot" />
                <span>{AUTOMATION_OUTPUT[route].title}</span>
              </div>
              <p className="relay-flow">{AUTOMATION_OUTPUT[route].flow}</p>
              <pre>{AUTOMATION_OUTPUT[route].lines.join("\n")}</pre>
              <p className="relay-result">{AUTOMATION_OUTPUT[route].result}</p>
            </div>
          </div>
        </AnimatedContent>
      </section>

      <section id="stack" className="section">
        <AnimatedContent variant="wipe"><h2>Stack</h2></AnimatedContent>
        <div className="stack-grid">
          {STACK.map(([group, items], i) => (
            <AnimatedContent key={group} variant="slide" delay={i * 100}>
              <div className="stack-group">
                <h3>{group}</h3>
                <div className="chips">{items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </section>

      <section id="experience" className="section">
        <AnimatedContent variant="wipe"><h2>Experience &amp; education</h2></AnimatedContent>
        <div className="timeline">
          {EXPERIENCE.map((e, i) => (
            <AnimatedContent key={e.role + e.org} variant="slide" delay={i * 90}>
              <div className="t-row">
                <span className="t-dot" />
                <div>
                  <strong>{e.role}</strong> · {e.org}
                  {e.when && <span className="t-when">{e.when}</span>}
                </div>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact">
        <AnimatedContent variant="blur">
          <h2>Let&apos;s talk.</h2>
          <p className="lede">
            {audience === "hiring"
              ? "I am open to backend roles (remote-friendly) and can join immediately."
              : "Tell me what you are building — I will reply with a plan and a timeline."}
          </p>
          <div className="cta-row">
            <a className="cta primary" href="mailto:rahul.sharma.alx@gmail.com">rahul.sharma.alx@gmail.com</a>
            <a className="cta" href="https://github.com/rahul-sharma-alx" target="_blank" rel="noreferrer">GitHub</a>
            <a className="cta" href="https://linkedin.com/in/sharma-rahul-alx" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </AnimatedContent>
      </section>

      <footer>Built with Next.js · Rahul Sharma · Noida, India</footer>
    </main>
  );
}
