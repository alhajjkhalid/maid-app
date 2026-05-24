import type { Chunk, CycleWeek, DeepCleaningTask, MajorMonthlyTask, Recipe, StockItem } from "./types";

const task = (id: string, title: string, description?: string, category?: string) => ({
  id,
  title,
  description,
  category
});

export const chunkTimes = [
  { id: "chunk-1", name: "Chunk 1", timeRange: "7:00 AM - 10:15 AM" },
  { id: "chunk-2", name: "Chunk 2", timeRange: "10:15 AM - 1:30 PM" },
  { id: "chunk-3", name: "Chunk 3", timeRange: "1:30 PM - 4:45 PM" },
  { id: "chunk-4", name: "Chunk 4", timeRange: "4:45 PM - 8:00 PM" }
] as const;

export const homeFacts = [
  "140 m2 apartment with no outdoor areas",
  "Rooms: guest room, dining room, living room, main bedroom, toddler bedroom, 2 bathrooms, kitchen, hallway",
  "6 windows total; dust builds up quickly in Saudi Arabia",
  "Husband works 9 AM to 6 PM",
  "Wife works 8 AM to 3 PM and brings toddler home around 3 PM",
  "Workweek is Sunday to Thursday; Friday and Saturday are usually eating-out days"
];

const morningTasks = [
  task("breakfast", "Prepare simple breakfast for husband, wife, and toddler", "Eggs, sardines, bread, yogurt/labneh, cheese, simple vegetables, tea/coffee if requested."),
  task("breakfast-dishes", "Wash breakfast dishes by hand"),
  task("sink-empty-morning", "Keep sink clean and empty"),
  task("laundry-load-1", "Start first laundry load early", "Use the 30-minute program."),
  task("laundry-separate", "Separate light colors and dark colors"),
  task("laundry-load-2", "Start second laundry load if needed"),
  task("laundry-remove", "Remove clothes immediately when the cycle ends"),
  task("laundry-hang", "Hang clothes correctly to reduce wrinkles"),
  task("laundry-shake", "Shake clothes before hanging"),
  task("laundry-flatten", "Flatten collars, sleeves, trousers, and hems before hanging"),
  task("laundry-no-machine", "Do not leave clothes inside washing machine"),
  task("main-bed", "Make main bedroom bed"),
  task("main-bedroom-reset", "Reset main bedroom"),
  task("toddler-bedroom-reset", "Reset toddler bedroom"),
  task("toddler-toys-morning", "Put toddler toys back in place"),
  task("main-bath-light", "Light clean main bathroom"),
  task("guest-bath-check", "Check guest bathroom"),
  task("small-trash", "Empty small trash if needed")
];

const baselineCleaning = [
  task("living-room-tidy", "Tidy living room"),
  task("dining-room-tidy", "Tidy dining room"),
  task("guest-room-tidy", "Tidy guest room"),
  task("hallway-tidy", "Tidy hallway"),
  task("visible-dust", "Dust visible surfaces"),
  task("organize-items", "Organize items out of place"),
  task("stock-check", "Check kitchen stock"),
  task("stock-update", "Update shopping/stock list if anything is low"),
  task("cooking-prep", "Prepare ingredients for cooking if needed")
];

const cookingTasks = [
  task("cook-next-day", "Cook main meal for next working day", "Food should be cooked the previous day and placed into containers."),
  task("lunch-containers", "Prepare lunch containers for husband and wife"),
  task("cooking-under-two-hours", "Keep cooking within 2 hours when possible"),
  task("clean-as-you-go", "Clean as you go while cooking"),
  task("wash-tools", "Wash cooking tools while food is simmering/cooking"),
  task("pack-food", "Pack food into containers when ready"),
  task("store-containers", "Store containers properly in fridge"),
  task("label-containers", "Label containers if needed"),
  task("kitchen-reset-after-cooking", "Fully reset kitchen after cooking"),
  task("hand-wash-cooking", "Wash dishes by hand"),
  task("sink-clean-after-cooking", "Clean sink"),
  task("stove-clean", "Clean stove"),
  task("counter-wipe", "Wipe counters"),
  task("spill-clean", "Clean cooking spills"),
  task("tools-away", "Put tools back in place"),
  task("toddler-eating-area", "Clean toddler eating area/items if needed"),
  task("toddler-cups", "Clean toddler cups, plates, and utensils"),
  task("toddler-arrival-toys", "Put toddler toys back in place after arrival if needed")
];

const eveningTasks = [
  task("fold-clothes", "Fold dry clothes"),
  task("return-clothes", "Return clothes to correct rooms"),
  task("organize-toddler-clothes", "Organize toddler clothes"),
  task("iron-if-needed", "Iron only if needed", "Correct hanging should minimize wrinkles; do not make ironing a daily requirement."),
  task("light-dinner-support", "Prepare light dinner support if requested"),
  task("dishes-evening", "Clean dishes by hand"),
  task("sink-empty-evening", "Keep sink empty"),
  task("final-kitchen-reset", "Final kitchen reset"),
  task("main-bath-evening", "Check main bathroom"),
  task("guest-bath-evening", "Check guest bathroom"),
  task("toys-evening", "Put toddler toys away"),
  task("living-reset-evening", "Reset living room"),
  task("dining-reset-evening", "Reset dining room"),
  task("trash-out", "Take trash out daily and throw it outside"),
  task("trash-bags", "Replace trash bags"),
  task("send-stock", "Send husband list of low-stock items"),
  task("final-walkthrough", "Final walk-through before 8 PM")
];

