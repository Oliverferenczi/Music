import { createFileRoute, Link } from "@tanstack/react-router";
import { Headphones, ArrowLeft } from "lucide-react";
import { PageHeader, PageShell } from "@/components/PageShell";
import { LEVEL_META } from "@/lib/curriculum";
import { WIDER_LISTENING } from "@/lib/widerListening";

export const Route = createFileRoute("/resources/wider-listening/")({
  head: () => ({
    meta: [
      { title: "Wider Listening — A-Level Music" },
      { name: "description", content: "Six areas of study for A-Level Music wider listening: Vocal, Instrumental, Film, Popular & Jazz, Fusion, and New Directions." },
    ],
  }),
  component: WiderListeningPage,
});

function WiderListeningPage() {
  const meta = LEVEL_META.alevel;

  return (
    <PageShell>
      <PageHeader eyebrow="A Level · Resources" title="Wider Listening" description="Choose one of the six areas of study." />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <Link to="/resources" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Resources
        </Link>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WIDER_LISTENING.map((area) => (
            <Link
              key={area.id}
              to="/resources/wider-listening/$area"
              params={{ area: area.id }}
              className="group block rounded-xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg text-primary-foreground" style={{ background: meta.gradient }}>
                  <Headphones className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold leading-tight">{area.title}</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{area.description}</p>
              <p className="mt-4 text-xs uppercase tracking-wider text-primary">Open</p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
