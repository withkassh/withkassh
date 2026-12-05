"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const LOCAL_KEY = "withkassh-pets";

export function usePets() {
  const [count, setCount] = useState(0);
  const shared = useRef(false);

  useEffect(() => {
    try {
      setCount(Number(localStorage.getItem(LOCAL_KEY) || "0"));
    } catch {}
    fetch("/api/pets")
      .then((r) => r.json())
      .then((d: { count: number | null }) => {
        if (typeof d.count === "number") {
          shared.current = true;
          setCount(d.count);
        }
      })
      .catch(() => {});
  }, []);

  const add = useCallback(() => {
    setCount((c) => {
      const next = c + 1;
      if (!shared.current) {
        try {
          localStorage.setItem(LOCAL_KEY, String(next));
        } catch {}
      }
      return next;
    });
    if (shared.current) {
      fetch("/api/pets", { method: "POST" })
        .then((r) => r.json())
        .then((d: { count: number | null }) => {
          if (typeof d.count === "number") setCount(d.count);
        })
        .catch(() => {});
    }
  }, []);

  return { count, add };
}
