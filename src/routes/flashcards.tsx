import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { PageHeader, PageShell } from "@/components/PageShell";

import { useLevel } from "@/hooks/useLevel";
import { FLASHCARDS, LEVEL_META } from "@/lib/curriculum";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/flashcards")({
  head: () => ({
    meta: [
      { title: "Flashcards — MusicRevision" },
      { name: "description", content: "Active recall flashcards for IGCSE and A-Level Music." },
    ],
  }),
  component: Flashcards,
});

function Flashcards() {
  const [level] = useLevel();
  const subjects = useMemo(() => Object.keys(FLASHCARDS[level]), [level]);
  const [subject, setSubject] = useState(subjects[0]);
  const cards = FLASHCARDS[level][subject] ?? FLASHCARDS[level][subjects[0]];
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const meta = LEVEL_META[level];
  const card = cards[idx % cards.length];

  const pick = (s: string) => { setSubject(s); setIdx(0); setFlipped(false); };
  const next = () => { setIdx((i) => (i + 1) % cards.length); setFlipped(false); };
  const prev = () => { setIdx((i) => (i - 1 + cards.length) % cards.length); setFlipped(false); };

  if (!FLASHCARDS[level][subject]) {
    setSubject(subjects[0]);
  }

  return (
    <PageShell>
      <PageHeader eyebrow="Flashcards" title="Test yourself with active recall" description="Flip cards to reveal the answer. Use the arrows or your keyboard to navigate." />
      <section className="mx-auto max-w-4xl px-4 py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{cards.length} cards · {meta.name}</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => pick(s)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                s === subject ? "border-transparent text-primary-foreground shadow-sm" : "bg-card text-muted-foreground hover:text-foreground"
              }`}
              style={s === subject ? { background: meta.gradient } : undefined}
            >
              {s}
            </button>
          ))}
        </div>

        <div
          onClick={() => setFlipped((f) => !f)}
          className="group relative mx-auto flex min-h-[280px] cursor-pointer items-center justify-center rounded-2xl border bg-card p-10 text-center shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.01]"
        >
          <div className="absolute left-4 top-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {flipped ? "Answer" : "Question"} · {idx + 1}/{cards.length}
          </div>
          <p className="text-xl font-medium leading-relaxed sm:text-2xl">
            {flipped ? card.a : card.q}
          </p>
          <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">Click to flip</div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <Button variant="outline" onClick={prev}><ChevronLeft className="h-4 w-4" /> Prev</Button>
          <Button variant="outline" onClick={() => setFlipped((f) => !f)}><RotateCcw className="h-4 w-4" /> Flip</Button>
          <Button onClick={next}>Next <ChevronRight className="h-4 w-4" /></Button>
        </div>
      </section>
    </PageShell>
  );
}
