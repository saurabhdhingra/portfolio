import type { ReactNode } from "react";
import styles from "./SiteHeader.module.css";

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

type SiteHeaderProps = {
  brand: ReactNode;
  nav: NavItem[];
  /** Trailing link: route switcher (→) or external (Instagram). */
  trailing?: NavItem;
  /** Add a bottom rule (engineering header). */
  ruled?: boolean;
};

function linkProps(item: NavItem) {
  return item.external
    ? { href: item.href, target: "_blank" as const, rel: "noreferrer noopener" }
    : { href: item.href };
}

export default function SiteHeader({ brand, nav, trailing, ruled }: SiteHeaderProps) {
  return (
    <header className={`${styles.header} ${ruled ? styles.ruled : ""}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand}>
          {brand}
        </a>
        <nav className={styles.nav} aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} className={styles.link} {...linkProps(item)}>
              {item.label}
            </a>
          ))}
          {trailing && (
            <a key={trailing.href} className={styles.trailing} {...linkProps(trailing)}>
              {trailing.label}
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
