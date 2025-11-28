import { BreadcrumbItem, Breadcrumbs } from "../Breadcrumbs/Breadcrumbs";
import { DateFilterBar } from "../DateFilterBar/DateFilterBar";
import { EventTable } from "../EventTable/EventTable";
import { NewsletterBanner } from "../NewsletterBanner/NewsletterBanner";
import { Footer } from "../Footer/Footer";
import styles from "./HeroSection.module.css";

type HeroSectionProps = {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  highlight: string;
  description: string;
};

export function HeroSection({
  breadcrumbs,
  title,
  highlight,
  description,
}: HeroSectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.wrapper}>
        <div className={styles.body}>
          <Breadcrumbs items={breadcrumbs} />
          <div className={styles.breadcrumbDivider} />
          <div className={styles.copy}>
            <h1 className={styles.title}>
              <span className={styles.titleMain}>{title}</span>
              <span className={styles.titleAccent}>{highlight}</span>
            </h1>
            <p className={styles.subtitle}>{description}</p>
            <div className={styles.filterBar}>
              <DateFilterBar />
            </div>
            <div className={styles.tableSection}>
              <EventTable />
            </div>
          </div>
        </div>
      </div>
      <NewsletterBanner />
      <Footer />
    </section>
  );
}

