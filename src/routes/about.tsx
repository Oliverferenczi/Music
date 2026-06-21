import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Target, Users } from "lucide-react";
import { PageHeader, PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — RevisePro" },
      { name: "description", content: "Learn how RevisePro helps IGCSE and A-Level Music students revise effectively." },
      { property: "og:title", content: "About — RevisePro" },
      { property: "og:description", content: "Learn how RevisePro helps Music students revise effectively." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="About"
        title="Revision designed around how you actually learn"
        description="RevisePro brings together the three things that actually move grades: clear notes, active recall, and timed practice."
      />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: GraduationCap, title: "Syllabus-aligned", body: "Material mapped to Cambridge IGCSE (0410) and Edexcel A-Level (9MU0) specifications." },
            { icon: Target, title: "Active recall first", body: "Flashcards force you to retrieve answers — the most effective way to study music theory and listening." },
            { icon: Users, title: "Made with students", body: "Built and refined with feedback from students sitting these music exams right now." },
          ].map((c) => (
            <div key={c.title} className="rounded-xl border bg-card p-6 shadow-sm">
              <c.icon className="h-7 w-7 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border bg-card p-8 shadow-sm">
          <h2 className="text-2xl font-semibold">Our mission</h2>
          <p className="mt-3 text-muted-foreground">
            Exam season is stressful. We believe every music student deserves access to high-quality revision material — without
            paywalls, distractions, or fluff. RevisePro is a calm, focused space to study, test yourself, and walk into the
            exam hall confident.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