const fridayChunk1 = [
  task("fri-laundry", "Laundry"),
  task("fri-breakfast", "Simple breakfast"),
  task("fri-breakfast-cleanup", "Breakfast cleanup"),
  task("fri-bedrooms", "Bedrooms reset"),
  task("fri-main-bath", "Main bathroom light clean"),
  task("fri-guest-bath", "Guest bathroom check")
];

const fridayChunk2 = [
  task("fri-light-reset", "Light house reset"),
  task("fri-living", "Tidy living room, dining room, guest room, hallway"),
  task("fri-dust", "Dust visible surfaces"),
  task("fri-weekly-small", "Finish pending weekly small tasks")
];

const fridayChunk3 = [
  task("fri-folding", "Laundry folding"),
  task("fri-stock", "Stock review"),
  task("fri-kitchen-org", "Kitchen organization"),
  task("fri-no-cooking", "No major cooking unless requested")
];

const fridayChunk4 = [
  task("fri-evening", "Evening reset"),
  task("fri-dishes", "Dishes"),
  task("fri-kitchen-reset", "Kitchen reset"),
  task("fri-toys", "Toys away"),
  task("fri-trash", "Trash out"),
  task("fri-bathrooms", "Bathrooms checked")
];

const saturdayWorkingChunk1 = [
  task("sat-laundry", "Laundry"),
  task("sat-breakfast", "Simple breakfast"),
  task("sat-breakfast-cleanup", "Breakfast cleanup"),
  task("sat-bedrooms", "Bedrooms reset"),
  task("sat-bathrooms", "Bathroom checks")
];

const saturdayWorkingChunk2 = [
  task("sat-general-reset", "General household reset"),
  task("sat-guest-room", "Guest room readiness"),
  task("sat-living-room", "Living room readiness"),
  task("sat-dining-room", "Dining room readiness"),
  task("sat-hallway", "Hallway tidy")
];

const saturdayWorkingChunk3 = [
  task("sat-light-org", "Light organizing"),
  task("sat-folding", "Laundry folding"),
  task("sat-stock", "Stock review"),
  task("sat-no-cooking", "No full cooking unless requested")
];

const saturdayWorkingChunk4 = [
  task("sat-evening", "Evening reset"),
  task("sat-dishes", "Dishes"),
  task("sat-kitchen", "Kitchen reset"),
  task("sat-trash", "Trash out"),
  task("sat-bathrooms-evening", "Bathrooms checked"),
  task("sat-toys", "Toys away")
];

export function buildChunks(dayKey: string, weekNumber: 1 | 2 | 3 | 4, majorTaskName: string): Chunk[] {
  if (dayKey === "Friday") {
    return [
      { ...chunkTimes[0], purpose: "Laundry, simple breakfast, bedrooms, bathrooms", tasks: fridayChunk1 },
      { ...chunkTimes[1], purpose: "Light reset and pending small tasks", tasks: fridayChunk2 },
      { ...chunkTimes[2], purpose: "Folding, stock, kitchen organization", tasks: fridayChunk3 },
      { ...chunkTimes[3], purpose: "Evening reset, dishes, trash, bathroom check", tasks: fridayChunk4 }
    ];
  }

  if (dayKey === "Saturday") {
    const offTasks = [
      task("off-day", "OFF DAY - no regular chores"),
      task("off-no-cleaning", "No normal cleaning, cooking, or laundry unless there is an emergency and the family agrees"),
      task("off-emergency", "Emergency only: if parents are out after 8 PM and toddler wakes, call parents immediately and stay with toddler until they return")
    ];
    const isOff = weekNumber === 2 || weekNumber === 4;
    if (isOff) {
      return [{ ...chunkTimes[0], name: "Off Saturday", timeRange: "All day", purpose: "Rest day with emergency-only toddler alert notes", tasks: offTasks }];
    }
    return [
      { ...chunkTimes[0], purpose: "Laundry, breakfast, bedrooms, bathroom checks", tasks: saturdayWorkingChunk1 },
      { ...chunkTimes[1], purpose: "Guest-readiness and general reset", tasks: saturdayWorkingChunk2 },
      { ...chunkTimes[2], purpose: "Light organizing, folding, stock review", tasks: saturdayWorkingChunk3 },
      { ...chunkTimes[3], purpose: "Evening reset, kitchen, trash, bathrooms", tasks: saturdayWorkingChunk4 }
    ];
  }

  const daySpecific: Record<string, ReturnType<typeof task>[]> = {
    Sunday: [
      weekNumber === 4
        ? task("monthly-major", `Major monthly task: ${majorTaskName}`, "This replaces the weekly deep cleaning task.")
        : task("sunday-deep-clean", `Deep cleaning task: ${weekNumber === 1 ? "Kitchen + Fridge" : weekNumber === 2 ? "Bathrooms + Appliances" : "Closets + Windows"}`)
    ],
    Monday: [task("vacuum-full-house", "Vacuum full house", "Full house vacuum is scheduled Monday and Wednesday only.")],
    Tuesday: [task("steam-mop-full-house", "Steam mop full house", "Use Shark steam pick up. Do not pair with full vacuum on the same day.")],
    Wednesday: [
      task("vacuum-full-house-wed", "Vacuum full house"),
      task("bed-sheets", "Wash bed sheets")
    ],
    Thursday: [task("steam-mop-full-house-thu", "Steam mop full house", "Use Shark steam pick up.")]
  };

  return [
    { ...chunkTimes[0], purpose: "Morning reset, breakfast, laundry, bathrooms, bedrooms", tasks: morningTasks },
    { ...chunkTimes[1], purpose: "Main cleaning block", tasks: [...(daySpecific[dayKey] ?? []), ...baselineCleaning] },
    { ...chunkTimes[2], purpose: "Cooking, containers, kitchen reset, toddler arrival support", tasks: cookingTasks },
    { ...chunkTimes[3], purpose: "Evening reset, folding, stock, trash, final readiness", tasks: eveningTasks }
  ];
}

