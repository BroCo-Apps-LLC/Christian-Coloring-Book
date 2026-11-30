/* Age bands, from the Project Charter (Section 3.1). One list for the whole site.
   The Advent book (The Christmas Story) is the only product outside these bands:
   its editions are Ages 5–8 and Ages 9–11.
   status: "launch" = first monthly books; "development" = being made now;
           "planned" = later, as revenue allows. */
export type Band = { id: string; letter: string; name: string; ages: string; status: "launch" | "development" | "planned" };

export const BANDS: Band[] = [
  { id: "2-3",   letter: "A", name: "Little Lambs",  ages: "2–3",   status: "development" },
  { id: "4-5",   letter: "B", name: "Explorers",     ages: "4–5",   status: "launch" },
  { id: "6-8",   letter: "C", name: "Adventurers",   ages: "6–8",   status: "launch" },
  { id: "9-11",  letter: "D", name: "Trailblazers",  ages: "9–11",  status: "launch" },
  { id: "12-14", letter: "E", name: "Seekers",       ages: "12–14", status: "development" },
  { id: "15-17", letter: "F", name: "Disciples",     ages: "15–17", status: "planned" },
  { id: "18-21", letter: "G", name: "Young Adults",  ages: "18–21", status: "planned" },
];

/* Bands a parent can pick on the waitlist: launch bands plus the ones in development. */
export const WAITLIST_BANDS = BANDS.filter((b) => b.status !== "planned");
