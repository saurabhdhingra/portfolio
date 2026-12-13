import styles from "./FactStrip.module.css";
import Reveal from "@/components/shared/Reveal";
import { facts } from "@/content/facts";

export default function FactStrip() {
  return (
    <Reveal>
      <dl className={styles.strip}>
        {facts.map((fact) => (
          <div key={fact.label} className={styles.item}>
            <dt className={styles.n}>{fact.n}</dt>
            <dd className={styles.label}>{fact.label}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
