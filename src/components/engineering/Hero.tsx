import styles from "./Hero.module.css";
import Button from "@/components/shared/Button";
import { profile } from "@/content/profile";

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={`${styles.inner} rise`}>
        <p className={styles.eyebrow}>{profile.engineering.eyebrow}</p>
        <h1 className={styles.h1}>
          Software that holds
          <br />
          when the load arrives.
        </h1>
        <p className={styles.lede}>{profile.engineering.lede}</p>
        <div className={styles.actions}>
          <Button href="#work" variant="fill">
            selected_work
          </Button>
          <Button href={profile.resumes.engineering} variant="outline" newTab>
            resume.pdf
          </Button>
        </div>
      </div>
    </section>
  );
}
