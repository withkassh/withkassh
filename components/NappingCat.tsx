"use client";

import { useEffect, useRef, useState } from "react";
import { CatSleeping } from "./CatSvgs";
import { usePets } from "@/lib/usePets";

type Mood = "sleep" | "purr" | "annoyed" | "away";

export default function NappingCat() {
  const { count, add } = usePets();
  const [mood, setMood] = useState<Mood>("sleep");
  const moodRef = useRef<Mood>("sleep");
  const recent = useRef<number[]>([]);
  const stroke = useRef(0);
  const timers = useRef<number[]>([]);

  moodRef.current = mood;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const pet = () => {
    const m = moodRef.current;
    if (m === "away" || m === "annoyed") return;
    add();
    const now = Date.now();
    recent.current = [...recent.current.filter((t) => now - t < 8000), now];

    if (recent.current.length >= 10) {
      // too many pets — the cat has had enough
      recent.current = [];
      timers.current.forEach(clearTimeout);
      timers.current = [];
      setMood("annoyed");
      later(() => setMood("away"), 1100);
      later(() => setMood("sleep"), 8000);
      return;
    }
    setMood("purr");
    timers.current.forEach(clearTimeout);
    timers.current = [];
    later(() => setMood("sleep"), 1300);
  };

  // stroking with the mouse counts as petting
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    stroke.current += Math.abs(e.movementX) + Math.abs(e.movementY);
    if (stroke.current > 140) {
      stroke.current = 0;
      pet();
    }
  };

  const label =
    mood === "annoyed" ? "hmph." : mood === "purr" ? "prrr…" : mood === "away" ? "brb" : "pet me (gently)";

  return (
    <div className="cat-spot">
      <div className="cat-label">
        <span className="tooltip">{label}</span>
        <span className="pet-count">
          The cat has been petted {count.toLocaleString()} {count === 1 ? "time" : "times"}.
        </span>
      </div>
      <button
        type="button"
        aria-label="Pet the cat"
        className={`cat cat-${mood}`}
        onClick={pet}
        onPointerMove={onMove}
      >
        {mood === "sleep" && <span className="zzz" aria-hidden="true">z z z</span>}
        <CatSleeping annoyed={mood === "annoyed"} />
      </button>
    </div>
  );
}
