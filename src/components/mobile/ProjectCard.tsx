import styles from "./ProjectCard.module.css";
import MediaSlot from "@/components/shared/MediaSlot";
import Tag, { TagRow } from "@/components/shared/Tag";
import Reveal from "@/components/shared/Reveal";
import type { Project } from "@/content/types";

type ProjectCardProps = {
  project: Project;
  index: number;
};

const cardSizes = "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw";

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const links = project.links ?? [];
  const singleLink = links.length === 1 ? links[0] : undefined;

  const inner = (
    <article className={styles.card}>
      <MediaSlot
        src={project.image}
        label={project.imageLabel ?? project.title}
        ratio="16 / 10"
        sizes={cardSizes}
      />
      <div className={styles.body}>
        <span className={styles.number}>{number}</span>
        <h3 className={styles.title}>{project.title}</h3>
        {project.subtitle && <p className={styles.subtitle}>{project.subtitle}</p>}
        <p className={styles.copy}>{project.copy}</p>
        <TagRow>
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </TagRow>
        {links.length > 1 && (
          <p className={styles.links}>
            {links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer noopener">
                {link.label} ↗
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );

  // A single store/repo URL makes the whole card a link.
  if (singleLink) {
    return (
      <Reveal>
        <a
          className={styles.cardLink}
          href={singleLink.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${project.title} — ${singleLink.label}`}
        >
          {inner}
        </a>
      </Reveal>
    );
  }

  return <Reveal>{inner}</Reveal>;
}
