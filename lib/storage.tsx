"use client";

import { useEffect, useState } from "react";
import { defaultSettings } from "./schedule";
import type { Settings, StockStatus } from "./types";

export type CompletionMap = Record<string, boolean>;
export type NotesMap = Record<string, string>;
export type StockState = Record<string, { status: StockStatus; notes: string; custom?: boolean; name?: string; category?: string }>;

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function usePersistentState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setValue(readStorage(key, fallback));
    setReady(true);
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, ready, value]);

  return [value, setValue, ready] as const;
}

export function useHouseholdState() {
  const [settings, setSettings] = usePersistentState<Settings>("household-settings", defaultSettings);
  const [completed, setCompleted] = usePersistentState<CompletionMap>("household-completed", {});
  const [notes, setNotes] = usePersistentState<NotesMap>("household-notes", {});
  const [weeklyCompleted, setWeeklyCompleted] = usePersistentState<CompletionMap>("household-weekly-completed", {});
  const [deepCompleted, setDeepCompleted] = usePersistentState<CompletionMap>("household-deep-completed", {});
  const [monthlyCompleted, setMonthlyCompleted] = usePersistentState<CompletionMap>("household-monthly-completed", {});
  const [stock, setStock] = usePersistentState<StockState>("household-stock", {});

  const toggleTask = (id: string) => setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  const setTask = (id: string, value: boolean) => setCompleted((prev) => ({ ...prev, [id]: value }));
  const setChunkTasks = (ids: string[], value: boolean) =>
    setCompleted((prev) => {
      const next = { ...prev };
      ids.forEach((id) => {
        next[id] = value;
      });
      return next;
    });

  const resetDaily = () => setCompleted({});
  const resetWeekly = () => {
    setWeeklyCompleted({});
    setDeepCompleted({});
    setMonthlyCompleted({});
  };
  const clearStock = () => setStock({});

  return {
    settings,
    setSettings,
    completed,
    setCompleted,
    notes,
    setNotes,
    weeklyCompleted,
    setWeeklyCompleted,
    deepCompleted,
    setDeepCompleted,
    monthlyCompleted,
    setMonthlyCompleted,
    stock,
    setStock,
    toggleTask,
    setTask,
    setChunkTasks,
    resetDaily,
    resetWeekly,
    clearStock
  };
}

export function countCompleted(ids: string[], completed: CompletionMap) {
  const done = ids.filter((id) => completed[id]).length;
  return { done, total: ids.length, percent: ids.length ? Math.round((done / ids.length) * 100) : 0 };
}
