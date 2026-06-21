import type { Level } from "@/lib/curriculum";
import { LEVEL_META } from "@/lib/curriculum";

export function LevelSwitch({ value, onChange }: { value: Level; onChange: (l: Level) => void }) {
  return (
    <div className="inline-flex rounded-xl border bg-card p-1 shadow-sm">
      {(["igcse", "alevel"] as Level[]).map((l) => {
        const active = value === l;
        return (
          <button
            key={l}
            onClick={() => onChange(l)}
            className={`rounded-lg px-5 py-2 text-sm font-semibold transition-all ${
              active ? "text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"
            }`}
            style={active ? { background: LEVEL_META[l].gradient } : undefined}
          >
            {LEVEL_META[l].name}
          </button>
        );
      })}
    </div>
  );
}
