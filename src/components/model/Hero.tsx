import styles from "./Hero.module.css";
import MediaSlot from "@/components/shared/MediaSlot";
import { profile } from "@/content/profile";
import { model } from "@/content/model";

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <h1 className={styles.name}>{profile.name.toLowerCase()}</h1>
      <MediaSlot
        label="Hero image"
        ratio="16 / 9"
        sizes="100vw"
        hoverColor
        className={styles.heroImage}
      />
      <p className={styles.tagline}>{model.tagline ?? "—"}</p>
    </section>
  );
}
