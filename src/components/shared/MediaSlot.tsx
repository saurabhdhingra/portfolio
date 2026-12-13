import Image from "next/image";
import styles from "./MediaSlot.module.css";

type MediaSlotProps = {
  /** Image path under /public. Absent → dark placeholder with a label. */
  src?: string;
  /** Placeholder caption, and image alt fallback. */
  label: string;
  alt?: string;
  /** CSS aspect-ratio, e.g. "16 / 10". */
  ratio?: string;
  /** next/image sizes hint for the grid context. */
  sizes?: string;
  rounded?: boolean;
  /** Grayscale → colour on hover (model folio). */
  hoverColor?: boolean;
  className?: string;
};

export default function MediaSlot({
  src,
  label,
  alt,
  ratio = "16 / 10",
  sizes = "100vw",
  rounded,
  hoverColor,
  className,
}: MediaSlotProps) {
  const classes = [
    styles.slot,
    rounded ? styles.rounded : "",
    hoverColor ? styles.hoverColor : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} style={{ aspectRatio: ratio }}>
      {src ? (
        <Image src={src} alt={alt ?? label} fill sizes={sizes} className={styles.img} />
      ) : (
        <span className={styles.label} aria-hidden="true">
          {label}
        </span>
      )}
    </div>
  );
}
