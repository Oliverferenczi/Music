import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BookOpen, Brain, FileText } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { LEVEL_META, type Level } from "@/lib/curriculum";
import { useEffect } from "react";
import { useLevel } from "@/hooks/useLevel";

export const Route = createFileRoute("/level/$level")({
  beforeLoad: ({ params }) => {
    if (params.level !== "igcse" && params.level !== "alevel") throw notFound();
  },
  head: ({ params }) => {
    const l = params.level as Level;
    const name = LEVEL_META[l]?.name ?? "Level";
    return {
      meta: [
        { title: `${name} — RevisePro` },
        { name: "description", content: `${name} Music revision hub — notes, flashcards and past papers.` },
      ],
    };
  },
  component: LevelHub,
});

function LevelHub() {
  const { level } = Route.useParams();
  const l = level as Level;
  const meta = LEVEL_META[l];
  const [, setLevel] = useLevel();

  // Persist the chosen level so other pages default to it
  useEffect(() => { setLevel(l); }, [l, setLevel]);

  const cards = [
    { icon: BookOpen, title: "Notes & Resources", to: "/resources" as const },
    { icon: Brain, title: "Flashcards", to: "/flashcards" as const },
    { icon: FileText, title: "Past Papers", to: "/past-papers" as const },
  ];

  return (
    <PageShell>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 -z-10 opacity-15" style={{ background: meta.gradient }} />
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">{meta.tagline}</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{meta.name} Music</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Everything you need for {meta.name} Music in one place.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <Link
              key={c.title}
              to={c.to}
              onClick={() => setLevel(l)}
              className="group rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="grid h-11 w-11 place-items-center rounded-lg text-primary-foreground" style={{ background: meta.gradient }}>
                <c.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}


