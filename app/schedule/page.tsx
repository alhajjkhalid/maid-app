"use client";

import { AppShell } from "@/components/AppShell";
import { Card, Checklist, Pill, PrimaryButton, ProgressBar, SecondaryButton, TextArea } from "@/components/ui";
import { getCurrentChunk, getDayPlan, getWeekNumber } from "@/lib/schedule";
import { countCompleted, useHouseholdState } from "@/lib/storage";

export default function SchedulePage() {
  const state = useHouseholdState();
  const today = new Date();
  const weekNumber = getWeekNumber(state.settings, today);
  const plan = getDayPlan(state.settings, today);
  const currentChunk = getCurrentChunk(today);

  return (
    <AppShell title="Today's Schedule" eyebrow={`Week ${weekNumber} - ${plan.day}`}>
      <div className="mb-5 rounded-lg border border-ink/10 bg-paper p-4 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-sage">{plan.mainFocus}</div>
            <p className="mt-1 text-sm text-ink/65">
              Tasks are outcome-based. Complete each chunk by the end of the time block in any sensible order.
            </p>
          </div>
          <Pill tone={plan.dayType === "off-saturday" ? "warn" : "dark"}>{plan.dayType.replace("-", " ")}</Pill>
        </div>
      </div>

      <div className="grid gap-4">
        {plan.chunks.map((chunk) => {
          const ids = chunk.tasks.map((task) => task.id);
          const progress = countCompleted(ids, state.completed);
          const active = currentChunk.id === chunk.id;
          return (
            <Card key={chunk.id} className={active ? "border-sage/50" : ""}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-semibold text-ink">{chunk.name}</h2>
                    {active && <Pill tone="good">Current</Pill>}
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink/55">{chunk.timeRange}</p>
                  <p className="mt-2 text-sm leading-6 text-ink/70">{chunk.purpose}</p>
                </div>
                <div className="min-w-32 text-right">
                  <div className="text-sm font-semibold text-ink">{progress.done}/{progress.total}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.14em] text-sage">complete</div>
                </div>
              </div>
              <div className="mt-4">
                <ProgressBar percent={progress.percent} />
              </div>
              <div className="mt-5">
                <Checklist tasks={chunk.tasks} completed={state.completed} onToggle={state.toggleTask} />
              </div>
              <div className="mt-5 grid gap-3">
                <TextArea
                  value={state.notes[`notes-${chunk.id}`] ?? ""}
                  onChange={(value) => state.setNotes((prev) => ({ ...prev, [`notes-${chunk.id}`]: value }))}
                  placeholder="Chunk notes, delays, guest requests, toddler messes, or family instructions"
                />
                <div className="flex flex-wrap gap-2">
                  <PrimaryButton onClick={() => state.setChunkTasks(ids, true)}>Mark chunk complete</PrimaryButton>
                  <SecondaryButton onClick={() => state.setChunkTasks(ids, false)}>Reset chunk</SecondaryButton>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
