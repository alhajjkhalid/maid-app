import { AppShell } from "@/components/AppShell";
import { Accordion, Card, StepList } from "@/components/ui";
import { homeIngredientCategories, recipes } from "@/lib/data";

const cookingRules = [
  "Cook previous day for work lunch.",
  "Pack food into containers for husband and wife.",
  "Keep cooking under 2 hours when possible.",
  "Clean as you go.",
  "Store food safely and keep fridge containers organized.",
  "Friday and Saturday usually have no full meal prep unless requested.",
  "Use the household ingredient list as the default pantry. Do not use ultra-processed foods unless the family approves."
];

const breakfast = ["Eggs", "Sardines", "Bread", "Yogurt/labneh", "Cheese", "Simple vegetables", "Tea/coffee if requested"];

export default function CookingPage() {
  return (
    <AppShell title="Cooking" eyebrow="Breakfast and work-lunch system">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-ink">Cooking Rules</h2>
          <div className="mt-4">
            <StepList items={cookingRules} />
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-ink">Simple Breakfast Ideas</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {breakfast.map((item) => (
              <span key={item} className="rounded-full border border-ink/10 bg-mist px-3 py-1 text-sm font-semibold text-ink/75">
                {item}
              </span>
            ))}
          </div>
        </Card>
      </div>

      <section className="mt-5">
        <Card>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-ink">Home Ingredients</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-ink/65">
                This is the approved pantry style for the home. Meals should be built from these whole ingredients and simple condiments.
              </p>
            </div>
            <span className="rounded-full bg-sage/15 px-3 py-1 text-xs font-semibold text-sage">No ultra-processed foods</span>
          </div>
          <div className="mt-5 grid gap-3">
            {homeIngredientCategories.map((category, index) => {
              const note = "note" in category ? category.note : "";
              return (
                <Accordion key={category.title} title={`${category.title} (${category.items.length})`} defaultOpen={index < 2}>
                  {note && <p className="mb-4 text-sm leading-6 text-ink/65">{note}</p>}
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span key={item} className="rounded-full border border-ink/10 bg-white/70 px-3 py-1 text-sm font-medium text-ink/75">
                        {item}
                      </span>
                    ))}
                  </div>
                </Accordion>
              );
            })}
          </div>
        </Card>
      </section>

      <div className="mt-5 grid gap-4">
        {recipes.map((recipe) => (
          <Card key={recipe.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-2xl font-semibold text-ink">{recipe.name}</h2>
                <p className="mt-1 text-sm font-semibold text-sage">{recipe.cookingTime}</p>
              </div>
              <span className="rounded-full bg-clay/15 px-3 py-1 text-xs font-semibold text-clay">Workday container recipe</span>
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-4">
              <div>
                <h3 className="mb-2 font-semibold text-ink">Ingredients</h3>
                <StepList items={recipe.ingredients} />
              </div>
              <div className="lg:col-span-2">
                <h3 className="mb-2 font-semibold text-ink">Steps</h3>
                <StepList items={recipe.steps} />
              </div>
              <div className="grid gap-4">
                <div>
                  <h3 className="mb-2 font-semibold text-ink">Storage</h3>
                  <StepList items={recipe.storageInstructions} />
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-ink">Cleanup</h3>
                  <StepList items={recipe.cleanupReminders} />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
