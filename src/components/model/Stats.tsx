import styles from "./Stats.module.css";
import { model } from "@/content/model";

export default function Stats() {
  return (
    <dl className={styles.list}>
      {model.stats.map((stat) => (
        <div key={stat.k} className={styles.row}>
          <dt className={styles.k}>{stat.k}</dt>
          <dd className={styles.v}>{stat.v}</dd>
        </div>
      ))}
    </dl>
  );
}
