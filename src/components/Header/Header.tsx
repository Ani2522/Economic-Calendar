import Image from "next/image";
import styles from "./Header.module.css";

export type NavLink = {
  label: string;
  href?: string;
  width?: number;
  left?: number;
};

type HeaderProps = {
  navLinks: NavLink[];
};

export function Header({ navLinks }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.bar}>
          <a className={styles.brand} href="#" aria-label="MeraDhan home">
            <Image
              src="/svgs/meradhan-logo.svg"
              alt="MeraDhan logo"
              width={236}
              height={60}
              priority
            />
          </a>

          <nav className={styles.nav} aria-label="Primary navigation">
            {navLinks.map(({ label, href = "#", width, left }) => (
              <a
                key={label}
                href={href}
                className={styles.navLink}
                style={{
                  width: width ? `${width}px` : undefined,
                  left: left ? `${left}px` : undefined,
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          <button type="button" className={styles.signupButton}>
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}

