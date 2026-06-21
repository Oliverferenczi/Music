import { createFileRoute, Link } from "@tanstack/react-router";
import { Music, ArrowLeft, FileText } from "lucide-react";
import { PageHeader, PageShell } from "@/components/PageShell";
import { LEVEL_META } from "@/lib/curriculum";
import { SET_WORKS } from "@/lib/setWorks";

export const Route = createFileRoute("/resources/set-works/")({
  head: () => ({
    meta: [
      { title: "A-Level Music Set Works — Edexcel 9MU0" },
      { name: "description", content: "Full study notes for all 13 Edexcel A-Level Music set works: Bach, Berlioz, Debussy, Stravinsky, The Beatles, Kate Bush, and more." },
    ],
  }),
  component: SetWorksPage,
});

function SetWorksPage() {
  const meta = LEVEL_META.alevel;

  return (
    <PageShell>
      <PageHeader eyebrow="A Level · Resources" title="Set Works" description="All Edexcel A-Level Music set works. Click a card to read the full study notes — overview, every movement, and wider listening." />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <Link to="/resources" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Resources
        </Link>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SET_WORKS.map((work) => (
            <Link
              key={work.id}
              to="/resources/set-works/$work"
              params={{ work: work.id }}
              className="group block rounded-xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg text-primary-foreground" style={{ background: meta.gradient }}>
                  <Music className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-tight">{work.composer}</h3>
                  <p className="text-xs text-muted-foreground">{work.title}</p>
                </div>
              </div>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-primary">
                <FileText className="h-3.5 w-3.5" /> Read notes
              </p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}