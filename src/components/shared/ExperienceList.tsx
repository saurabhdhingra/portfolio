import styles from "./ExperienceList.module.css";
import Reveal from "./Reveal";
import { experience } from "@/content/experience";

type ExperienceListProps = {
  variant: "mobile" | "engineering";
};

export default function ExperienceList({ variant }: ExperienceListProps) {
  return (
    <ol className={styles.list}>
      {experience.map((item) => (
        <li key={item.id}>
          <Reveal className={styles.row}>
            <span className={styles.when}>{item.when}</span>
            <div className={styles.body}>
              <h3 className={styles.role}>
                {item.role} <span className={styles.org}>· {item.org}</span>
              </h3>
              <p className={styles.copy}>
                {variant === "mobile" ? item.mobileCopy : item.engineeringCopy}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
