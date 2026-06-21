import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Music, Headphones, Pencil, Mic } from "lucide-react";
import { PageHeader, PageShell } from "@/components/PageShell";
import { useLevel } from "@/hooks/useLevel";
import { LEVEL_META } from "@/lib/curriculum";

export const Route = createFileRoute("/resources/")({
  head: () => ({
    meta: [
      { title: "Resources — MusicRevision" },
      { name: "description", content: "Topic notes and summaries for IGCSE and A-Level Music." },
    ],
  }),
  component: Resources,
});

const ALEVEL_CATEGORIES = [
  { title: "Set Works", icon: Music, to: "/resources/set-works" as const },
  { title: "Wider Listening", icon: Headphones, to: "/resources/wider-listening" as const },
  { title: "Composition", icon: Pencil },
  { title: "Performance", icon: Mic },
];

const IGCSE_CATEGORIES = [
  { title: "Notes", icon: BookOpen },
  { title: "Wider Listening", icon: Headphones },
  { title: "Composition", icon: Pencil },
  { title: "Performance", icon: Mic },
];

function Resources() {
  const [level] = useLevel();
  const meta = LEVEL_META[level];
  const cats = level === "alevel" ? ALEVEL_CATEGORIES : IGCSE_CATEGORIES;

  return (
    <PageShell>
      <PageHeader eyebrow="Resources" title="Notes & topic summaries" description="Browse topics for your level. Click a topic to view its outline." />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8">
          <p className="text-sm text-muted-foreground">{meta.tagline}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {cats.map((cat) => {
            const Icon = cat.icon;
            const to = "to" in cat ? cat.to : undefined;
            const inner = (
              <>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg text-primary-foreground" style={{ background: meta.gradient }}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{cat.title}</h3>
                </div>
                <p className="mt-4 text-xs uppercase tracking-wider text-primary">{to ? "Open" : "Coming soon"}</p>
              </>
            );
            const className = "group block rounded-xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md";
            return to ? (
              <Link key={cat.title} to={to} className={className}>{inner}</Link>
            ) : (
              <article key={cat.title} className={className}>{inner}</article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
