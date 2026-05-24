export type Task = {
  id: string;
  title: string;
  description?: string;
  category?: string;
};

export type Chunk = {
  id: string;
  name: string;
  timeRange: string;
  purpose: string;
  tasks: Task[];
};

export type DayType = "workday" | "friday" | "working-saturday" | "off-saturday";

export type WeekDayPlan = {
  day: string;
  dayType: DayType;
  mainFocus: string;
  cookingRequirement: string;
  chunks: Chunk[];
  alerts: string[];
};

export type CycleWeek = {
  weekNumber: 1 | 2 | 3 | 4;
  sundayTask: string;
  saturdayStatus: "working" | "off";
  days: {
    day: string;
    mainTask: string;
    dayType: DayType;
  }[];
};

export type StockStatus = "ok" | "low" | "finished";

export type StockItem = {
  id: string;
  name: string;
  category: string;
};

export type Recipe = {
  id: string;
  name: string;
  cookingTime: string;
  ingredients: string[];
  steps: string[];
  storageInstructions: string[];
  cleanupReminders: string[];
};

export type DeepCleaningTask = {
  id: string;
  name: string;
  week: 1 | 2 | 3;
  sections: {
    title: string;
    steps: string[];
  }[];
};

export type MajorMonthlyTask = {
  id: string;
  name: string;
  rotation: string;
  steps: string[];
};

export type Settings = {
  cycleStartDate: string;
  weekOverride: "" | "1" | "2" | "3" | "4";
  maidName: string;
  familyNotes: string;
  selectedMajorTaskId: string;
};
