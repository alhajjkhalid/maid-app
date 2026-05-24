"use client";

import { FormEvent, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Card, PrimaryButton, SecondaryButton, TextArea } from "@/components/ui";
import { stockItems } from "@/lib/data";
import { useHouseholdState } from "@/lib/storage";
import type { StockItem, StockStatus } from "@/lib/types";

const statuses: StockStatus[] = ["ok", "low", "finished"];

export default function StockPage() {
  const state = useHouseholdState();
  const [customName, setCustomName] = useState("");
  const [customCategory, setCustomCategory] = useState("Other");
  const customItems = Object.entries(state.stock)
    .filter(([, value]) => value.custom && value.name && value.category)
    .map(([id, value]) => ({ id, name: value.name!, category: value.category! }));
  const items = [...stockItems, ...customItems];
  const categories = Array.from(new Set(items.map((item) => item.category)));
  const shoppingList = useMemo(
    () =>
      items.filter((item) => {
        const status = state.stock[item.id]?.status ?? "ok";
        return status === "low" || status === "finished";
      }),
    [items, state.stock]
  );

  const setStockStatus = (id: string, status: StockStatus) =>
    state.setStock((prev) => ({
      ...prev,
      [id]: { ...prev[id], status, notes: prev[id]?.notes ?? "" }
    }));

  const addCustom = (event: FormEvent) => {
    event.preventDefault();
    const name = customName.trim();
    if (!name) return;
    const id = `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    state.setStock((prev) => ({ ...prev, [id]: { status: "ok", notes: "", custom: true, name, category: customCategory } }));
    setCustomName("");
  };

  return (
    <AppShell title="Stock Tracker" eyebrow="Low-stock reporting">
      <div className="mb-5 grid gap-4 lg:grid-cols-[1fr_0.7fr]">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-ink">Generate shopping list</h2>
              <p className="mt-1 text-sm text-ink/60">Includes every item marked Low or Finished.</p>
            </div>
            <SecondaryButton onClick={() => state.clearStock()}>Clear stock statuses</SecondaryButton>
          </div>
          <div className="mt-4 rounded-md bg-mist/70 p-4">
            {shoppingList.length ? (
              <div className="grid gap-2 text-sm text-ink/75">
                {shoppingList.map((item) => (
                  <div key={item.id} className="flex justify-between gap-3">
                    <span>{item.name}</span>
                    <span className="font-semibold capitalize text-clay">{state.stock[item.id]?.status}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink/60">No low or finished items right now.</p>
            )}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-ink">Add custom item</h2>
          <form onSubmit={addCustom} className="mt-4 grid gap-3">
            <input
              value={customName}
              onChange={(event) => setCustomName(event.target.value)}
              placeholder="Item name"
              className="focus-ring rounded-md border border-ink/15 bg-white/70 p-3 text-sm"
            />
            <select
              value={customCategory}
              onChange={(event) => setCustomCategory(event.target.value)}
              className="focus-ring rounded-md border border-ink/15 bg-white/70 p-3 text-sm"
            >
              {["Other", ...categories.filter((item) => item !== "Other")].map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
            <PrimaryButton type="submit">Add item</PrimaryButton>
          </form>
        </Card>
      </div>

      <div className="grid gap-4">
        {categories.map((category) => (
          <Card key={category}>
            <h2 className="text-xl font-semibold text-ink">{category}</h2>
            <div className="mt-4 grid gap-3">
              {items
                .filter((item) => item.category === category)
                .map((item: StockItem) => {
                  const current = state.stock[item.id]?.status ?? "ok";
                  return (
                    <div key={item.id} className="rounded-md border border-ink/10 bg-white/60 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="font-semibold text-ink">{item.name}</div>
                        <div className="flex rounded-md border border-ink/10 bg-paper p-1">
                          {statuses.map((status) => (
                            <button
                              key={status}
                              onClick={() => setStockStatus(item.id, status)}
                              className={`focus-ring rounded px-3 py-1 text-sm font-semibold capitalize ${
                                current === status ? "bg-ink text-paper" : "text-ink/65 hover:bg-mist"
                              }`}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="mt-3">
                        <TextArea
                          value={state.stock[item.id]?.notes ?? ""}
                          onChange={(notes) =>
                            state.setStock((prev) => ({
                              ...prev,
                              [item.id]: { ...prev[item.id], status: prev[item.id]?.status ?? "ok", notes }
                            }))
                          }
                          placeholder="Notes, brand preference, quantity, or family instruction"
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
