import type { Education } from "./types";

export const education: Education[] = [
  {
    id: "ggsipu",
    school: "USIC&T, GGSIPU",
    qualification: "B.Tech, Computer Science",
    meta: "Delhi · graduated Jun 2024 · CGPA 8.6",
  },
  {
    id: "ahlcon",
    school: "Ahlcon Public School",
    qualification: "CBSE Class 12",
    meta: "Delhi · 2020 · 92.4%",
  },
  {
    // TODO(Saurabh): keep or drop this row (plan §13.6). Real resume data.
    id: "test-scores",
    kind: "Test scores",
    school: "JEE Main 2020",
    qualification: "97.4 percentile",
    meta: "",
  },
];
