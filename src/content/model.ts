import type { ModelContent } from "./types";

// Model portfolio content. Ships with placeholder slots and "—" stats
// exactly as the v3 design shows them. TODO(Saurabh): photos, real stats,
// Instagram handle, booking email (plan §13.7).
export const model: ModelContent = {
  stats: [
    { k: "Height", v: "—" },
    { k: "Bust / Chest", v: "—" },
    { k: "Waist", v: "—" },
    { k: "Hips", v: "—" },
    { k: "Hair", v: "—" },
    { k: "Eyes", v: "—" },
  ],
  folio: [
    { label: "Editorial 1", ratio: "3 / 4" },
    { label: "Editorial 2", ratio: "3 / 4" },
    { label: "Editorial 3", ratio: "3 / 4" },
    { label: "Editorial 4", ratio: "3 / 4" },
    { label: "Editorial 5", ratio: "3 / 4" },
    { label: "Editorial 6", ratio: "3 / 4" },
  ],
  digitals: [
    { label: "Front" },
    { label: "Profile" },
    { label: "Full length" },
    { label: "Headshot" },
  ],
  // instagram: TODO(Saurabh)
  // bookingEmail: TODO(Saurabh) — main email or a separate one.
};
