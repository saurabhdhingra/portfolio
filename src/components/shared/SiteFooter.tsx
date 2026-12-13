import styles from "./SiteFooter.module.css";
import { profile } from "@/content/profile";

type SiteFooterProps = {
  /** Engineering footer uses lowercase labels. */
  lowercase?: boolean;
};

export default function SiteFooter({ lowercase }: SiteFooterProps) {
  const label = (text: string) => (lowercase ? text.toLowerCase() : text);

  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>© 2026 {profile.name}</p>
      <nav className={styles.links} aria-label="Elsewhere">
        <a href={`mailto:${profile.email}`}>{label("Email")}</a>
        <a href={profile.links.github} target="_blank" rel="noreferrer noopener">
          {label("GitHub")}
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer noopener">
          {label("LinkedIn")}
        </a>
        <a href={profile.links.leetcode} target="_blank" rel="noreferrer noopener">
          {label("LeetCode")}
        </a>
      </nav>
    </footer>
  );
}
