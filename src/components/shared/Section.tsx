import type { ReactNode } from "react";
import styles from "./Section.module.css";
import Reveal from "./Reveal";

type SectionProps = {
  id?: string;
  /** Mono eyebrow, e.g. "01 — Selected work" or "selected_work — 04". */
  eyebrow?: ReactNode;
  /** Keep eyebrow lowercase (engineering snake_case labels). */
  eyebrowCase?: "upper" | "lower";
  /** Optional large heading under the eyebrow. */
  heading?: ReactNode;
  children: ReactNode;
  className?: string;
};

export default function Section({
  id,
  eyebrow,
  eyebrowCase = "upper",
  heading,
  children,
  className,
}: SectionProps) {
  return (
    <section id={id} className={`${styles.section} ${className ?? ""}`}>
      {(eyebrow || heading) && (
        <Reveal className={styles.head}>
          {eyebrow && (
            <p className={`${styles.eyebrow} ${eyebrowCase === "lower" ? styles.lower : ""}`}>
              {eyebrow}
            </p>
          )}
          {heading && <h2 className={styles.heading}>{heading}</h2>}
        </Reveal>
      )}
      {children}
    </section>
  );
}
