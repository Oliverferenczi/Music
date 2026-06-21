import { useEffect, useState } from "react";
import type { Level } from "@/lib/curriculum";

const KEY = "revisepro:level";

export function useLevel(): [Level, (l: Level) => void] {
  const [level, setLevelState] = useState<Level>("igcse");

  useEffect(() => {
    const stored = typeof window !== "undefined" ? (localStorage.getItem(KEY) as Level | null) : null;
    if (stored === "igcse" || stored === "alevel") setLevelState(stored);
  }, []);

  const setLevel = (l: Level) => {
    setLevelState(l);
    try { localStorage.setItem(KEY, l); } catch {}
  };

  return [level, setLevel];
}
