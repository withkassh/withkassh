"use client";

import { useEffect, useRef } from "react";
import { CatSitting, Paw, YarnBall } from "./CatSvgs";

const R = 24; // ball radius
const FLOOR_GAP = 18; // distance of the floor line from the bottom of the box
const CAT_W = 64;

export default function YarnPlay() {
  const box = useRef<HTMLDivElement>(null);
  const ballEl = useRef<HTMLDivElement>(null);
  const catEl = useRef<HTMLDivElement>(null);
  const s = useRef({
    x: 0, y: 0, vx: 0, vy: 0, angle: 0,
    dragging: false, moved: 0, lastX: 0, lastY: 0, lastT: 0, dvx: 0, dvy: 0,
    catX: 40, face: 1, running: false, interest: 0, cooldown: 0, ready: false,
  });

  useEffect(() => {
    let raf = 0;
    let prev = performance.now();

    const step = (t: number) => {
      const dt = Math.min(0.033, (t - prev) / 1000);
      prev = t;
      const st = s.current;
      const el = box.current;
      if (el) {
        const W = el.clientWidth;
        const H = el.clientHeight;
        const floor = H - FLOOR_GAP - R;

        if (!st.ready) {
          st.x = W * 0.6;
          st.y = floor;
          st.catX = W * 0.15;
          st.ready = true;
        }

        // --- ball physics ---
        if (!st.dragging) {
          st.vy += 1800 * dt;
          st.x += st.vx * dt;
          st.y += st.vy * dt;
          if (st.y > floor) {
            st.y = floor;
            st.vy = Math.abs(st.vy) > 120 ? -st.vy * 0.5 : 0;
            st.vx *= Math.pow(0.25, dt);
          }
          if (st.y < R - 160) {
            st.y = R - 160;
            st.vy = Math.abs(st.vy) * 0.5;
          }
          if (st.x < R) { st.x = R; st.vx = Math.abs(st.vx) * 0.6; }
          if (st.x > W - R) { st.x = W - R; st.vx = -Math.abs(st.vx) * 0.6; }
          if (Math.abs(st.vx) < 4 && st.y >= floor) st.vx = 0;
          st.angle += ((st.vx * dt) / R) * (180 / Math.PI);
        }

        // --- the cat chases the ball for a few bats after each toss ---
        st.cooldown = Math.max(0, st.cooldown - dt);
        const dx = st.x - (st.catX + CAT_W / 2);
        const interested = st.interest > 0 && !st.dragging;
        if (interested && Math.abs(dx) > R + 22) {
          st.face = dx > 0 ? 1 : -1;
          st.catX += st.face * Math.min(300 * dt, Math.abs(dx));
          st.running = true;
        } else {
          st.running = false;
          if (interested && st.cooldown === 0 && st.y >= floor - 4) {
            st.face = dx > 0 ? 1 : -1;
            st.vx = st.face * (260 + Math.random() * 320);
            st.vy = -(300 + Math.random() * 250);
            st.cooldown = 0.9;
            st.interest -= 1;
          }
        }
        st.catX = Math.max(0, Math.min(W - CAT_W, st.catX));

        if (ballEl.current) {
          ballEl.current.style.transform = `translate(${st.x - R}px, ${st.y - R}px) rotate(${st.angle}deg)`;
        }
        if (catEl.current) {
          catEl.current.style.transform = `translateX(${st.catX}px) scaleX(${st.face})`;
          catEl.current.classList.toggle("running", st.running);
        }
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const local = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const st = s.current;
    const p = local(e);
    st.dragging = true;
    st.moved = 0;
    st.lastX = p.x;
    st.lastY = p.y;
    st.lastT = performance.now();
    st.dvx = 0;
    st.dvy = 0;
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.dragging || !box.current) return;
    const p = local(e);
    const now = performance.now();
    const dt = Math.max(0.001, (now - st.lastT) / 1000);
    const W = box.current.clientWidth;
    const H = box.current.clientHeight;
    st.dvx = (p.x - st.lastX) / dt;
    st.dvy = (p.y - st.lastY) / dt;
    st.moved += Math.abs(p.x - st.lastX) + Math.abs(p.y - st.lastY);
    st.x = Math.max(R, Math.min(W - R, p.x));
    st.y = Math.max(R - 160, Math.min(H - FLOOR_GAP - R, p.y));
    st.lastX = p.x;
    st.lastY = p.y;
    st.lastT = now;
  };

  const onUp = () => {
    const st = s.current;
    if (!st.dragging) return;
    st.dragging = false;
    if (st.moved < 6) {
      // a tap gives the ball a little kick
      st.vx = (Math.random() > 0.5 ? 1 : -1) * (250 + Math.random() * 200);
      st.vy = -450;
    } else {
      const clamp = (v: number) => Math.max(-1600, Math.min(1600, v));
      st.vx = clamp(st.dvx);
      st.vy = clamp(st.dvy);
    }
    st.interest = 3;
  };

  return (
    <section className="yarn" aria-label="Yarn toy">
      <p className="yarn-hint">toss the yarn → the cat might chase it</p>
      <div className="yarn-box" ref={box}>
        <div className="paws" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} style={{ transform: `translateY(${i % 2 ? 10 : 0}px) rotate(90deg)` }}>
              <Paw />
            </span>
          ))}
        </div>
        <div className="yarn-cat" ref={catEl} aria-hidden="true">
          <CatSitting />
        </div>
        <div
          className="yarn-ball"
          ref={ballEl}
          role="button"
          aria-label="Yarn ball — drag and throw it"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <YarnBall />
        </div>
        <div className="floor" />
      </div>
    </section>
  );
}
