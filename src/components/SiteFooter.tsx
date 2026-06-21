export function SiteFooter() {
  return (
    <footer className="border-t bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
        <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
          <p>© {new Date().getFullYear()} RevisePro. Built for students.</p>
          <p>IGCSE & A-Level revision made simple.</p>
        </div>
      </div>
    </footer>
  );
}