export const cycleWeeks: CycleWeek[] = [
  {
    weekNumber: 1,
    sundayTask: "Deep Clean 1 - Kitchen + Fridge",
    saturdayStatus: "working",
    days: [
      { day: "Sunday", mainTask: "Deep Clean 1 - Kitchen + Fridge", dayType: "workday" },
      { day: "Monday", mainTask: "Full house vacuum", dayType: "workday" },
      { day: "Tuesday", mainTask: "Full house steam mop", dayType: "workday" },
      { day: "Wednesday", mainTask: "Full house vacuum + bed sheets", dayType: "workday" },
      { day: "Thursday", mainTask: "Full house steam mop", dayType: "workday" },
      { day: "Friday", mainTask: "Light reset + stock review", dayType: "friday" },
      { day: "Saturday", mainTask: "Working Saturday - guest-readiness reset", dayType: "working-saturday" }
    ]
  },
  {
    weekNumber: 2,
    sundayTask: "Deep Clean 2 - Bathrooms + Appliances",
    saturdayStatus: "off",
    days: [
      { day: "Sunday", mainTask: "Deep Clean 2 - Bathrooms + Appliances", dayType: "workday" },
      { day: "Monday", mainTask: "Full house vacuum", dayType: "workday" },
      { day: "Tuesday", mainTask: "Full house steam mop", dayType: "workday" },
      { day: "Wednesday", mainTask: "Full house vacuum + bed sheets", dayType: "workday" },
      { day: "Thursday", mainTask: "Full house steam mop", dayType: "workday" },
      { day: "Friday", mainTask: "Light reset + stock review", dayType: "friday" },
      { day: "Saturday", mainTask: "Off Saturday", dayType: "off-saturday" }
    ]
  },
  {
    weekNumber: 3,
    sundayTask: "Deep Clean 3 - Closets + Windows",
    saturdayStatus: "working",
    days: [
      { day: "Sunday", mainTask: "Deep Clean 3 - Closets + Windows", dayType: "workday" },
      { day: "Monday", mainTask: "Full house vacuum", dayType: "workday" },
      { day: "Tuesday", mainTask: "Full house steam mop", dayType: "workday" },
      { day: "Wednesday", mainTask: "Full house vacuum + bed sheets", dayType: "workday" },
      { day: "Thursday", mainTask: "Full house steam mop", dayType: "workday" },
      { day: "Friday", mainTask: "Light reset + stock review", dayType: "friday" },
      { day: "Saturday", mainTask: "Working Saturday - guest-readiness reset", dayType: "working-saturday" }
    ]
  },
  {
    weekNumber: 4,
    sundayTask: "Major Monthly Task",
    saturdayStatus: "off",
    days: [
      { day: "Sunday", mainTask: "Major Monthly Task", dayType: "workday" },
      { day: "Monday", mainTask: "Full house vacuum", dayType: "workday" },
      { day: "Tuesday", mainTask: "Full house steam mop", dayType: "workday" },
      { day: "Wednesday", mainTask: "Full house vacuum + bed sheets", dayType: "workday" },
      { day: "Thursday", mainTask: "Full house steam mop", dayType: "workday" },
      { day: "Friday", mainTask: "Light reset + stock review", dayType: "friday" },
      { day: "Saturday", mainTask: "Off Saturday", dayType: "off-saturday" }
    ]
  }
];

