import styles from "./Tag.module.css";

type TagProps = {
  children: React.ReactNode;
  /** "outline" (mobile) or "filled" (engineering surface). */
  variant?: "outline" | "filled";
};

export default function Tag({ children, variant = "outline" }: TagProps) {
  return <li className={`${styles.tag} ${styles[variant]}`}>{children}</li>;
}

export function TagRow({ children }: { children: React.ReactNode }) {
  return <ul className={styles.row}>{children}</ul>;
}
