import { AppShell } from "@/components/AppShell";
import { Accordion, StepList } from "@/components/ui";
import { taskBreakdowns } from "@/lib/data";

export default function TaskBreakdownPage() {
  return (
    <AppShell title="Task Breakdown" eyebrow="Step-by-step training guide">
      <div className="grid gap-3">
        {taskBreakdowns.map(([title, steps], index) => (
          <Accordion key={title} title={title} defaultOpen={index === 0}>
            <StepList items={steps} />
          </Accordion>
        ))}
      </div>
    </AppShell>
  );
}
