"use client";

import styles from "./ClipGrid.module.css";
import type { Clip } from "@/content/types";

type ClipGridProps = {
  clips: Clip[];
  /** "9 / 16" (mobile experiments) or "16 / 10" (engineering experiments). */
  ratio?: string;
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function ClipGrid({ clips, ratio = "9 / 16" }: ClipGridProps) {
  if (clips.length === 0) return null;

  function play(el: HTMLVideoElement) {
    if (prefersReducedMotion()) return;
    void el.play().catch(() => {});
  }

  function stop(el: HTMLVideoElement) {
    el.pause();
    el.currentTime = 0;
  }

  return (
    <ul className={styles.grid}>
      {clips.map((clip) => (
        <li key={clip.id} className={styles.tile} style={{ aspectRatio: ratio }}>
          <video
            className={styles.video}
            src={clip.src}
            poster={clip.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-label={clip.label}
            onMouseEnter={(e) => play(e.currentTarget)}
            onMouseLeave={(e) => stop(e.currentTarget)}
            onFocus={(e) => play(e.currentTarget)}
            onBlur={(e) => stop(e.currentTarget)}
            tabIndex={0}
          />
        </li>
      ))}
    </ul>
  );
}
