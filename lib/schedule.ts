import { buildChunks, cycleWeeks, majorMonthlyTasks } from "./data";
import type { Settings, WeekDayPlan } from "./types";

export const defaultSettings: Settings = {
  cycleStartDate: "2026-05-24",
  weekOverride: "",
  maidName: "House Maid",
  familyNotes: "Private household operations system for a 140 m2 Saudi apartment.",
  selectedMajorTaskId: "curtains"
};

export function getWeekNumber(settings: Settings, date = new Date()): 1 | 2 | 3 | 4 {
  if (settings.weekOverride) return Number(settings.weekOverride) as 1 | 2 | 3 | 4;
  const start = new Date(`${settings.cycleStartDate}T00:00:00`);
  const current = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.floor((current.getTime() - start.getTime()) / 86400000);
  const weeksSinceStart = Math.floor(Math.max(0, diffDays) / 7);
  return ((weeksSinceStart % 4) + 1) as 1 | 2 | 3 | 4;
}

export function getDayName(date = new Date()) {
  return date.toLocaleDateString("en-US", { weekday: "long" });
}

export function getCurrentChunk(date = new Date()) {
  const minutes = date.getHours() * 60 + date.getMinutes();
  if (minutes < 7 * 60) return { id: "before-hours", label: "Before working hours", timeRange: "Before 7:00 AM" };
  if (minutes < 10 * 60 + 15) return { id: "chunk-1", label: "Chunk 1", timeRange: "7:00 AM - 10:15 AM" };
  if (minutes < 13 * 60 + 30) return { id: "chunk-2", label: "Chunk 2", timeRange: "10:15 AM - 1:30 PM" };
  if (minutes < 16 * 60 + 45) return { id: "chunk-3", label: "Chunk 3", timeRange: "1:30 PM - 4:45 PM" };
  if (minutes < 20 * 60) return { id: "chunk-4", label: "Chunk 4", timeRange: "4:45 PM - 8:00 PM" };
  return { id: "after-hours", label: "After working hours", timeRange: "After 8:00 PM" };
}

export function getDayPlan(settings: Settings, date = new Date()): WeekDayPlan {
  const weekNumber = getWeekNumber(settings, date);
  const day = getDayName(date);
  const majorTask = majorMonthlyTasks.find((item) => item.id === settings.selectedMajorTaskId) ?? majorMonthlyTasks[0];
  const week = cycleWeeks.find((item) => item.weekNumber === weekNumber)!;
  const dayInfo = week.days.find((item) => item.day === day);
  const isOffSaturday = day === "Saturday" && week.saturdayStatus === "off";
  const isWorkingSaturday = day === "Saturday" && week.saturdayStatus === "working";
  const chunks = buildChunks(day, weekNumber, majorTask.name);

  const alerts = ["Take trash out before 8 PM", "Keep washing machine door open after use"];
  if (day === "Monday" || day === "Wednesday") alerts.push("Today is vacuum day");
  if (day === "Tuesday" || day === "Thursday") alerts.push("Today is steam mop day");
  if (day === "Sunday" && weekNumber !== 4) alerts.push("Today is deep cleaning day");
  if (day === "Sunday" && weekNumber === 4) alerts.push("Today is major monthly task day");
  if (isOffSaturday) alerts.push("Today is off Saturday");

  return {
    day,
    dayType: isOffSaturday ? "off-saturday" : isWorkingSaturday ? "working-saturday" : day === "Friday" ? "friday" : "workday",
    mainFocus: dayInfo?.mainTask ?? "Normal household reset",
    cookingRequirement:
      day === "Friday" || day === "Saturday"
        ? "No full meal prep unless requested"
        : "Cook previous-day work lunch and pack containers",
    chunks,
    alerts
  };
}

export function formatToday(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