export const rulesSections = [
  {
    title: "General household standard",
    items: [
      "The home should feel clean, calm, and guest-ready most of the time.",
      "Work should not pile up.",
      "Visible mess should be handled quickly.",
      "Items should be returned to their place.",
      "Report broken items, missing items, leaks, smells, or problems."
    ]
  },
  {
    title: "Clean-as-you-go methodology",
    items: [
      "Clean while cooking.",
      "Wash tools while food is simmering.",
      "Wipe counters immediately after use.",
      "Keep sink empty.",
      "Do not wait until the end of the day to clean obvious messes.",
      "Use waiting time from laundry, rice, stew, or boiling water for small tasks."
    ]
  },
  {
    title: "Laundry rules",
    items: [
      "Laundry must be washed daily with no piling up clothes.",
      "Use the 30-minute program.",
      "Separate light and dark colors.",
      "Remove clothes immediately after the cycle ends.",
      "Hang clothes correctly: shake first, flatten collars, sleeves, trousers, and hems.",
      "Fold dry clothes and return them to correct rooms.",
      "Ironing is only when needed; husband does not require regular ironing."
    ]
  },
  {
    title: "Washing machine care",
    items: [
      "Do not leave wet clothes inside.",
      "After using the washing machine, leave the door open so the drum can dry.",
      "Keep detergent drawer slightly open if possible.",
      "Wipe rubber seal if water remains.",
      "Clean lint/filter area if applicable and safe.",
      "Do not overload the machine or use too much detergent.",
      "Report bad smell, leaking, shaking, or strange sounds.",
      "Deep clean washing machine during appliance deep-clean week."
    ]
  },
  {
    title: "Kitchen rules",
    items: [
      "Kitchen must be fully reset every day.",
      "Dishes are hand-washed because there is no dishwasher.",
      "Sink should be clean and empty at all times.",
      "Dirty plates should never remain in sink unless guests came late at night.",
      "If guests came late at night, dishes must be washed first thing next morning.",
      "Stove should be cleaned after cooking and counters wiped after use.",
      "Food must be stored correctly and old food checked during fridge cleaning.",
      "Trash removed daily.",
      "Cleaning cloths/sponges should be rinsed and dried properly.",
      "Avoid cross-contamination between raw meat/chicken and vegetables.",
      "Wash hands before cooking and after handling raw meat/chicken."
    ]
  },
  {
    title: "Bathroom rules",
    items: [
      "Main bathroom light cleaned daily and deep cleaned once per week.",
      "Guest bathroom checked daily and deep cleaned once per week.",
      "Soap and toilet paper should never run out.",
      "Trash emptied.",
      "Hair removed from drains/floor.",
      "Bathroom should smell fresh.",
      "Report leaks, blocked drains, bad smells, mold, or broken fixtures."
    ]
  },
  {
    title: "Trash rules",
    items: [
      "Trash taken out daily and thrown outside.",
      "Kitchen trash removed daily.",
      "Bathroom trash removed daily.",
      "Toddler room trash checked.",
      "Replace trash bags.",
      "Do not leave food trash overnight."
    ]
  },
  {
    title: "Toddler-related boundaries",
    items: [
      "Maid is not the toddler's babysitter; parents are responsible for toddler at home.",
      "Maid responsibilities: toys, toddler laundry, folding/organizing toddler clothes, instructed toddler food, toddler eating area, cups, plates, utensils, and tidy toddler bedroom.",
      "If parents go out after 8 PM while toddler is sleeping, maid should stay alert in case toddler wakes up.",
      "If toddler wakes up at night, call parents immediately and stay with toddler until they return.",
      "Outside play-area support may be requested occasionally and does not make the maid the main caregiver."
    ]
  },
  {
    title: "Cooking rules",
    items: [
      "Breakfast daily for family of 3; breakfast is simple.",
      "Main workday meal should be cooked the previous day and packed for husband and wife.",
      "Workweek is Sunday to Thursday.",
      "Friday and Saturday are usually eating-out days.",
      "Cooking should take no more than 2 hours.",
      "Clean as you go and fully reset kitchen after cooking."
    ]
  },
  {
    title: "Stock tracking rules",
    items: [
      "Track household stock and send husband what is needed before items finish.",
      "Stock includes tissues, toilet paper, detergents, soaps, trash bags, rice, oils, breakfast foods, basic vegetables, toddler food, bathroom supplies, and cleaning products."
    ]
  },
  {
    title: "Guest-night rules",
    items: [
      "If friends/guests come over at night and dishes are left late, dishes can be washed next morning.",
      "Guest bathroom should be checked before and after guests.",
      "Living room and dining room should be reset after guests.",
      "Trash should be removed after guest cleanup."
    ]
  },
  {
    title: "Off-day rules",
    items: [
      "Week 2 Saturday and Week 4 Saturday are off.",
      "No normal chores should be assigned.",
      "Emergency toddler alert only if parents are out after 8 PM."
    ]
  },
  {
    title: "What good work looks like",
    items: [
      "No dirty dishes in sink.",
      "No laundry pile.",
      "Clothes are not wrinkled because they were hung correctly.",
      "Bathrooms smell fresh.",
      "Kitchen counters clean.",
      "Food containers ready for workdays.",
      "Toys reset.",
      "Trash removed.",
      "Stock reported early.",
      "House feels guest-ready."
    ]
  },
  {
    title: "What should never happen",
    items: [
      "Clothes left wet in washing machine.",
      "Washing machine door closed while wet.",
      "Dishes piled in sink.",
      "Trash left overnight.",
      "Main bathroom ignored.",
      "Cooking started too late.",
      "Full vacuum and full steam mop scheduled same day.",
      "Low stock ignored.",
      "Toddler care treated as main maid responsibility."
    ]
  }
];

