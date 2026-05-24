"use client";

import { useState } from "react";
import type { Task } from "@/lib/types";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-ink/10 bg-paper p-4 shadow-soft ${className}`}>{children}</section>;
}

export function Stat({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <Card>
      <div className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-ink">{value}</div>
      {detail && <div className="mt-1 text-sm text-ink/60">{detail}</div>}
    </Card>
  );
}

export function ProgressBar({ percent }: { percent: number }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-mist" aria-label={`${percent}% complete`}>
      <div className="h-full rounded-full bg-sage transition-all" style={{ width: `${percent}%` }} />
    </div>
  );
}

export function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "good" | "warn" | "dark" }) {
  const tones = {
    neutral: "border-ink/10 bg-mist text-ink",
    good: "border-sage/25 bg-sage/15 text-sage",
    warn: "border-clay/25 bg-clay/15 text-clay",
    dark: "border-ink bg-ink text-paper"
  };
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

export function PrimaryButton({
  children,
  onClick,
  type = "button",
  className = ""
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`focus-ring rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:bg-ink/85 ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  type = "button",
  className = ""
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`focus-ring rounded-md border border-ink/15 bg-paper px-4 py-2 text-sm font-semibold text-ink transition hover:bg-mist ${className}`}
    >
      {children}
    </button>
  );
}

export function Checklist({
  tasks,
  completed,
  onToggle
}: {
  tasks: Task[];
  completed: Record<string, boolean>;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="grid gap-2">
      {tasks.map((task) => (
        <label
          key={task.id}
          className="flex cursor-pointer gap-3 rounded-md border border-ink/10 bg-white/55 p-3 transition hover:border-sage/40"
        >
          <input
            type="checkbox"
            checked={!!completed[task.id]}
            onChange={() => onToggle(task.id)}
            className="mt-0.5 h-6 w-6 shrink-0 rounded border-ink/20 accent-sage"
          />
          <span>
            <span className={`block text-sm font-semibold ${completed[task.id] ? "text-ink/45 line-through" : "text-ink"}`}>
              {task.title}
            </span>
            {task.description && <span className="mt-1 block text-sm leading-5 text-ink/60">{task.description}</span>}
          </span>
        </label>
      ))}
    </div>
  );
}

export function TextArea({
  value,
  onChange,
  placeholder
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      rows={3}
      className="focus-ring w-full rounded-md border border-ink/15 bg-white/70 p-3 text-sm text-ink placeholder:text-ink/40"
    />
  );
}

export function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-lg border border-ink/10 bg-paper">
      <button className="focus-ring flex w-full items-center justify-between gap-3 rounded-lg px-4 py-4 text-left" onClick={() => setOpen((value) => !value)}>
        <span className="font-semibold text-ink">{title}</span>
        <span className="text-sm font-semibold text-sage">{open ? "Close" : "Open"}</span>
      </button>
      {open && <div className="border-t border-ink/10 px-4 py-4">{children}</div>}
    </div>
  );
}

export function StepList({ items }: { items: readonly string[] }) {
  return (
    <ol className="grid list-decimal gap-2 pl-5 text-sm leading-6 text-ink/75">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}
