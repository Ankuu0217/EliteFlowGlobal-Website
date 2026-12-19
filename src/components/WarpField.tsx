import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * WarpField equivalent (in-house, three.js): emerald/lime warp streaks and
 * luminous tiles rushing past the camera. DPR capped, pauses offscreen,
 * renders one static frame under prefers-reduced-motion.
 */
export default function WarpField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf8f8f6, 0.013);
    const camera = new THREE.PerspectiveCamera(72, 1, 0.1, 120);
    camera.position.z = 6;

    // Warp streaks: line segments stretched along z
    const COUNT = 900;
    const pos = new Float32Array(COUNT * 6);
    const col = new Float32Array(COUNT * 6);
    const palette = [new THREE.Color("#0e9f5a"), new THREE.Color("#65a30d"), new THREE.Color("#6c3cf5"), new THREE.Color("#0ea5b7")];
    const seeds = Array.from({ length: COUNT }, () => {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.3 + Math.random() * 7.5;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius * 0.62,
        z: -Math.random() * 70,
        len: 1.2 + Math.random() * 3.2,
        speed: 14 + Math.random() * 22,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const lines = new THREE.LineSegments(
      geo,
      new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.55 }),
    );
    scene.add(lines);

    // Luminous tiles drifting in the field
    const tileGeo = new THREE.PlaneGeometry(0.55, 0.55);
    const tiles: THREE.Mesh[] = [];
    for (let i = 0; i < 42; i++) {
      const c = palette[i % palette.length];
      const m = new THREE.Mesh(
        tileGeo,
        new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.16, side: THREE.DoubleSide }),
      );
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.4 + Math.random() * 7;
      m.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.6, -Math.random() * 60);
      m.rotation.set(Math.random(), Math.random(), Math.random());
      scene.add(m);
      tiles.push(m);
    }

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let raf = 0;
    let running = true;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      for (let i = 0; i < COUNT; i++) {
        const s = seeds[i];
        if (!reduce) {
          s.z += s.speed * dt;
          if (s.z > 7) s.z = -70;
        }
        const o = i * 6;
        pos[o] = s.x; pos[o + 1] = s.y; pos[o + 2] = s.z;
        pos[o + 3] = s.x; pos[o + 4] = s.y; pos[o + 5] = s.z - s.len;
        col[o] = s.color.r; col[o + 1] = s.color.g; col[o + 2] = s.color.b;
        col[o + 3] = s.color.r * 0.15; col[o + 4] = s.color.g * 0.15; col[o + 5] = s.color.b * 0.15;
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.color.needsUpdate = true;
      if (!reduce) {
        for (const t of tiles) {
          t.position.z += dt * 7;
          t.rotation.x += dt * 0.4;
          t.rotation.y += dt * 0.55;
          if (t.position.z > 7) t.position.z = -60;
        }
        camera.rotation.z = Math.sin(now * 0.00008) * 0.05;
      }
      renderer.render(scene, camera);
      if (running && !reduce) raf = requestAnimationFrame(frame);
    };
    frame(performance.now());

    const io = new IntersectionObserver(([e]) => {
      const was = running;
      running = e.isIntersecting;
      if (running && !was && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(host);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      tileGeo.dispose();
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className={className} aria-hidden />;
}
