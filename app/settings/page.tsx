"use client";

import { AppShell } from "@/components/AppShell";
import { Card, PrimaryButton, SecondaryButton, TextArea } from "@/components/ui";
import { defaultSettings } from "@/lib/schedule";
import { useHouseholdState } from "@/lib/storage";

export default function SettingsPage() {
  const state = useHouseholdState();

  return (
    <AppShell title="Settings" eyebrow="Local household preferences">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-ink">Cycle settings</h2>
          <div className="mt-4 grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-ink">Cycle start date</span>
              <input
                type="date"
                value={state.settings.cycleStartDate}
                onChange={(event) => state.setSettings((prev) => ({ ...prev, cycleStartDate: event.target.value }))}
                className="focus-ring rounded-md border border-ink/15 bg-white/70 p-3 text-sm"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-ink">Current week override</span>
              <select
                value={state.settings.weekOverride}
                onChange={(event) => state.setSettings((prev) => ({ ...prev, weekOverride: event.target.value as "" | "1" | "2" | "3" | "4" }))}
                className="focus-ring rounded-md border border-ink/15 bg-white/70 p-3 text-sm"
              >
                <option value="">Calculate from start date</option>
                <option value="1">Week 1</option>
                <option value="2">Week 2</option>
                <option value="3">Week 3</option>
                <option value="4">Week 4</option>
              </select>
            </label>
            <div className="rounded-md bg-mist/70 p-4 text-sm leading-6 text-ink/70">
              <div className="font-semibold text-ink">Saturday pattern</div>
              <div>Week 1 Saturday working</div>
              <div>Week 2 Saturday off</div>
              <div>Week 3 Saturday working</div>
              <div>Week 4 Saturday off</div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-ink">Household notes</h2>
          <div className="mt-4 grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-ink">Maid name</span>
              <input
                value={state.settings.maidName}
                onChange={(event) => state.setSettings((prev) => ({ ...prev, maidName: event.target.value }))}
                className="focus-ring rounded-md border border-ink/15 bg-white/70 p-3 text-sm"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-ink">Family notes</span>
              <TextArea
                value={state.settings.familyNotes}
                onChange={(value) => state.setSettings((prev) => ({ ...prev, familyNotes: value }))}
              />
            </label>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-ink">Reset controls</h2>
          <p className="mt-2 text-sm text-ink/60">These controls clear localStorage-backed progress on this browser only.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <SecondaryButton onClick={() => state.resetDaily()}>Reset all daily checklists</SecondaryButton>
            <SecondaryButton onClick={() => state.resetWeekly()}>Reset weekly cycle</SecondaryButton>
            <SecondaryButton onClick={() => state.clearStock()}>Clear stock statuses</SecondaryButton>
            <PrimaryButton
              onClick={() => {
                state.setSettings(defaultSettings);
                state.resetDaily();
                state.resetWeekly();
                state.clearStock();
              }}
            >
              Reset app defaults
            </PrimaryButton>
          </div>
          <div className="mt-5 rounded-md bg-mist/70 p-4 text-sm leading-6 text-ink/70">
            Custom tasks can be added later as a second version. This first version keeps the core household routines controlled and audit-friendly.
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
