import styles from "./ContactBlock.module.css";
import Button from "./Button";
import CopyEmailButton from "./CopyEmailButton";
import { profile } from "@/content/profile";

type ContactBlockProps = {
  variant: "mobile" | "engineering" | "model";
  heading: string;
  copy: string;
  email: string;
  subject: string;
  /** Label on the mailto button. */
  primaryLabel: string;
  /** Mobile shows a résumé download button. */
  resumeHref?: string;
  showSocials?: boolean;
};

export default function ContactBlock({
  variant,
  heading,
  copy,
  email,
  subject,
  primaryLabel,
  resumeHref,
  showSocials,
}: ContactBlockProps) {
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  const primaryVariant = variant === "mobile" ? "light" : "fill";

  return (
    <div className={styles.block}>
      <h2 className={styles.heading}>{heading}</h2>
      {copy && <p className={styles.copy}>{copy}</p>}

      <div className={styles.actions}>
        <Button href={mailto} variant={primaryVariant}>
          {primaryLabel}
        </Button>
        {resumeHref && (
          <Button href={resumeHref} variant="outline" newTab>
            Download résumé — PDF
          </Button>
        )}
        <CopyEmailButton email={email} />
      </div>

      {showSocials && (
        <nav className={styles.socials} aria-label="Profiles">
          <a href={profile.links.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <a href={profile.links.leetcode} target="_blank" rel="noreferrer noopener">
            LeetCode
          </a>
        </nav>
      )}
    </div>
  );
}
