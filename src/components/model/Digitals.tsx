import styles from "./Digitals.module.css";
import MediaSlot from "@/components/shared/MediaSlot";
import Reveal from "@/components/shared/Reveal";
import { model } from "@/content/model";

export default function Digitals() {
  return (
    <ul className={styles.grid}>
      {model.digitals.map((item) => (
        <li key={item.label}>
          <Reveal>
            <MediaSlot
              src={item.src}
              label={item.label}
              ratio="3 / 4"
              sizes="(max-width: 640px) 50vw, 25vw"
            />
            <p className={styles.caption}>{item.label}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
