import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText, Music as MusicIcon, BookOpen, FileQuestion, CheckSquare, Paperclip, PenLine, Sparkles } from "lucide-react";
import { PageHeader, PageShell } from "@/components/PageShell";
import { useLevel } from "@/hooks/useLevel";
import { LEVEL_META, PAST_PAPERS, type PaperResource } from "@/lib/curriculum";

export const Route = createFileRoute("/past-papers")({
  head: () => ({
    meta: [
      { title: "A Level Music Edexcel Past Papers, Mark Schemes & Audio | IGCSE Music CIE — MusicRevision" },
      { name: "description", content: "Free A Level Music Edexcel (9MU0) past papers, question papers, mark schemes, audio files, dictation and inserts. Also Cambridge IGCSE Music (0410) past papers. June 2018–2025." },
      { name: "keywords", content: "A Level Music Edexcel past papers, A Level Music past papers, Edexcel 9MU0 past papers, A Level Music mark scheme, A Level Music audio, A Level Music dictation, Edexcel Music question paper, IGCSE Music past papers, Cambridge IGCSE Music 0410, A Level Music revision" },
      { property: "og:title", content: "A Level Music Edexcel Past Papers, Mark Schemes & Audio — MusicRevision" },
      { property: "og:description", content: "Edexcel A Level Music (9MU0) and Cambridge IGCSE Music (0410) past papers, mark schemes, audio and dictation — all in one place." },
      { property: "og:type", content: "article" },
    ],
    links: [
      { rel: "canonical", href: "https://study-buddy-hub-412.lovable.app/past-papers" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "A Level Music Edexcel & IGCSE Music Past Papers",
          description: "Edexcel A Level Music (9MU0) and Cambridge IGCSE Music (0410) past papers, mark schemes, audio, dictation and inserts.",
          about: [
            { "@type": "Thing", name: "Edexcel A Level Music 9MU0" },
            { "@type": "Thing", name: "Cambridge IGCSE Music 0410" },
          ],
          keywords: "A Level Music Edexcel past papers, mark scheme, question paper, audio, dictation, insert, IGCSE Music",
        }),
      },
    ],
  }),
  component: PastPapers,
});

function resourceIcon(label: string) {
  switch (label) {
    case "Question Paper":
    case "QP & MS":
      return <FileQuestion className="h-3.5 w-3.5" />;
    case "Mark Scheme":
      return <CheckSquare className="h-3.5 w-3.5" />;
    case "Insert":
    case "Booklet":
      return <Paperclip className="h-3.5 w-3.5" />;
    case "Audio":
      return <MusicIcon className="h-3.5 w-3.5" />;
    case "Dictation":
      return <PenLine className="h-3.5 w-3.5" />;
    case "Specification":
      return <BookOpen className="h-3.5 w-3.5" />;
    case "Exam Exchanges":
      return <Sparkles className="h-3.5 w-3.5" />;
    default:
      return <Download className="h-3.5 w-3.5" />;
  }
}

function ResourceChip({ res }: { res: PaperResource }) {
  const inner = (
    <span className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-secondary">
      {resourceIcon(res.label as string)}
      {res.label}
    </span>
  );
  if (res.url) {
    return (
      <a href={res.url} target="_blank" rel="noopener noreferrer" aria-label={`${res.label} download`}>
        {inner}
      </a>
    );
  }
  return <span className="opacity-70">{inner}</span>;
}

function PastPapers() {
  const [level] = useLevel();
  const sessions = PAST_PAPERS[level];
  const meta = LEVEL_META[level];
  const boardCode = level === "alevel" ? "Edexcel A Level Music (9MU0)" : "Cambridge IGCSE Music (0410)";

  return (
    <PageShell>
      <PageHeader
        eyebrow="Past Papers"
        title={`${boardCode} past papers`}
        description={`Question papers, mark schemes, audio, dictation and inserts for ${boardCode}. Organised by exam session.`}
      />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{sessions.length} sessions · {meta.name}</p>
        </div>

        {sessions.length === 0 ? (
          <div className="rounded-xl border bg-card p-10 text-center shadow-sm">
            <FileText className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No sessions added yet for {meta.name}.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {sessions.map((s) => (
              <article key={s.id} className="rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-base font-semibold">{boardCode} — {s.title}</h3>
                  <span className="text-xs text-muted-foreground">{s.resources.length} items</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.resources.map((r, i) => (
                    <ResourceChip key={i} res={r} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* SEO content block */}
        <div className="mt-12 rounded-xl border bg-card/50 p-6 text-sm text-muted-foreground">
          <h2 className="mb-2 text-base font-semibold text-foreground">About these papers</h2>
          <p>
            Download Edexcel A Level Music past papers (9MU0), including question papers, mark schemes,
            audio files, dictation booklets and inserts from June 2018 through June 2025. Cambridge IGCSE
            Music (0410) past papers are also available. All resources are free and updated as new exam
            sessions are released.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
