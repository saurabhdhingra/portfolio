import styles from "./EducationList.module.css";
import { education } from "@/content/education";

export default function EducationList() {
  return (
    <ul className={styles.list}>
      {education.map((item) => (
        <li key={item.id} className={styles.row}>
          {item.kind && <span className={styles.kind}>{item.kind}</span>}
          <h3 className={styles.school}>{item.school}</h3>
          <p className={styles.qualification}>{item.qualification}</p>
          {item.meta && <p className={styles.meta}>{item.meta}</p>}
        </li>
      ))}
    </ul>
  );
}
