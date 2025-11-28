import { Header, NavLink } from "@/components/Header/Header";
import { HeroSection } from "@/components/HeroSection/HeroSection";
import styles from "./page.module.css";

const navLinks: NavLink[] = [
  { label: "How it Works", width: 102, left: 439 },
  { label: "Products", width: 71, left: 587 },
  { label: "Tools", width: 42, left: 704 },
  { label: "Resources", width: 83, left: 792 },
  { label: "Login", width: 43, left: 921 },
];

const breadcrumbs = [
  { label: "Home", width: 48 },
  { label: "Resources", width: 83 },
  { label: "Economic Calendar", width: 158, isCurrent: true },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <Header navLinks={navLinks} />
      <HeroSection
        breadcrumbs={breadcrumbs}
        title="Economic"
        highlight="Calendar"
        description="Stay updated with key global economic events, interest rate decisions, and bond auctions."
      />
    </div>
  );
}
