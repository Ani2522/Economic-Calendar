'use client';

import Image from "next/image";
import { useState } from "react";
import styles from "./DateFilterBar.module.css";

const dateFilters = [
  "Yesterday",
  "Today",
  "Tomorrow",
  "This Week",
  "Next Week",
  "This Month",
];

export function DateFilterBar() {
  const [activeFilter, setActiveFilter] = useState("Today");

  return (
    <div className={styles.container} role="tablist" aria-label="Date filters">
      <div className={styles.filters}>
        {dateFilters.map((label) => (
          <button
            key={label}
            type="button"
            className={`${styles.chip} ${activeFilter === label ? styles.active : ""}`}
            onClick={() => setActiveFilter(label)}
            role="tab"
            aria-selected={activeFilter === label}
          >
            {label}
          </button>
        ))}
      </div>
      <button type="button" className={styles.filterButton}>
        <span className={styles.filterIcon} aria-hidden="true">
          <Image src="/svgs/filter.png" alt="" width={14} height={14} />
        </span>
        Filters
      </button>
    </div>
  );
}

