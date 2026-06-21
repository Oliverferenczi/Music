import * as React from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, HelpCircle, Music2, Headphones } from "lucide-react";
import { PageHeader, PageShell } from "@/components/PageShell";
import { LEVEL_META } from "@/lib/curriculum";
import { getSetWork, type NoteKind } from "@/lib/setWorks";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/resources/set-works/$work")({
  loader: ({ params }) => {
    const work = getSetWork(params.work);
    if (!work) throw notFound();
    return { work };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.work.composer} — ${loaderData?.work.title} — Set Works` },
      {
        name: "description",
        content: `Full study notes — overview, movement-by-movement analysis and wider listening — for ${loaderData?.work.composer}'s ${loaderData?.work.title}.`,
      },
    ],
  }),
  notFoundComponent: () => (
    <PageShell>
      <PageHeader eyebrow="Set Works" title="Not found" description="That set work doesn't exist." />
      <section className="mx-auto max-w-3xl px-4 py-10">
        <Link to="/resources/set-works" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Set Works
        </Link>
      </section>
    </PageShell>
  ),
  errorComponent: ({ error, reset }) => (
    <PageShell>
      <PageHeader eyebrow="Error" title="Something went wrong" description={error.message} />
      <section className="mx-auto max-w-3xl px-4 py-10">
        <button onClick={reset} className="rounded-md border px-4 py-2 text-sm">Retry</button>
      </section>
    </PageShell>
  ),
  component: SetWorkDetail,
});

const KIND_ICON: Record<NoteKind, React.ComponentType<{ className?: string }>> = {
  overview: BookOpen,
  movement: Music2,
  "wider-listening": Headphones,
  qa: HelpCircle,
};

const KIND_LABEL: Record<NoteKind, string> = {
  overview: "Overview",
  movement: "Movement",
  "wider-listening": "Wider Listening",
  qa: "Q&A",
};

function SetWorkDetail() {
  const { work } = Route.useLoaderData();
  const meta = LEVEL_META.alevel;
  const movementCount = work.notes.filter((n) => n.kind === "movement").length;

  const [openIds, setOpenIds] = React.useState<string[]>(work.notes[0] ? [work.notes[0].id] : []);
  const itemRefs = React.useRef<Record<string, HTMLDivElement | null>>({});

  const jumpTo = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    requestAnimationFrame(() => {
      itemRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow={`Set Works · ${work.composer}`}
        title={work.title}
        description={`${movementCount} ${movementCount === 1 ? "movement" : "movements"} · full study notes below — tap a section to expand it.`}
      />
      <section className="mx-auto max-w-4xl px-4 py-10">
        <Link to="/resources/set-works" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Set Works
        </Link>

        {work.notes.length > 1 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {work.notes.map((note) => (
              <button
                key={note.id}
                onClick={() => jumpTo(note.id)}
                className="rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {note.title}
              </button>
            ))}
          </div>
        )}

        <Accordion type="multiple" value={openIds} onValueChange={setOpenIds} className="space-y-3">
          {work.notes.map((note) => {
            const Icon = KIND_ICON[note.kind];
            return (
              <AccordionItem
                key={note.id}
                value={note.id}
                ref={(el) => {
                  itemRefs.current[note.id] = el;
                }}
                className="scroll-mt-6 rounded-xl border bg-card px-5 shadow-sm"
              >
                <AccordionTrigger className="py-4 hover:no-underline">
                  <span className="flex min-w-0 items-center gap-3 text-left">
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-primary-foreground"
                      style={{ background: meta.gradient }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold leading-tight">{note.title}</span>
                      <span className="block text-xs uppercase tracking-wider text-muted-foreground">{KIND_LABEL[note.kind]}</span>
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="note-content border-t pt-4" dangerouslySetInnerHTML={{ __html: note.html }} />
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </section>
    </PageShell>
  );
}
