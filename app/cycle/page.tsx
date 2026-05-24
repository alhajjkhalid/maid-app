"use client";

import { AppShell } from "@/components/AppShell";
import { Card, Pill, PrimaryButton, SecondaryButton } from "@/components/ui";
import { cycleWeeks } from "@/lib/data";
import { getWeekNumber } from "@/lib/schedule";
import { useHouseholdState } from "@/lib/storage";

export default function CyclePage() {
  const state = useHouseholdState();
  const currentWeek = getWeekNumber(state.settings);

  return (
    <AppShell title="4-Week Cycle" eyebrow="Repeating household rhythm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-ink/10 bg-paper p-4 shadow-soft">
        <div>
          <div className="font-semibold text-ink">Cycle start date: {state.settings.cycleStartDate}</div>
          <p className="mt-1 text-sm text-ink/60">Saturday pattern: Week 1 working, Week 2 off, Week 3 working, Week 4 off.</p>
        </div>
        <SecondaryButton onClick={() => state.resetWeekly()}>Reset 4-week cycle</SecondaryButton>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {cycleWeeks.map((week) => (
          <Card key={week.weekNumber} className={currentWeek === week.weekNumber ? "border-sage/60" : ""}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-ink">Week {week.weekNumber}</h2>
                <p className="mt-1 text-sm text-ink/60">{week.sundayTask}</p>
              </div>
              <div className="flex gap-2">
                {currentWeek === week.weekNumber && <Pill tone="good">Current week</Pill>}
                <Pill tone={week.saturdayStatus === "off" ? "warn" : "neutral"}>Saturday {week.saturdayStatus}</Pill>
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              {week.days.map((day) => {
                const id = `week-${week.weekNumber}-${day.day}`;
                return (
                  <label key={id} className="flex cursor-pointer items-start gap-3 rounded-md border border-ink/10 bg-white/60 p-3">
                    <input
                      type="checkbox"
                      checked={!!state.weeklyCompleted[id]}
                      onChange={() => state.setWeeklyCompleted((prev) => ({ ...prev, [id]: !prev[id] }))}
                      className="mt-0.5 h-5 w-5 accent-sage"
                    />
                    <span className="flex-1">
                      <span className="block font-semibold text-ink">{day.day}</span>
                      <span className="text-sm text-ink/65">{day.mainTask}</span>
                    </span>
                    <Pill tone={day.dayType === "off-saturday" ? "warn" : "neutral"}>{day.dayType.replace("-", " ")}</Pill>
                  </label>
                );
              })}
            </div>
            <div className="mt-4">
              <PrimaryButton
                onClick={() =>
                  state.setWeeklyCompleted((prev) => {
                    const next = { ...prev };
                    week.days.forEach((day) => {
                      next[`week-${week.weekNumber}-${day.day}`] = true;
                    });
                    return next;
                  })
                }
              >
                Mark week complete
              </PrimaryButton>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
