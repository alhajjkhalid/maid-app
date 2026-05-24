"use client";

import { AppShell } from "@/components/AppShell";
import { Card, Pill, PrimaryButton, SecondaryButton, Stat } from "@/components/ui";
import { stockItems } from "@/lib/data";
import { formatToday, getCurrentChunk, getDayPlan, getWeekNumber } from "@/lib/schedule";
import { countCompleted, useHouseholdState } from "@/lib/storage";

export default function DashboardPage() {
  const state = useHouseholdState();
  const today = new Date();
  const weekNumber = getWeekNumber(state.settings, today);
  const plan = getDayPlan(state.settings, today);
  const currentChunk = getCurrentChunk(today);
  const allTaskIds = plan.chunks.flatMap((chunk) => chunk.tasks.map((task) => task.id));
  const activeChunk = plan.chunks.find((chunk) => chunk.id === currentChunk.id);
  const chunkIds = activeChunk?.tasks.map((task) => task.id) ?? [];
  const daily = countCompleted(allTaskIds, state.completed);
  const chunk = countCompleted(chunkIds, state.completed);
  const weeklyDone = Object.values(state.weeklyCompleted).filter(Boolean).length;
  const pendingStock = stockItems.filter((item) => {
    const status = state.stock[item.id]?.status;
    return status === "low" || status === "finished";
  }).length;

  return (
    <AppShell title="Dashboard" eyebrow="Private household operating system">
      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Today" value={formatToday(today)} detail={plan.day} />
        <Stat label="4-week cycle" value={`Week ${weekNumber}`} detail={plan.dayType === "off-saturday" ? "Off Saturday" : "Working day"} />
        <Stat label="Current chunk" value={currentChunk.label} detail={currentChunk.timeRange} />
        <Stat label="Stock alerts" value={`${pendingStock}`} detail="Low or finished items" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-ink">Today's operating focus</h2>
              <p className="mt-2 text-sm leading-6 text-ink/65">{state.settings.familyNotes}</p>
            </div>
            <Pill tone={plan.dayType === "off-saturday" ? "warn" : "good"}>{plan.dayType.replace("-", " ")}</Pill>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-md bg-mist/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">Cleaning focus</div>
              <div className="mt-2 text-lg font-semibold text-ink">{plan.mainFocus}</div>
            </div>
            <div className="rounded-md bg-mist/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">Cooking requirement</div>
              <div className="mt-2 text-lg font-semibold text-ink">{plan.cookingRequirement}</div>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <Stat label="Daily tasks" value={`${daily.done}/${daily.total}`} detail={`${daily.percent}% complete`} />
            <Stat label="Current chunk" value={`${chunk.done}/${chunk.total}`} detail={activeChunk?.purpose ?? "No active task chunk"} />
            <Stat label="Weekly tasks" value={`${weeklyDone}`} detail="Marked complete this cycle" />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <PrimaryButton onClick={() => state.resetDaily()}>Start Day</PrimaryButton>
            <SecondaryButton onClick={() => state.resetDaily()}>Reset Today</SecondaryButton>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-ink">Alerts and reminders</h2>
          <div className="mt-4 grid gap-2">
            {plan.alerts.map((alert) => (
              <div key={alert} className="rounded-md border border-ink/10 bg-white/60 p-3 text-sm font-medium text-ink/75">
                {alert}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {plan.chunks.map((chunkItem) => {
          const ids = chunkItem.tasks.map((task) => task.id);
          const progress = countCompleted(ids, state.completed);
          return (
            <Card key={chunkItem.id} className={currentChunk.id === chunkItem.id ? "border-sage/50" : ""}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-ink">{chunkItem.name}</h3>
                  <p className="mt-1 text-sm text-ink/55">{chunkItem.timeRange}</p>
                </div>
                <Pill tone={progress.percent === 100 ? "good" : "neutral"}>{progress.percent}%</Pill>
              </div>
              <p className="mt-3 text-sm leading-5 text-ink/65">{chunkItem.purpose}</p>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