export const taskBreakdowns = [
  ["Daily laundry", ["Collect clothes", "Separate light and dark colors", "Check pockets", "Do not overload machine", "Use 30-minute program", "Start first load", "Remove immediately when done", "Shake each item", "Hang correctly", "Start second load if needed", "Leave washing machine door open after final load", "Fold dry clothes later", "Return clothes to correct rooms"]],
  ["Correct clothes hanging to reduce wrinkles", ["Shake each item before hanging", "Use proper hangers for shirts and dresses", "Flatten collars, cuffs, sleeves, trousers, and hems", "Hang trousers straight", "Leave space between items for drying", "Do not leave heavy wet clothes folded over themselves", "Separate items that still need ironing only if needed"]],
  ["Breakfast preparation", ["Confirm if tea or coffee is requested", "Prepare simple items such as eggs, sardines, bread, yogurt/labneh, cheese, and vegetables", "Serve toddler food only as instructed", "Clear plates quickly", "Wash dishes by hand", "Clean sink and counter after breakfast"]],
  ["Kitchen reset", ["Wash all dishes by hand", "Clean sink", "Wipe counters", "Clean stove", "Clean backsplash if splashed", "Store leftovers", "Put food containers in fridge", "Wipe dining table if used", "Sweep or spot-clean floor if needed", "Empty trash", "Dry cloth/sponge properly"]],
  ["Main bathroom light clean", ["Check toilet", "Wipe sink and faucet", "Remove hair from floor or drain", "Check soap, toilet paper, and tissues", "Empty trash if needed", "Make sure bathroom smells fresh", "Report leaks or blocked drains"]],
  ["Guest bathroom check", ["Check toilet and sink", "Check mirror for obvious marks", "Restock toilet paper and soap", "Empty trash if needed", "Make it guest-ready", "Report smell, leak, or blocked drain"]],
  ["Full bathroom deep clean", ["Deep clean toilet", "Deep clean sink and faucet", "Scrub shower area", "Clean floor corners", "Clean drain area", "Remove hair and buildup", "Wash trash bin", "Replace towels if needed", "Restock supplies"]],
  ["Full house vacuum", ["Vacuum living room", "Vacuum dining room", "Vacuum guest room", "Vacuum main bedroom", "Vacuum toddler bedroom", "Vacuum hallway", "Vacuum kitchen dry areas if suitable", "Vacuum around furniture edges", "Do not move heavy furniture unless instructed", "Empty vacuum dust bin if needed", "Return vacuum to place"]],
  ["Full house steam mop with Shark steam pick up", ["Make sure floor is suitable and no large debris", "Steam mop kitchen", "Steam mop hallway", "Steam mop living room", "Steam mop dining room", "Steam mop bedrooms if suitable", "Avoid rugs or sensitive surfaces unless instructed", "Wash/clean mop pad as needed", "Store machine properly"]],
  ["Bedroom reset", ["Make bed neatly", "Return clothes to correct place", "Remove cups or dishes", "Put items back in drawers or shelves", "Check floor for laundry", "Dust visible surfaces if needed"]],
  ["Toddler room reset", ["Put toys back in place", "Check toddler laundry", "Fold and organize toddler clothes", "Clean obvious messes", "Keep toddler bed and floor tidy", "Do not take over parenting responsibilities"]],
  ["Living room reset", ["Return items to place", "Put toddler toys away", "Dust visible surfaces", "Straighten cushions", "Remove cups/dishes", "Make room guest-ready"]],
  ["Dining room reset", ["Clear table", "Wipe table", "Return chairs correctly", "Remove dishes", "Check floor for crumbs", "Prepare for guests if needed"]],
  ["Guest room reset", ["Straighten bed or seating", "Dust visible surfaces", "Remove misplaced items", "Check floor", "Make it ready for visitors"]],
  ["Hallway reset", ["Remove misplaced items", "Tidy shoes or bags if applicable", "Vacuum or mop on scheduled days", "Check visible dust", "Keep pathway clear"]],
  ["Fridge deep clean", ["Remove all fridge items", "Check expired/spoiled food", "Wipe shelves and drawers", "Wipe handles", "Reorganize food by category", "Clean freezer surface areas if needed", "Report missing stock"]],
  ["Appliance deep clean", ["Clean washing machine drum and rubber seal", "Clean detergent drawer", "Leave door open to dry", "Clean oven interior if needed", "Clean oven door", "Clean microwave inside and outside", "Clean kettle and toaster exterior", "Wipe small appliances"]],
  ["Closet organization", ["Reorganize main bedroom closet", "Reorganize toddler closet", "Fold and arrange clothes neatly", "Separate items needing ironing", "Remove empty hangers", "Wipe shelves", "Check if clothes need washing"]],
  ["Window cleaning", ["There are 6 windows total", "Clean inside glass", "Wipe frames", "Wipe tracks if accessible", "Clean ledges", "Remove fingerprints", "Report if outside cleaning is needed"]],
  ["Bed sheet washing", ["Remove bed sheets", "Wash using correct program", "Dry fully", "Replace bed sheets", "Make beds properly", "Do not mix colors if sheets require separation"]],
  ["Duvet washing", ["Wash duvets once per month", "Follow fabric instructions", "Ensure duvets are fully dry before use/storage", "Air pillows if instructed", "Replace bed sheets and make beds properly"]],
  ["Trash removal", ["Collect kitchen trash", "Collect bathroom trash", "Check toddler room trash", "Throw trash outside daily", "Replace trash bags", "Do not leave food trash overnight"]],
  ["Stock check", ["Check kitchen basics", "Check dairy and breakfast items", "Check fresh produce", "Check cleaning supplies", "Check bathroom supplies", "Check laundry and toddler items", "Send husband low or finished items before they run out"]],
  ["Guest-night cleanup", ["Check guest bathroom before guests", "Reset living and dining rooms after guests", "Wash dishes next morning if guests left late", "Remove trash after cleanup", "Return serving items to place"]],
  ["Final evening reset", ["Fold dry clothes", "Return clothes to correct rooms", "Reset kitchen", "Wash dishes by hand", "Keep sink empty", "Put toddler toys away", "Check bathrooms", "Take trash out", "Send low-stock list", "Final walk-through before 8 PM"]]
] as const;

