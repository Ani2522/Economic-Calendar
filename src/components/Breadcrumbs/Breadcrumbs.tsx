import styles from "./Breadcrumbs.module.css";

export type BreadcrumbItem = {
  label: string;
  width?: number;
  isCurrent?: boolean;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <ol className={styles.list}>
        {items.map((item, index) => (
          <li key={item.label} className={styles.item}>
            {item.isCurrent ? (
              <span
                className={styles.current}
                style={item.width ? ({ width: `${item.width}px` } as const) : undefined}
              >
                {item.label}
              </span>
            ) : (
              <a
                href="#"
                className={styles.link}
                style={item.width ? ({ width: `${item.width}px` } as const) : undefined}
              >
                {item.label}
              </a>
            )}
            {index !== items.length - 1 && <span className={styles.divider}>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

