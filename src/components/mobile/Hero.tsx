import styles from "./Hero.module.css";
import Button from "@/components/shared/Button";
import DeviceStack from "./DeviceStack";
import { profile } from "@/content/profile";

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={`${styles.copy} rise`}>
        <p className={styles.eyebrow}>{profile.mobile.eyebrow}</p>
        <h1 className={styles.h1}>
          Interfaces that feel
          <br />
          <span className={styles.faint}>like they weigh something.</span>
        </h1>
        <p className={styles.lede}>{profile.mobile.lede}</p>
        <div className={styles.actions}>
          <Button href="#work" variant="light">
            See the work
          </Button>
          <Button href={profile.resumes.mobile} variant="outline" newTab>
            Résumé
          </Button>
        </div>
      </div>
      <div className={`${styles.visual} rise-visual`}>
        <DeviceStack />
      </div>
    </section>
  );
}
