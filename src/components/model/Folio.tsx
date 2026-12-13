import styles from "./Folio.module.css";
import MediaSlot from "@/components/shared/MediaSlot";
import Reveal from "@/components/shared/Reveal";
import { model } from "@/content/model";

export default function Folio() {
  return (
    <ul className={styles.grid}>
      {model.folio.map((item) => (
        <li key={item.label}>
          <Reveal>
            <MediaSlot
              src={item.src}
              label={item.label}
              ratio={item.ratio}
              hoverColor
              sizes="(max-width: 640px) 50vw, 33vw"
            />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
