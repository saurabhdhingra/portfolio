import styles from "./DomainRow.module.css";
import Tag, { TagRow } from "@/components/shared/Tag";
import Reveal from "@/components/shared/Reveal";
import type { Domain } from "@/content/types";

export default function DomainRow({ domain }: { domain: Domain }) {
  return (
    <Reveal className={styles.row}>
      <span className={styles.number}>{domain.number}</span>
      <h3 className={styles.title}>{domain.title}</h3>
      <div className={styles.body}>
        <p className={styles.copy}>{domain.copy}</p>
        <TagRow>
          {domain.tags.map((tag) => (
            <Tag key={tag} variant="filled">
              {tag}
            </Tag>
          ))}
        </TagRow>
      </div>
    </Reveal>
  );
}
