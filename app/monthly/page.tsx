"use client";

import { AppShell } from "@/components/AppShell";
import { Card, Pill, ProgressBar, SecondaryButton, TextArea } from "@/components/ui";
import { majorMonthlyTasks } from "@/lib/data";
import { getWeekNumber } from "@/lib/schedule";
import { countCompleted, useHouseholdState } from "@/lib/storage";

export default function MonthlyPage() {
  const state = useHouseholdState();
  const currentWeek = getWeekNumber(state.settings);
  const selected = majorMonthlyTasks.find((task) => task.id === state.settings.selectedMajorTaskId) ?? majorMonthlyTasks[0];
  const ids = selected.steps.map((step) => `${selected.id}-${step}`);
  const progress = countCompleted(ids, state.monthlyCompleted);

  return (
    <AppShell title="Major Monthly Tasks" eyebrow="Week 4 Sunday">
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <h2 className="text-xl font-semibold text-ink">Select one task per cycle</h2>
          <p className="mt-2 text-sm leading-6 text-ink/65">The major task happens on Week 4 Sunday and replaces deep cleaning.</p>
          <div className="mt-4 grid gap-2">
            {majorMonthlyTasks.map((task) => (
              <button
                key={task.id}
                onClick={() => state.setSettings((prev) => ({ ...prev, selectedMajorTaskId: task.id }))}
                className={`focus-ring rounded-md border p-3 text-left transition ${
                  selected.id === task.id ? "border-sage bg-sage/10" : "border-ink/10 bg-white/60 hover:bg-mist"
                }`}
              >
                <div className="font-semibold text-ink">{task.name}</div>
                <div className="mt-1 text-sm text-ink/55">{task.rotation}</div>
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-ink">{selected.name}</h2>
              <p className="mt-1 text-sm text-ink/60">Current major monthly selection</p>
            </div>
            <div className="flex gap-2">
              {currentWeek === 4 && <Pill tone="good">Week 4 active</Pill>}
              <Pill>{progress.percent}% complete</Pill>
            </div>
          </div>
          <div className="mt-4">
            <ProgressBar percent={progress.percent} />
          </div>
          <div className="mt-5 grid gap-2">
            {selected.steps.map((step) => {
              const id = `${selected.id}-${step}`;
              return (
                <label key={id} className="flex cursor-pointer gap-3 rounded-md border border-ink/10 bg-white/60 p-3">
                  <input
                    type="checkbox"
                    checked={!!state.monthlyCompleted[id]}
                    onChange={() => state.setMonthlyCompleted((prev) => ({ ...prev, [id]: !prev[id] }))}
                    className="mt-0.5 h-5 w-5 accent-sage"
                  />
                  <span className="text-sm font-medium text-ink/75">{step}</span>
                </label>
              );
            })}
          </div>
          <div className="mt-5 grid gap-3">
            <TextArea
              value={state.notes[`monthly-${selected.id}`] ?? ""}
              onChange={(value) => state.setNotes((prev) => ({ ...prev, [`monthly-${selected.id}`]: value }))}
              placeholder="Monthly task notes, fabric instructions, damaged items, or missing stock"
            />
            <SecondaryButton
              onClick={() =>
                state.setMonthlyCompleted((prev) => {
                  const next = { ...prev };
                  ids.forEach((id) => {
                    next[id] = false;
                  });
                  return next;
                })
              }
            >
              Reset selected task
            </SecondaryButton>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
