import styles from "./ProjectTable.module.css";
import Tag, { TagRow } from "@/components/shared/Tag";
import Reveal from "@/components/shared/Reveal";
import type { Project } from "@/content/types";

export default function ProjectTable({ projects }: { projects: Project[] }) {
  return (
    <div className={styles.table}>
      <div className={styles.headerRow} aria-hidden="true">
        <span>#</span>
        <span>project</span>
        <span className={styles.yearHead}>year</span>
      </div>
      <ul>
        {projects.map((project, i) => {
          const link = project.links?.[0];
          const number = String(i + 1).padStart(2, "0");
          return (
            <li key={project.id}>
              <Reveal className={styles.row}>
                <span className={styles.number}>{number}</span>
                <div className={styles.cell}>
                  {link ? (
                    <a
                      className={styles.title}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {project.title} ↗
                    </a>
                  ) : (
                    <span className={styles.title}>{project.title}</span>
                  )}
                  <p className={styles.copy}>{project.copy}</p>
                  <TagRow>
                    {project.tags.map((tag) => (
                      <Tag key={tag} variant="filled">
                        {tag}
                      </Tag>
                    ))}
                  </TagRow>
                </div>
                <span className={styles.yearVal}>{project.year ?? "—"}</span>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
