import type { Clip } from "./types";

// Side-experiment / experiment video tiles. Ship empty — the sections that
// render these are hidden when the array is empty (plan §4.1.5, §4.2.5).
// TODO(Saurabh): add up to 6 clips per route, or leave the sections hidden.
export const clips = {
  mobile: [] as Clip[],
  engineering: [] as Clip[],
};
