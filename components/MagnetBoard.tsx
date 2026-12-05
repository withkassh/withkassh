"use client";

import { useRef, useState } from "react";
import NappingCat from "./NappingCat";
import { Paw } from "./CatSvgs";

type Offset = { x: number; y: number };

const LETTERS = "withkassh".split("");
const ROT = [-3, 2, -2, 3, -4, 2, -3, 3, -2];
const DY = [4, -3, 5, -2, 2, -5, 3, -2, 4];
const BLUE_INDEX = 4; // the "k"

const CHIPS = [
  { id: "paw", className: "chip chip-paw", rot: -14 },
  { id: "year", className: "chip chip-year", rot: 6 },
  { id: "code", className: "chip chip-code", rot: -8 },
];

export default function MagnetBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const els = useRef<Record<string, HTMLElement | null>>({});
  const [offsets, setOffsets] = useState<Record<string, Offset>>({});
  const offsetsRef = useRef(offsets);
  offsetsRef.current = offsets;
  const [dragging, setDragging] = useState<string | null>(null);
  const [tidying, setTidying] = useState(false);
  const [order, setOrder] = useState<Record<string, number>>({});
  const zTop = useRef(10);
  const start = useRef<{ id: string; px: number; py: number; ox: number; oy: number } | null>(null);

  const onDown = (id: string) => (e: React.PointerEvent<HTMLElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const o = offsetsRef.current[id] ?? { x: 0, y: 0 };
    start.current = { id, px: e.clientX, py: e.clientY, ox: o.x, oy: o.y };
    zTop.current += 1;
    setOrder((p) => ({ ...p, [id]: zTop.current }));
    setTidying(false);
    setDragging(id);
  };

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const s = start.current;
    const board = boardRef.current;
    const el = els.current[s?.id ?? ""];
    if (!s || !board || !el) return;

    let nx = s.ox + e.clientX - s.px;
    let ny = s.oy + e.clientY - s.py;

    // keep the magnet inside the board
    const b = board.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const cur = offsetsRef.current[s.id] ?? { x: 0, y: 0 };
    const baseLeft = r.left - cur.x;
    const baseTop = r.top - cur.y;
    const pad = 6;
    nx = Math.min(Math.max(nx, b.left + pad - baseLeft), b.right - pad - r.width - baseLeft);
    ny = Math.min(Math.max(ny, b.top + pad - baseTop), b.bottom - pad - r.height - baseTop);

    setOffsets((p) => ({ ...p, [s.id]: { x: nx, y: ny } }));
  };

  const onUp = () => {
    start.current = null;
    setDragging(null);
  };

  const tidy = () => {
    setTidying(true);
    setOffsets({});
    window.setTimeout(() => setTidying(false), 650);
  };

  const transformFor = (id: string, rot: number, baseY = 0) => {
    const o = offsets[id] ?? { x: 0, y: 0 };
    const isDrag = dragging === id;
    return `translate(${o.x}px, ${o.y + baseY}px) rotate(${isDrag ? 0 : rot}deg) scale(${isDrag ? 1.06 : 1})`;
  };

  const handlers = (id: string) => ({
    ref: (el: HTMLElement | null) => {
      els.current[id] = el;
    },
    onPointerDown: onDown(id),
    onPointerMove: onMove,
    onPointerUp: onUp,
    onPointerCancel: onUp,
  });

  return (
    <section className="board-wrap" aria-label="Fridge magnets">
      <NappingCat />
      <div ref={boardRef} className={`board${tidying ? " tidying" : ""}`}>
        <div className="magnet-row">
          {LETTERS.map((ch, i) => {
            const id = `l${i}`;
            return (
              <span
                key={id}
                {...handlers(id)}
                className={`magnet letter${i === BLUE_INDEX ? " blue" : ""}${dragging === id ? " dragging" : ""}`}
                style={{ transform: transformFor(id, ROT[i], DY[i]), zIndex: order[id] ?? 1 }}
              >
                {ch}
              </span>
            );
          })}
        </div>

        {CHIPS.map((c) => (
          <span
            key={c.id}
            {...handlers(c.id)}
            className={`magnet ${c.className}${dragging === c.id ? " dragging" : ""}`}
            style={{ transform: transformFor(c.id, c.rot), zIndex: order[c.id] ?? 2 }}
          >
            {c.id === "paw" && <Paw size={40} color="#8E8E8E" />}
            {c.id === "year" && "2026"}
            {c.id === "code" && "</>"}
          </span>
        ))}

        <span className="board-hint">✋ drag the magnets around</span>
        <button type="button" className="tidy" onClick={tidy}>
          ↺ tidy up
        </button>
      </div>
    </section>
  );
}
