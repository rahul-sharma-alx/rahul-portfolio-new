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
import SlingButton from "@/components/SlingButton";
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


const JOURNEY = [
  { level: "GROUND", title: "Where it starts", text: "Clean Laravel foundations — routes, Eloquent, MySQL done right.", hue: "linear-gradient(160deg,#101827,#1b2a44 60%,#24365a)" },
  { level: "LEVEL 08", title: "APIs that stay fast", text: "REST APIs with caching, pagination and response times that hold under load.", hue: "linear-gradient(160deg,#0e1a24,#12303a 60%,#175263)" },
  { level: "LEVEL 16", title: "Queues & Redis", text: "Heavy work moves to the background — jobs, retries, nothing lost.", hue: "linear-gradient(160deg,#181226,#2a1c44 60%,#3d2a63)" },
  { level: "LEVEL 24", title: "AI products", text: "PaperPilot and VoiceRx — Gemini, Groq and Whisper wired into real products.", hue: "linear-gradient(160deg,#241318,#40202a 60%,#5c2d38)" },
  { level: "LEVEL 32", title: "Automation", text: "n8n and Zapier routes that answer leads and move data by themselves.", hue: "linear-gradient(160deg,#241a0e,#40301a 60%,#5c4423)" },
  { level: "SUMMIT", title: "Let's build yours.", text: "Backend, AI and automation — one engineer, end to end.", hue: "linear-gradient(160deg,#0a0f18,#101c30 60%,#16263f)" },
];

function ScrollJourney() {
  const wrapRef = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf;
    let cur = 0;
    const loop = () => {
      const el = wrapRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const target = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1)));
        cur += (target - cur) * 0.085;
        if (Math.abs(target - cur) < 0.0005) cur = target;
        setP(cur);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const t = p * (JOURNEY.length - 1);
  const active = Math.round(t);
  return (
    <section className="journey" ref={wrapRef} aria-label="Scroll journey">
      <div className="journey-stage">
        {JOURNEY.map((scene, i) => {
          const d = t - i;
          const opacity = Math.max(0, 1 - Math.abs(d));
          const scale = 1.12 - 0.12 * Math.max(0, 1 - Math.abs(d)) + Math.max(0, d) * 0.18;
          return (
            <div key={scene.level} className="journey-layer"
              style={{ background: scene.hue, opacity, transform: `scale(${scale})`, visibility: opacity <= 0.01 ? "hidden" : "visible" }}>
              <div className="journey-grid" />
              <div className="journey-glow" />
            </div>
          );
        })}
        <div className="journey-shade" />
        <div className="journey-copy">
          <p className="journey-eyebrow">The ride up</p>
          {JOURNEY.map((scene, i) => {
            const d = t - i;
            const opacity = Math.max(0, 1 - Math.abs(d) * 1.6);
            return (
              <div key={scene.level} className="journey-scene"
                style={{ opacity, transform: `translateY(${-d * 46}px)`, filter: `blur(${Math.abs(d) * 7}px)`, visibility: opacity <= 0.01 ? "hidden" : "visible" }}>
                <h2>{scene.title}</h2>
                <p>{scene.text}</p>
              </div>
            );
          })}
        </div>
        <div className="journey-rail" aria-hidden="true">
          <span className="journey-rail-word">LEVEL</span>
          <span className="journey-rail-line"><span style={{ height: `${p * 100}%` }} /></span>
          <span className="journey-rail-dot" style={{ top: `${p * 100}%` }} />
        </div>
        <div className="journey-counter" aria-hidden="true">
          <span className="journey-counter-small">{active === JOURNEY.length - 1 ? "SUMMIT LEVEL" : "CLIMBING"}</span>
          <span className="journey-counter-big">{JOURNEY[active].level}</span>
        </div>
        <div className="journey-dashes" aria-hidden="true">
          {JOURNEY.map((scene, i) => (
            <span key={scene.level} className={i === active ? "on" : ""} />
          ))}
        </div>
        <div className="journey-trace" aria-hidden="true"
          style={{ transform: `scaleY(${Math.max(0, Math.min(1, (p - 0.86) / 0.14))})`, opacity: p > 0.86 ? 1 : 0 }} />
      </div>
    </section>
  );
}

export default function Home() {
  const [audience, setAudience] = useState("hiring");
  const [route, setRoute] = useState("n8n");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const formRef = useRef(null);

  // First visit: when the form scrolls into view, demo how to stretch the send button
  useEffect(() => {
    if (localStorage.getItem("sling-demo-seen")) return;
    const el = formRef.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setShowDemo(true);
        io.disconnect();
        setTimeout(() => {
          setShowDemo(false);
          localStorage.setItem("sling-demo-seen", "1");
        }, 7000);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const sendForm = () => {
    setShowDemo(false);
    localStorage.setItem("sling-demo-seen", "1");
    const subject = encodeURIComponent(`Portfolio message from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:rahul.sharma.alx@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };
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
          <form className="contact-form" ref={formRef} onSubmit={(e) => { e.preventDefault(); sendForm(); }}>
            <div className="form-row">
              <label>
                Your name
                <input required placeholder="Jane from Acme" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label>
                Your email
                <input required type="email" placeholder="jane@acme.com" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
            </div>
            <label>
              Message
              <textarea required rows={4} placeholder="We need a Laravel + automation build…"
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <div className="send-row">
              <div className="sling-wrap">
                {showDemo && (
                  <div className="sling-demo" aria-hidden="true">
                    <span className="sling-demo-hand">👆</span>
                    <span className="sling-demo-text">Pull me back… then release to send!</span>
                  </div>
                )}
                <SlingButton
                  onSend={sendForm}
                  padColor="#ff6b57"
                  iconColor="#1a1208"
                  accentColor="#ffb340"
                  wellColor="#141c2a"
                  bandColor="#46587a"
                  size={64}
                  ariaLabel="Send message"
                />
              </div>
              <p className="send-hint">
                {sent
                  ? "Opening your email app with the message ready — just press send there."
                  : "Drag the button back like a slingshot and release to send. A simple tap works too."}
              </p>
            </div>
          </form>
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
      <ScrollJourney />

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
          <form className="contact-form" ref={formRef} onSubmit={(e) => { e.preventDefault(); sendForm(); }}>
            <div className="form-row">
              <label>
                Your name
                <input required placeholder="Jane from Acme" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label>
                Your email
                <input required type="email" placeholder="jane@acme.com" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
            </div>
            <label>
              Message
              <textarea required rows={4} placeholder="We need a Laravel + automation build…"
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <div className="send-row">
              <div className="sling-wrap">
                {showDemo && (
                  <div className="sling-demo" aria-hidden="true">
                    <span className="sling-demo-hand">👆</span>
                    <span className="sling-demo-text">Pull me back… then release to send!</span>
                  </div>
                )}
                <SlingButton
                  onSend={sendForm}
                  padColor="#ff6b57"
                  iconColor="#1a1208"
                  accentColor="#ffb340"
                  wellColor="#141c2a"
                  bandColor="#46587a"
                  size={64}
                  ariaLabel="Send message"
                />
              </div>
              <p className="send-hint">
                {sent
                  ? "Opening your email app with the message ready — just press send there."
                  : "Drag the button back like a slingshot and release to send. A simple tap works too."}
              </p>
            </div>
          </form>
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
