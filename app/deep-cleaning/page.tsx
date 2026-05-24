"use client";

import { AppShell } from "@/components/AppShell";
import { Card, Pill, ProgressBar, SecondaryButton } from "@/components/ui";
import { deepCleaningTasks } from "@/lib/data";
import { getWeekNumber } from "@/lib/schedule";
import { countCompleted, useHouseholdState } from "@/lib/storage";

export default function DeepCleaningPage() {
  const state = useHouseholdState();
  const currentWeek = getWeekNumber(state.settings);

  return (
    <AppShell title="Deep Cleaning" eyebrow="Sunday weeks 1-3">
      <div className="mb-5 rounded-lg border border-ink/10 bg-paper p-4 shadow-soft">
        <p className="text-sm leading-6 text-ink/70">
          Deep cleaning happens on Sunday of Week 1, Week 2, and Week 3. Week 4 Sunday is reserved for one major monthly task.
        </p>
      </div>
      <div className="grid gap-4">
        {deepCleaningTasks.map((task) => {
          const stepIds = task.sections.flatMap((section) => section.steps.map((step) => `${task.id}-${section.title}-${step}`));
          const progress = countCompleted(stepIds, state.deepCompleted);
          return (
            <Card key={task.id} className={currentWeek === task.week ? "border-sage/60" : ""}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-semibold text-ink">{task.name}</h2>
                  <p className="mt-1 text-sm text-ink/60">Sunday of Week {task.week}</p>
                </div>
                <div className="flex gap-2">
                  {currentWeek === task.week && <Pill tone="good">Current deep clean</Pill>}
                  <Pill>{progress.percent}%</Pill>
                </div>
              </div>
              <div className="mt-4">
                <ProgressBar percent={progress.percent} />
              </div>
              <div className="mt-5 grid gap-4 lg:grid-cols-3">
                {task.sections.map((section) => (
                  <div key={section.title} className="rounded-md border border-ink/10 bg-white/60 p-3">
                    <h3 className="font-semibold text-ink">{section.title}</h3>
                    <div className="mt-3 grid gap-2">
                      {section.steps.map((step) => {
                        const id = `${task.id}-${section.title}-${step}`;
                        return (
                          <label key={id} className="flex cursor-pointer gap-2 text-sm text-ink/75">
                            <input
                              type="checkbox"
                              checked={!!state.deepCompleted[id]}
                              onChange={() => state.setDeepCompleted((prev) => ({ ...prev, [id]: !prev[id] }))}
                              className="mt-0.5 h-5 w-5 shrink-0 accent-sage"
                            />
                            <span>{step}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <SecondaryButton
                  onClick={() =>
                    state.setDeepCompleted((prev) => {
                      const next = { ...prev };
                      stepIds.forEach((id) => {
                        next[id] = false;
                      });
                      return next;
                    })
                  }
                >
                  Reset this deep clean
                </SecondaryButton>
              </div>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