export const recipes: Recipe[] = [
  {
    id: "molokhiyyah",
    name: "Molokhiyyah with Chicken and Rice",
    cookingTime: "About 90-120 minutes",
    ingredients: ["Chicken pieces", "Frozen or fresh molokhiyyah", "Rice", "Garlic", "Coriander", "Lemon", "Salt", "Black pepper", "Chicken stock or broth", "Ghee or oil", "Optional: onion, bay leaf, cardamom for boiling chicken"],
    steps: ["Boil chicken with onion, salt, pepper, bay leaf/cardamom if used.", "Keep broth for molokhiyyah.", "Cook rice separately.", "Heat molokhiyyah gently with chicken broth.", "Do not overboil molokhiyyah.", "Fry garlic and coriander in ghee/oil.", "Add garlic mix to molokhiyyah.", "Adjust salt and lemon.", "Portion rice, chicken, and molokhiyyah into containers.", "Clean kitchen fully after cooking."],
    storageInstructions: ["Cool slightly before sealing containers.", "Store in fridge.", "Keep rice and molokhiyyah separate if preferred."],
    cleanupReminders: ["Wash tools while food is simmering.", "Clean stove and splashes.", "Reset sink and counters.", "Put containers neatly in fridge."]
  },
  {
    id: "mansaf",
    name: "Mansaf",
    cookingTime: "About 90-120 minutes",
    ingredients: ["Lamb or chicken, depending on family preference", "Rice", "Jameed or yogurt sauce, depending on available ingredients", "Shrak bread or thin bread if available", "Almonds or pine nuts if requested", "Ghee", "Salt", "Black pepper", "Cardamom", "Bay leaf", "Onion"],
    steps: ["Boil meat/chicken with onion, salt, pepper, cardamom, and bay leaf.", "Cook rice separately.", "Prepare jameed/yogurt sauce carefully on low heat.", "Add cooked meat/chicken into sauce.", "Simmer gently.", "Toast nuts in ghee if requested.", "Portion rice and meat into containers.", "Keep sauce separate if needed to avoid soggy rice.", "Clean kitchen fully after cooking."],
    storageInstructions: ["Sauce should be stored separately if used for lunch containers.", "Rice should be cooled slightly before sealing.", "Store in fridge."],
    cleanupReminders: ["Wash pots and utensils by hand.", "Wipe sauce splashes quickly.", "Clean stove and counters.", "Keep fridge containers organized."]
  }
];

