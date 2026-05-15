import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";

interface PageShellProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function PageShell({ title, description, children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 md:py-12">
        <header className="mb-8 border-b border-border pb-6">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
          {description ? (
            <p className="mt-2 max-w-3xl text-muted-foreground">{description}</p>
          ) : null}
        </header>
        {children}
      </main>
    </div>
  );
}

export function ContentPlaceholder({ note }: { note: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
      {note}
    </div>
  );
}
