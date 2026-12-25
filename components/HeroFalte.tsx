"use client";

import { useEffect, useRef } from "react";

/**
 * Interaktive Falte: dieselbe three.js-Szene wie das gerenderte Startbild (scripts/hero/falte.html),
 * live gerendert. Unter dem Mauszeiger heben sich die Rillen zum Betrachter, von dort laufen Wellen
 * entlang der Falte weiter und klingen aus.
 *
 * Zurückhaltung:
 * - nur mit Maus, ab 1024 px Breite, ohne «reduzierte Bewegung» und nur wenn WebGL verfügbar ist
 * - three.js wird erst nach dem Laden der Seite nachgeladen, das Bild bleibt darunter als Grundlage
 * - gerendert wird nur, solange sich etwas bewegt; ausserhalb des Bildschirms oder im Hintergrund-Tab nie
 */
export default function HeroFalte() {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const ok =
      window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;

    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      const { RectAreaLightUniformsLib } = await import("three/examples/jsm/lights/RectAreaLightUniformsLib.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch {
        return; // kein WebGL: das Bild bleibt
      }
      RectAreaLightUniformsLib.init();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      const canvas = renderer.domElement;
      canvas.className = "hero-canvas";
      el.appendChild(canvas);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#0b0a09");
      scene.fog = new THREE.Fog("#0b0a09", 10.5, 17.5);
      const pm = new THREE.PMREMGenerator(renderer);
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.12;

      // Gleiche Kamera wie das Bild (Seitenverhältnis 16:10); der Ausschnitt folgt object-cover mit Position 30 % / 0 %
      const cam = new THREE.PerspectiveCamera(34, 1.6, 0.1, 100);
      cam.position.set(0, 0.2, 10);
      cam.lookAt(0, 0.1, 0);

      const mat = new THREE.MeshPhysicalMaterial({ color: "#3b332c", roughness: 0.42, metalness: 0.25, clearcoat: 0.5, clearcoatRoughness: 0.25 });

      type Strip = {
        mesh: InstanceType<typeof THREE.InstancedMesh>;
        n: number;
        pos: InstanceType<typeof THREE.Vector3>[];
        quat: InstanceType<typeof THREE.Quaternion>[];
        out: InstanceType<typeof THREE.Vector3>[];
        tan: InstanceType<typeof THREE.Vector3>[];
        sy: number[];
        u: Float32Array;
        v: Float32Array;
        sx: Float32Array;
        sy2: Float32Array;
      };
      const strips: Strip[] = [];
      const white = new THREE.Color(1, 1, 1);
      const glow = new THREE.Color("#ffb27a");
      const col = new THREE.Color();

      function strip(
        pts: number[][],
        { n = 150, len = 2.4, thick = 0.11, depth = 0.55, twist0 = 0.2, twist1 = 1.9, scale = 1 },
      ) {
        const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, "centripetal");
        const g = new RoundedBoxGeometry(thick * scale, len * scale, depth * scale, 3, 0.045 * scale);
        const mesh = new THREE.InstancedMesh(g, mat, n);
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        for (let i = 0; i < n; i++) mesh.setColorAt(i, white);
        const s: Strip = { mesh, n, pos: [], quat: [], out: [], tan: [], sy: [], u: new Float32Array(n), v: new Float32Array(n), sx: new Float32Array(n), sy2: new Float32Array(n) };
        for (let i = 0; i < n; i++) {
          const t = i / (n - 1);
          const p = c.getPointAt(t), tg = c.getTangentAt(t);
          const toCam = cam.position.clone().sub(p).normalize();
          const z0 = toCam.sub(tg.clone().multiplyScalar(tg.dot(toCam))).normalize();
          const y0 = new THREE.Vector3().crossVectors(z0, tg).normalize();
          const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(tg, y0, z0));
          q.premultiply(new THREE.Quaternion().setFromAxisAngle(tg, twist0 + (twist1 - twist0) * t));
          s.pos.push(p);
          s.quat.push(q);
          s.out.push(z0.clone());
          s.tan.push(tg.clone());
          s.sy.push(0.85 + 0.3 * Math.sin(t * Math.PI));
        }
        scene.add(mesh);
        strips.push(s);
      }
      strip([[-9.5, -3.8, 2.4], [-6.2, -1.0, 1.4], [-3.8, 1.6, -0.4], [-1.2, 2.6, -5], [1.8, 2.4, -7.5], [4.6, 1.4, -3.4], [7.6, -0.2, -0.6]], { n: 170, len: 2.2, thick: 0.1, depth: 0.45, twist0: -0.9, twist1: 1.1 });
      strip([[-8, -5.2, -1], [-2, -4.1, -2.4], [3, -4.4, -1.6], [8.5, -3.4, 0]], { n: 90, len: 1.4, thick: 0.09, depth: 0.35, twist0: 0.6, twist1: -0.4, scale: 0.9 });

      const a = new THREE.RectAreaLight("#f97316", 9, 6, 2.2); a.position.set(-5, 5, 1.5); a.lookAt(-2.5, 1, -1); scene.add(a);
      const b = new THREE.RectAreaLight("#f1eee8", 9, 2.5, 6); b.position.set(7.5, 3, 2); b.lookAt(4, 0.8, -1.5); scene.add(b);
      const c2 = new THREE.RectAreaLight("#f97316", 2.2, 8, 1); c2.position.set(0, -7, 2); c2.lookAt(0, -4, -1); scene.add(c2);
      scene.add(new THREE.AmbientLight("#f1eee8", 0.02));
      const f = new THREE.RectAreaLight("#f1eee8", 2.2, 3, 3); f.position.set(-4, 0.5, 6); f.lookAt(-4, 0.5, 0); scene.add(f);

      const o = new THREE.Object3D();
      const tilt = new THREE.Quaternion();
      const tmp = new THREE.Vector3();
      const writeMatrices = () => {
        for (const s of strips) {
          for (let i = 0; i < s.n; i++) {
            const u = s.u[i];
            // Rille tritt zum Betrachter heraus, wird etwas länger und kippt leicht, damit sie das Licht fängt
            o.position.copy(s.pos[i]).addScaledVector(s.out[i], u * 0.45);
            tilt.setFromAxisAngle(s.tan[i], u * 0.85);
            o.quaternion.copy(s.quat[i]).premultiply(tilt);
            o.scale.set(1 + Math.abs(u) * 0.25, s.sy[i] * (1 + u * 0.45), 1 + Math.abs(u) * 0.6);
            o.updateMatrix();
            s.mesh.setMatrixAt(i, o.matrix);
            // angehobene Rillen leuchten warm auf, abgesenkte werden etwas dunkler
            const lift = Math.max(-0.4, Math.min(1, u));
            col.copy(white).lerp(glow, Math.max(0, lift) * 0.8).multiplyScalar(1 + lift * 1.1);
            s.mesh.setColorAt(i, col);
          }
          s.mesh.instanceMatrix.needsUpdate = true;
          if (s.mesh.instanceColor) s.mesh.instanceColor.needsUpdate = true;
        }
      };

      // Grösse und Ausschnitt wie object-cover (30 % / 0 %) beim Bild darunter
      let cw = 0, ch = 0;
      const resize = () => {
        const r = el.getBoundingClientRect();
        cw = Math.max(1, Math.round(r.width));
        ch = Math.max(1, Math.round(r.height));
        let vw = cw, vh = cw / 1.6;
        if (vh < ch) { vh = ch; vw = ch * 1.6; }
        cam.setViewOffset(vw, vh, (vw - cw) * 0.3, 0, cw, ch);
        renderer.setSize(cw, ch, false);
        projectAll();
        wake();
      };

      // Bildschirmpositionen der Rillen (für die Nähe zum Zeiger), nur bei Grössenänderung neu
      const screen: Float32Array[] = strips.map((s) => new Float32Array(s.n * 2));
      const projectAll = () => {
        cam.updateMatrixWorld();
        strips.forEach((s, k) => {
          for (let i = 0; i < s.n; i++) {
            tmp.copy(s.pos[i]).project(cam);
            screen[k][i * 2] = (tmp.x * 0.5 + 0.5) * cw;
            screen[k][i * 2 + 1] = (-tmp.y * 0.5 + 0.5) * ch;
          }
        });
      };

      // Zeiger relativ zur Fläche
      let px = -1e4, py = -1e4, inside = false, rect = el.getBoundingClientRect();
      const host = el.closest("section") ?? el;
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        px = e.clientX - rect.left;
        py = e.clientY - rect.top;
        inside = true;
        wake();
      };
      const onEnter = () => { rect = el.getBoundingClientRect(); };
      const onLeave = () => { inside = false; wake(); };

      // Wellen: pro Falte eine Kette gekoppelter Federn (diskrete Wellengleichung)
      const RADIUS = 170;
      const step = (dt: number) => {
        let energy = 0;
        for (let k = 0; k < strips.length; k++) {
          const s = strips[k], sc = screen[k], u = s.u, v = s.v;
          for (let i = 0; i < s.n; i++) {
            let force = 0;
            if (inside) {
              const dx = sc[i * 2] - px, dy = sc[i * 2 + 1] - py;
              const d2 = dx * dx + dy * dy;
              if (d2 < RADIUS * RADIUS * 4) force = Math.exp(-d2 / (RADIUS * RADIUS)) * (1 - u[i]) * 26;
            }
            const left = i > 0 ? u[i - 1] : u[i], right = i < s.n - 1 ? u[i + 1] : u[i];
            const acc = 260 * (left + right - 2 * u[i]) - 14 * u[i] - 3.2 * v[i] + force;
            v[i] += acc * dt;
          }
          for (let i = 0; i < s.n; i++) {
            u[i] += v[i] * dt;
            energy += u[i] * u[i] + v[i] * v[i] * 0.02;
          }
        }
        return energy;
      };

      let frame = 0, last = 0, visible = true;
      const loop = (t: number) => {
        const dt = Math.min(0.033, last ? (t - last) / 1000 : 0.016);
        last = t;
        // feste Teilschritte halten die Federkette stabil
        let e = 0;
        for (let k = 0; k < 4; k++) e = step(dt / 4);
        writeMatrices();
        renderer.render(scene, cam);
        if ((inside || e > 1e-5) && visible && !document.hidden) frame = requestAnimationFrame(loop);
        else { frame = 0; last = 0; }
      };
      function wake() {
        if (!frame && visible && !document.hidden) frame = requestAnimationFrame(loop);
      }

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
      });
      io.observe(el);
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      host.addEventListener("pointermove", onMove as EventListener);
      host.addEventListener("pointerenter", onEnter);
      host.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", wake);

      resize();
      writeMatrices();
      renderer.render(scene, cam);
      // erst einblenden, wenn das erste Bild fertig ist: kein schwarzes Aufblitzen
      requestAnimationFrame(() => canvas.classList.add("is-ready"));

      cleanup = () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        ro.disconnect();
        host.removeEventListener("pointermove", onMove as EventListener);
        host.removeEventListener("pointerenter", onEnter);
        host.removeEventListener("pointerleave", onLeave);
        document.removeEventListener("visibilitychange", wake);
        strips.forEach((s) => { s.mesh.geometry.dispose(); s.mesh.dispose(); });
        mat.dispose();
        pm.dispose();
        renderer.dispose();
        canvas.remove();
      };
    };

    // nach dem Laden und wenn der Browser Luft hat
    const go = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) ric(() => void start(), { timeout: 2000 });
      else setTimeout(() => void start(), 600);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });

    return () => {
      disposed = true;
      window.removeEventListener("load", go);
      cleanup();
    };
  }, []);

  return <div ref={holder} aria-hidden className="pointer-events-none absolute inset-0" />;
}
