import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHeader({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <section className="border-b bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-14">
        {eyebrow && <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">{eyebrow}</p>}
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{description}</p>}
      </div>
    </section>
  );
}
