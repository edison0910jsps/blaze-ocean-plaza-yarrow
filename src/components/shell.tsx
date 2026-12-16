import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const links = [
  { to: "/", label: "線路", match: (path: string) => path === "/" || path.startsWith("/topic") },
  { to: "/words", label: "單字", match: (path: string) => path.startsWith("/words") },
  { to: "/drill", label: "搶分", match: (path: string) => path.startsWith("/drill") },
] as const;

function Item({
  to,
  label,
  active,
}: {
  to: "/" | "/words" | "/drill";
  label: string;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={
        "flex min-h-11 w-full items-center justify-center px-3 text-sm md:w-auto md:justify-start " +
        (active ? "font-medium text-line" : "text-muted")
      }
    >
      <span className={active ? "border-b-2 border-line pb-0.5" : ""}>{label}</span>
    </Link>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-20 border-b border-paper-2 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4">
          <Link to="/" className="flex min-h-11 items-baseline gap-2 py-2">
            <span className="font-serif text-xl font-semibold tracking-tight">藍線文法</span>
            <span className="hidden text-sm text-muted sm:inline">會考英文</span>
          </Link>
          <nav className="hidden md:flex" aria-label="主要">
            {links.map((link) => (
              <Item key={link.to} to={link.to} label={link.label} active={link.match(path)} />
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 pt-6 pb-28 md:pb-12">{children}</main>
      <nav
        className="fixed inset-x-0 bottom-0 z-20 border-t border-paper-2 bg-paper/95 backdrop-blur md:hidden"
        aria-label="主要"
      >
        <div className="mx-auto grid max-w-5xl grid-cols-3">
          {links.map((link) => (
            <Item key={link.to} to={link.to} label={link.label} active={link.match(path)} />
          ))}
        </div>
      </nav>
    </div>
  );
}
