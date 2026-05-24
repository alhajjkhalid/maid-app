import { AppShell } from "@/components/AppShell";
import { Accordion, StepList } from "@/components/ui";
import { rulesSections } from "@/lib/data";

export default function RulesPage() {
  return (
    <AppShell title="Rules & Guidelines" eyebrow="Household standard">
      <div className="grid gap-3">
        {rulesSections.map((section, index) => (
          <Accordion key={section.title} title={section.title} defaultOpen={index < 2}>
            <StepList items={section.items} />
          </Accordion>
        ))}
      </div>
    </AppShell>
  );
}