export const homeIngredientCategories = [
  {
    title: "House Food Standard",
    note: "Use whole, simple ingredients. Do not use ultra-processed foods unless the family specifically approves an exception.",
    items: [
      "No ultra-processed foods",
      "Prefer raw dairy, real butter/ghee, whole meats, seafood, eggs, rice, legumes, vegetables, fruits, nuts, seeds, herbs, spices, and simple condiments",
      "Check labels for added sugar, seed oils, artificial flavors, preservatives, and unnecessary fillers",
      "Use no-sugar versions where specified, especially soy sauce and fish sauce"
    ]
  },
  {
    title: "Raw Dairy, Cheese, and Fermented Dairy",
    items: [
      "Raw Goat Milk",
      "Raw Cow Milk",
      "Gouda Cheese",
      "Mozzarella Cheese",
      "Cream Cheese",
      "Cheddar Cheese",
      "Goat Cheese (Nabulsyeh)",
      "Parmesan Cheese",
      "Labneh Jarashyeh (Goat)",
      "Cow Labneh",
      "Yogurt",
      "Greek Yogurt",
      "Ayran",
      "Kefir",
      "Clotted Cream",
      "Full Fat Cream"
    ]
  },
  {
    title: "Fats and Oils",
    items: [
      "Butter (Kerrygold or Local)",
      "Goat Butter",
      "Cow Ghee",
      "Goat Ghee",
      "Olive Oil",
      "Avocado Oil",
      "Sesame Oil",
      "Peanut Oil",
      "Beef Tallow",
      "Duck Fat"
    ]
  },
  {
    title: "Eggs",
    items: ["Organic Free Range Eggs", "Quail Eggs"]
  },
  {
    title: "Meat, Poultry, Organs, and Broth",
    items: [
      "Chicken Breast",
      "Chicken Thighs",
      "Whole Chicken",
      "Lamb Meat (Chopped)",
      "Lamb Meat (Bone In)",
      "Chopped Beef",
      "Minced Meat (Beef)",
      "Kofta (Lamb and Beef)",
      "Lamb Liver",
      "Lamb Heart",
      "Lamb Kidney",
      "Lamb Testicles",
      "Beef Jerky",
      "Bones (For Bone Broth)",
      "Beef Stock",
      "Vegetable Stock"
    ]
  },
  {
    title: "Seafood",
    items: ["Salmon", "Tuna", "Seabream Fish", "Sardines", "Shrimps"]
  },
  {
    title: "Grains, Legumes, and Pantry Carbs",
    items: ["White Rice", "Brown Rice", "Quinoa", "Oats", "Lentils", "Beans", "Corn (For popcorn)"]
  },
  {
    title: "Vegetables and Herbs",
    items: [
      "Arugula (Rocca)",
      "Kale",
      "Romaine Lettuce",
      "Spinach",
      "Mint",
      "Celery",
      "Coriander (Cilantro)",
      "Parsley",
      "Rosemary",
      "Sage",
      "Fresh Ginger",
      "Broccoli",
      "Cauliflower",
      "Brussels Sprouts",
      "Cabbage",
      "Carrots",
      "Beets",
      "Sweet Potatoes",
      "Potatoes",
      "Garlic",
      "Onion (Red and Yellow)",
      "Shallots",
      "Green Onions (Scallions)",
      "Bell Peppers (All Colors)",
      "Green Peppers",
      "Eggplant",
      "Zucchini",
      "Pumpkin",
      "Squash",
      "Okra",
      "Green Beans",
      "Asparagus",
      "Mushrooms (All kinds)",
      "Cucumber",
      "Frozen Peas",
      "Tomatoes",
      "Avocado"
    ]
  },
  {
    title: "Fruits and Dried Fruit",
    items: [
      "Figs",
      "Oranges",
      "Mandarin Oranges",
      "Lemon",
      "Lime",
      "Grapefruit",
      "Pomegranate",
      "Strawberry",
      "Blueberry",
      "Blackberry",
      "Mulberry",
      "Raspberry",
      "Peach",
      "Cherries",
      "Apricot",
      "Mango",
      "Dates",
      "Dates Paste",
      "Banana",
      "Kiwi",
      "Guava",
      "Pineapple",
      "Apples",
      "Pears",
      "Watermelon",
      "Cantaloupe",
      "Grapes",
      "Raisins"
    ]
  },
  {
    title: "Nuts, Seeds, and Nut Products",
    items: [
      "Almond Butter",
      "Almond Flour",
      "Almonds",
      "Cashews",
      "Chestnuts",
      "Chia Seeds",
      "Flaxseeds",
      "Hemp Seeds",
      "Macadamia",
      "Pistachios",
      "Pumpkin Seeds",
      "Sunflower Seeds",
      "Walnuts",
      "Sesame Seeds",
      "Black Seeds"
    ]
  },
  {
    title: "Sweeteners and Treats",
    items: ["Date Sugar", "Dates Molasses", "Maple Syrups", "Honey", "White Sugar", "Dark Chocolate"]
  },
  {
    title: "Spices and Seasonings",
    items: [
      "Bay Leaves",
      "Black Pepper",
      "Cayenne Pepper",
      "Ceylon Cinnamon",
      "Cloves",
      "Coriander Seeds",
      "Curry Powder",
      "Fennel Seeds",
      "Fenugreek Seeds",
      "Garam Masala",
      "Ground Ginger",
      "Mustard Powder",
      "Nutmeg",
      "Onion Powder",
      "Oregano",
      "Paprika",
      "Red Pepper Flakes",
      "Saffron",
      "Salt",
      "Smoked Paprika",
      "Sumac",
      "Thyme",
      "Turmeric",
      "Peri-Peri Seasoning"
    ]
  },
  {
    title: "Condiments, Sauces, and Vinegars",
    items: [
      "Dijon Mustard",
      "Fish Sauce (No Sugar)",
      "Gochujang",
      "Pesto",
      "Pickled Jalapenos",
      "Soy Sauce (No Sugar)",
      "Sriracha Hot Sauce",
      "Tahini",
      "Apple Vinegar",
      "Balsamic Vinegar"
    ]
  },
  {
    title: "Drinks",
    items: ["Chamomile Tea", "Green Tea", "Black Tea", "Ginger Tea", "Kombucha", "Sparkling Water"]
  },
  {
    title: "Baking and Functional Ingredients",
    items: ["Cornstarch", "Whole Grain Wheat Flour", "Xanthan Gum", "Psyllium Husk", "Nutritional Yeast"]
  }
] as const;

