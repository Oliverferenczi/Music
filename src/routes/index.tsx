import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Brain, FileText, Sparkles } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { LEVEL_META } from "@/lib/curriculum";
import { useLevel } from "@/hooks/useLevel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MusicRevision — Music Revision" },
      { name: "description", content: "Smart revision for IGCSE and A-Level Music students. Resources, flashcards, and past papers in one place." },
      { property: "og:title", content: "MusicRevision — Music Revision" },
      { property: "og:description", content: "Smart revision for IGCSE and A-Level Music students." },
    ],
  }),
  component: Index,
});

function Index() {
  const [, setLevel] = useLevel();

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-10" style={{ background: "var(--gradient-hero)" }} />
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:py-28">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Built for music students
          </div>
          <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">
            Revise smarter for{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-hero)" }}>
              Music
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            One focused place for notes, flashcards and past papers. Pick your exam board to get started.
          </p>

          {/* Level choice */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {(["igcse", "alevel"] as const).map((l) => {
              const meta = LEVEL_META[l];
              const board = l === "igcse" ? "CIE 0410" : "Edexcel 9MU0";
              return (
                <Link
                  key={l}
                  to="/level/$level"
                  params={{ level: l }}
                  onClick={() => setLevel(l)}
                  className="group relative overflow-hidden rounded-2xl p-8 text-left text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]"
                  style={{ background: meta.gradient }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-3xl font-bold tracking-tight">{meta.name}</h2>
                      <p className="mt-1 text-sm font-medium opacity-90">{board}</p>
                    </div>
                    <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-secondary/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: BookOpen, title: "Resources", to: "/resources" as const },
              { icon: Brain, title: "Flashcards", to: "/flashcards" as const },
              { icon: FileText, title: "Past Papers", to: "/past-papers" as const },
            ].map((f) => (
              <Link key={f.title} to={f.to} className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                <f.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
