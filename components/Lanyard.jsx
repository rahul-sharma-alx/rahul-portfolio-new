"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./Lanyard.css";

// Lanyard (React Bits style): a hanging ID card on a strap, verlet-rope
// physics, drag / stretch / throw, click to flip. Card faces are drawn
// on canvas so no image assets are needed.
function faceTexture(back = false) {
  const c = document.createElement("canvas");
  c.width = 640; c.height = 900;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 640, 900);
  g.addColorStop(0, "#141b26"); g.addColorStop(1, "#0d1117");
  x.fillStyle = g; x.fillRect(0, 0, 640, 900);
  x.fillStyle = "#ff6b57"; x.fillRect(0, 0, 640, 14);
  x.fillStyle = "#2dd4bf"; x.fillRect(0, 886, 640, 14);
  x.textAlign = "center";
  if (!back) {
    x.fillStyle = "#2dd4bf";
    x.font = "700 34px Arial";
    x.fillText("BACKEND ENGINEER", 320, 110);
    // avatar
    const ag = x.createLinearGradient(220, 160, 420, 360);
    ag.addColorStop(0, "#ff6b57"); ag.addColorStop(1, "#ffb340");
    x.fillStyle = ag;
    x.beginPath(); x.arc(320, 280, 105, 0, 7); x.fill();
    x.fillStyle = "#1a1208";
    x.font = "800 110px Arial";
    x.fillText("RS", 320, 322);
    x.fillStyle = "#f2f5f9";
    x.font = "800 64px Arial";
    x.fillText("Rahul Sharma", 320, 500);
    x.fillStyle = "#9fb0c3";
    x.font = "400 36px Arial";
    x.fillText("Laravel · PHP · MySQL · Redis", 320, 565);
    x.fillText("AWS · Docker · AI Products", 320, 620);
    x.fillStyle = "#ffb340";
    x.font = "700 38px Arial";
    x.fillText("IMMEDIATE JOINER", 320, 720);
    x.fillStyle = "#9fb0c3";
    x.font = "400 32px Arial";
    x.fillText("Noida, India", 320, 800);
  } else {
    x.fillStyle = "#ffb340";
    x.font = "800 54px Arial";
    x.fillText("PaperPilot AI", 320, 190);
    x.fillStyle = "#9fb0c3";
    x.font = "400 36px Arial";
    x.fillText("AI test papers for", 320, 255);
    x.fillText("Indian teachers", 320, 305);
    x.fillStyle = "#2dd4bf";
    x.font = "800 54px Arial";
    x.fillText("VoiceRx India", 320, 470);
    x.fillStyle = "#9fb0c3";
    x.font = "400 36px Arial";
    x.fillText("Voice-to-prescription", 320, 535);
    x.fillText("for Indian clinics", 320, 585);
    x.fillStyle = "#f2f5f9";
    x.font = "700 34px Arial";
    x.fillText("github.com/rahul-sharma-alx", 320, 740);
    x.fillText("rahul.sharma.alx@gmail.com", 320, 800);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export default function Lanyard({ className = "", style }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    camera.position.set(0, 0, 13);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x22304a, 1.5));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-4, 6, 8); scene.add(key);
    const rim = new THREE.DirectionalLight(0x2dd4bf, 1.1);
    rim.position.set(5, -2, 5); scene.add(rim);

    // card
    const card = new THREE.Group();
    const W = 2.5, H = 3.52;
    const edge = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, 0.05),
      new THREE.MeshPhysicalMaterial({ color: 0x141b26, roughness: 0.35, clearcoat: 1 })
    );
    card.add(edge);
    const front = new THREE.Mesh(
      new THREE.PlaneGeometry(W - 0.04, H - 0.04),
      new THREE.MeshPhysicalMaterial({ map: faceTexture(false), roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 })
    );
    front.position.z = 0.028; card.add(front);
    const back = new THREE.Mesh(
      new THREE.PlaneGeometry(W - 0.04, H - 0.04),
      new THREE.MeshPhysicalMaterial({ map: faceTexture(true), roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 })
    );
    back.position.z = -0.028; back.rotation.y = Math.PI; card.add(back);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.17, 0.028, 14, 40),
      new THREE.MeshStandardMaterial({ color: 0xd9dce2, metalness: 1, roughness: 0.18 })
    );
    ring.position.y = H / 2 + 0.1; card.add(ring);
    scene.add(card);

    // strap: verlet rope from anchor to card ring
    const N = 22, SEG = 0.19;
    const anchor = new THREE.Vector3(0, 4.6, 0);
    const pts = [], prev = [];
    for (let i = 0; i < N; i++) {
      const p = new THREE.Vector3(2.6 - i * 0.12, 4.6 - i * SEG * 0.55, 0);
      pts.push(p.clone()); prev.push(p.clone());
    }
    const strapGeo = new THREE.BufferGeometry();
    strapGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3));
    const idx = [];
    for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    strapGeo.setIndex(idx);
    const strap = new THREE.Mesh(strapGeo, new THREE.MeshStandardMaterial({
      color: 0x1b2434, roughness: 0.65, side: THREE.DoubleSide,
    }));
    strap.frustumCulled = false;
    scene.add(strap);
    // strap accent stripe
    const stripeGeo = new THREE.BufferGeometry();
    stripeGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3));
    stripeGeo.setIndex(idx);
    const stripe = new THREE.Mesh(stripeGeo, new THREE.MeshBasicMaterial({ color: 0xff6b57, side: THREE.DoubleSide }));
    stripe.frustumCulled = false;
    scene.add(stripe);

    let flipTarget = 0, flipAngle = 0, flipVel = 0;
    let drag = null, press = null;
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hitP = new THREE.Vector3();
    const toRay = (e) => {
      const r = renderer.domElement.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
    };
    const down = (e) => {
      toRay(e);
      if (ray.intersectObject(card, true).length) {
        drag = true;
        press = { x: e.clientX, y: e.clientY, t: performance.now() };
        renderer.domElement.setPointerCapture?.(e.pointerId);
        renderer.domElement.style.cursor = "grabbing";
        e.preventDefault();
      }
    };
    const move = (e) => {
      toRay(e);
      if (drag) {
        if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 7) press = null;
        if (ray.ray.intersectPlane(dragPlane, hitP)) {
          // pull the rope end (card ring) toward pointer
          const end = pts[N - 1];
          prev[N - 1].copy(end);
          end.lerp(new THREE.Vector3(hitP.x, hitP.y + H / 2 + 0.1, 0), 0.55);
        }
      } else if (e.pointerType !== "touch") {
        renderer.domElement.style.cursor =
          ray.intersectObject(card, true).length ? "grab" : "";
      }
    };
    const up = (e) => {
      if (!drag) return;
      drag = null;
      if (press && performance.now() - press.t < 450) {
        flipTarget += Math.PI;
        flipVel += 7;
      }
      press = null;
      renderer.domElement.style.cursor = "";
    };
    const cv = renderer.domElement;
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);

    const resize = () => {
      const w = Math.max(1, el.clientWidth), h = Math.max(1, el.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el); resize();

    let raf, last = performance.now(), time = 0;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(1 / 30, (now - last) / 1000);
      last = now; time += dt;
      const breeze = Math.sin(time * 0.6) * 0.55 + Math.sin(time * 1.7) * 0.2;
      // verlet integrate
      for (let i = 1; i < N; i++) {
        if (drag && i === N - 1) continue;
        const p = pts[i], pr = prev[i];
        const vx = (p.x - pr.x) * 0.985, vy = (p.y - pr.y) * 0.985, vz = (p.z - pr.z) * 0.985;
        pr.copy(p);
        p.x += vx + breeze * dt * dt * 2.2;
        p.y += vy - 14 * dt * dt;
        p.z += vz + Math.sin(time * 0.45) * dt * dt * 1.4;
      }
      pts[0].copy(anchor);
      // constraints
      for (let k = 0; k < 26; k++) {
        pts[0].copy(anchor);
        for (let i = 0; i < N - 1; i++) {
          const a = pts[i], b = pts[i + 1];
          const d = new THREE.Vector3().subVectors(b, a);
          const dist = d.length() || 1e-6;
          const diff = (dist - SEG) / dist;
          if (i === 0) b.addScaledVector(d, -diff);
          else if (drag && i + 1 === N - 1) a.addScaledVector(d, diff);
          else { a.addScaledVector(d, diff * 0.5); b.addScaledVector(d, -diff * 0.5); }
        }
      }
      // card follows rope end, swings with rope direction
      const end = pts[N - 1], before = pts[N - 4];
      const dir = new THREE.Vector3().subVectors(end, before).normalize();
      card.position.copy(end).addScaledVector(dir, H / 2 + 0.12);
      const tiltZ = Math.atan2(dir.x, -dir.y);
      // flip spring
      flipVel += ((flipTarget - flipAngle) * 26 - flipVel * 5.5) * dt;
      flipAngle += flipVel * dt;
      card.rotation.set(
        Math.sin(time * 0.9) * 0.06,
        flipAngle + Math.sin(time * 0.5) * 0.14,
        -tiltZ * 0.85
      );
      // strap ribbon facing camera
      const pos = strapGeo.getAttribute("position");
      const spos = stripeGeo.getAttribute("position");
      for (let i = 0; i < N; i++) {
        const p = pts[i];
        const q = pts[Math.min(N - 1, i + 1)], o = pts[Math.max(0, i - 1)];
        const t = new THREE.Vector3().subVectors(q, o).normalize();
        const side = new THREE.Vector3(-t.y, t.x, 0).normalize().multiplyScalar(0.17);
        pos.setXYZ(i * 2, p.x - side.x, p.y - side.y, p.z - 0.012);
        pos.setXYZ(i * 2 + 1, p.x + side.x, p.y + side.y, p.z - 0.012);
        const s2 = side.clone().multiplyScalar(0.32);
        spos.setXYZ(i * 2, p.x - s2.x, p.y - s2.y, p.z - 0.006);
        spos.setXYZ(i * 2 + 1, p.x + s2.x, p.y + s2.y, p.z - 0.006);
      }
      pos.needsUpdate = true; spos.needsUpdate = true;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
      renderer.dispose();
      el.removeChild(cv);
    };
  }, []);
  return <div ref={ref} className={`lanyard ${className}`.trim()} style={style} aria-label="Interactive ID card — drag it, click to flip" />;
}
