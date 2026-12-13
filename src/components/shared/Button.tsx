import type { ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "fill" | "light" | "outline";
  external?: boolean;
  /** Opens in a new tab (used for PDF résumés). */
  newTab?: boolean;
};

export default function Button({
  href,
  children,
  variant = "fill",
  external,
  newTab,
}: ButtonProps) {
  const tabProps =
    external || newTab
      ? { target: "_blank" as const, rel: "noreferrer noopener" }
      : {};
  return (
    <a href={href} className={`${styles.btn} ${styles[variant]}`} {...tabProps}>
      {children}
    </a>
  );
}
