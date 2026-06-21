import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Music, ArrowLeft, FileText } from "lucide-react";
import { PageHeader, PageShell } from "@/components/PageShell";
import { LEVEL_META } from "@/lib/curriculum";
import { getWiderListeningArea, type WiderListeningPiece } from "@/lib/widerListening";

export const Route = createFileRoute("/resources/wider-listening/$area")({
  loader: ({ params }) => {
    const area = getWiderListeningArea(params.area);
    if (!area) throw notFound();
    return { area };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.area.title ?? "Wider Listening"} — A-Level Music` },
      { name: "description", content: loaderData?.area.description ?? "Wider listening pieces." },
    ],
  }),
  notFoundComponent: () => (
    <PageShell>
      <PageHeader eyebrow="Not found" title="Area not found" description="That wider listening area doesn't exist." />
    </PageShell>
  ),
  errorComponent: ({ error }) => (
    <PageShell>
      <PageHeader eyebrow="Error" title="Something went wrong" description={error.message} />
    </PageShell>
  ),
  component: AreaPage,
});

function AreaPage() {
  const { area } = Route.useLoaderData();
  const meta = LEVEL_META.alevel;

  return (
    <PageShell>
      <PageHeader eyebrow="A Level · Wider Listening" title={area.title} description={area.description} />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <Link to="/resources/wider-listening" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Wider Listening
        </Link>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {area.pieces.map((piece: WiderListeningPiece) => {
            const hasLink = Boolean(piece.url);
            const content = (
              <>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg text-primary-foreground" style={{ background: meta.gradient }}>
                    <Music className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold leading-tight">{piece.composer}</h3>
                    {piece.title && <p className="text-xs text-muted-foreground">{piece.title}</p>}
                  </div>
                </div>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-primary">
                  <FileText className="h-3.5 w-3.5" /> {hasLink ? "Open PDF" : "Coming soon"}
                </p>
              </>
            );
            const className = "group block rounded-xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md";
            return hasLink ? (
              <a key={piece.id} href={piece.url} target="_blank" rel="noopener noreferrer" className={className}>
                {content}
              </a>
            ) : (
              <article key={piece.id} className={className + " opacity-70"}>{content}</article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
