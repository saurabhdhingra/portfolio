import styles from "./DeviceStack.module.css";
import MediaSlot from "@/components/shared/MediaSlot";

const screens = [
  { label: "Home screen", offset: 0 },
  { label: "Live tracking", offset: -22 },
  { label: "Checkout", offset: -44 },
];

export default function DeviceStack() {
  return (
    <div className={styles.stack} aria-hidden="true">
      {screens.map((screen, i) => (
        <div
          key={screen.label}
          className={`${styles.phone} ${i === 2 ? styles.third : ""}`}
          style={{ transform: `translateY(${screen.offset}px)` }}
        >
          <div className={styles.frame}>
            <MediaSlot
              label={screen.label}
              ratio="9 / 19.5"
              sizes="160px"
              className={styles.screen}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
