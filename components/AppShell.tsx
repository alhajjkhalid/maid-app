"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/schedule", label: "Today's Schedule" },
  { href: "/cycle", label: "4-Week Cycle" },
  { href: "/rules", label: "Rules" },
  { href: "/tasks", label: "Task Breakdown" },
  { href: "/cooking", label: "Cooking" },
  { href: "/stock", label: "Stock Tracker" },
  { href: "/deep-cleaning", label: "Deep Cleaning" },
  { href: "/monthly", label: "Monthly Tasks" },
  { href: "/settings", label: "Settings" }
];

export function AppShell({ children, title, eyebrow }: { children: React.ReactNode; title: string; eyebrow?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-linen">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="focus-ring rounded-md">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-sage">Household Ops</div>
            <div className="text-lg font-semibold text-ink">Saudi Apartment System</div>
          </Link>
          <button
            className="focus-ring rounded-md border border-ink/15 px-3 py-2 text-sm font-semibold text-ink md:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`focus-ring rounded-md px-3 py-2 text-sm font-medium transition ${
                    active ? "bg-ink text-paper" : "text-ink/75 hover:bg-mist hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        {open && (
          <nav className="grid gap-1 border-t border-ink/10 bg-paper px-4 py-3 md:hidden">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`focus-ring rounded-md px-3 py-3 text-sm font-medium ${
                    active ? "bg-ink text-paper" : "text-ink/80 hover:bg-mist"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 md:py-8">
        <div className="mb-6">
          {eyebrow && <div className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">{eyebrow}</div>}
          <h1 className="mt-1 text-3xl font-semibold text-ink md:text-4xl">{title}</h1>
        </div>
        {children}
      </main>
    </div>
  );
}