export const stockItems: StockItem[] = [
  ...["Rice", "Oil", "Olive oil", "Ghee", "Butter", "Salt", "Black pepper", "Spices", "Tea", "Coffee", "Sugar", "Flour if used", "Food containers", "Aluminum foil", "Cling film"].map((name) => ({ id: `kitchen-${name.toLowerCase().replaceAll(" ", "-")}`, name, category: "Kitchen basics" })),
  ...["Eggs", "Yogurt", "Labneh", "Milk", "Cheese", "Bread", "Sardines"].map((name) => ({ id: `dairy-${name.toLowerCase().replaceAll(" ", "-")}`, name, category: "Dairy and breakfast" })),
  ...["Lemons", "Onions", "Potatoes", "Tomatoes", "Cucumbers", "Basic vegetables", "Garlic", "Herbs if used"].map((name) => ({ id: `produce-${name.toLowerCase().replaceAll(" ", "-")}`, name, category: "Fresh produce" })),
  ...["Dish soap", "Sponges", "Kitchen cloths", "Surface cleaner", "Floor cleaner if used", "Steam mop pads", "Trash bags", "Glass cleaner", "Bathroom cleaner"].map((name) => ({ id: `cleaning-${name.toLowerCase().replaceAll(" ", "-")}`, name, category: "Cleaning supplies" })),
  ...["Toilet paper", "Tissues", "Hand soap", "Shampoo", "Toothpaste", "Towels if tracked"].map((name) => ({ id: `bathroom-${name.toLowerCase().replaceAll(" ", "-")}`, name, category: "Bathroom supplies" })),
  ...["Laundry detergent", "Fabric softener if used", "Stain remover if used", "Hangers"].map((name) => ({ id: `laundry-${name.toLowerCase().replaceAll(" ", "-")}`, name, category: "Laundry items" })),
  ...["Toddler food items", "Toddler snacks", "Toddler cups", "Toddler wipes if used", "Toddler laundry items if specific"].map((name) => ({ id: `toddler-${name.toLowerCase().replaceAll(" ", "-")}`, name, category: "Toddler items" }))
];

export const deepCleaningTasks: DeepCleaningTask[] = [
  {
    id: "deep-kitchen-fridge",
    name: "Deep Clean 1 - Kitchen + Fridge",
    week: 1,
    sections: [
      { title: "Kitchen + Fridge", steps: ["Remove all fridge items", "Check expired/spoiled food", "Wipe fridge shelves", "Wipe fridge drawers", "Reorganize food by category", "Wipe fridge handles", "Clean freezer surface areas if needed", "Wipe kitchen cabinet fronts", "Clean stove deeply", "Clean backsplash", "Clean range hood exterior", "Wipe spice/oil area", "Organize food containers", "Check stock of rice, oil, olive oil, ghee, butter, eggs, yogurt, lemons, and basics", "Clean trash bin", "Fully reset kitchen"] }
    ]
  },
  {
    id: "deep-bathrooms-appliances",
    name: "Deep Clean 2 - Bathrooms + Appliances",
    week: 2,
    sections: [
      { title: "Main bathroom", steps: ["Deep clean toilet", "Deep clean sink and faucet", "Scrub shower area", "Clean floor corners", "Clean drain area", "Remove hair and buildup", "Wash bathroom trash bin", "Replace towels if needed", "Restock toilet paper, soap, shampoo, toothpaste, tissues"] },
      { title: "Guest bathroom", steps: ["Deep clean toilet", "Deep clean sink and faucet", "Clean mirror", "Clean floor corners", "Wash trash bin", "Restock toilet paper and soap", "Make it guest-ready"] },
      { title: "Appliances", steps: ["Clean washing machine drum and rubber seal", "Clean washing machine detergent drawer", "Leave washing machine door open to dry", "Clean oven interior if needed", "Clean oven door", "Clean microwave inside and outside", "Clean kettle exterior", "Clean toaster exterior and crumbs", "Wipe small appliances"] }
    ]
  },
  {
    id: "deep-closets-windows",
    name: "Deep Clean 3 - Closets + Windows",
    week: 3,
    sections: [
      { title: "Closets", steps: ["Reorganize main bedroom closet", "Reorganize toddler closet", "Fold and arrange clothes neatly", "Separate items that need ironing", "Remove empty hangers", "Wipe closet shelves", "Check if any clothes need washing", "Keep toddler clothes arranged by type"] },
      { title: "Windows", steps: ["Clean all 6 windows", "Wipe inside glass", "Wipe frames", "Wipe tracks if accessible", "Remove dust from ledges", "Clean fingerprints and visible dirt", "Report if outside cleaning is needed"] }
    ]
  }
];

export const majorMonthlyTasks: MajorMonthlyTask[] = [
  { id: "curtains", name: "Curtains", rotation: "Cycle 1", steps: ["Remove curtains carefully", "Wash all house curtains according to fabric instructions", "Hang curtains again to dry", "Make sure curtains are straight and properly placed", "Clean curtain rods if reachable", "Clean dust around curtain area"] },
  { id: "duvets-heavy-bedding", name: "Duvets and Heavy Bedding", rotation: "Cycle 2", steps: ["Wash duvets once per month", "Wash mattress protectors if needed", "Air pillows if instructed", "Replace bed sheets", "Make beds properly", "Ensure duvets are fully dry before use/storage"] },
  { id: "kitchen-cabinets", name: "Full Kitchen Cabinet Reorganization", rotation: "Cycle 3", steps: ["Empty selected kitchen cabinets", "Wipe shelves", "Reorganize dry food items", "Check expiry dates", "Arrange cooking supplies", "Clean container lids and storage boxes", "Report missing stock"] },
  { id: "windows-dust", name: "Full Window and Dust Treatment", rotation: "Cycle 4", steps: ["Deep clean all 6 windows", "Clean window frames and tracks", "Dust curtain areas", "Dust high surfaces where reachable", "Wipe doors and door frames", "Wipe skirting/baseboards if accessible"] },
  { id: "storage-seasonal", name: "Storage and Seasonal Reorganization", rotation: "Cycle 5", steps: ["Reorganize storage areas", "Separate unused items", "Fold and store seasonal clothes", "Organize spare bedding", "Organize cleaning supplies", "Report damaged, missing, or replacement items"] }
];
