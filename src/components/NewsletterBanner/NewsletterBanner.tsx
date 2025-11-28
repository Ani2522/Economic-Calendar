import styles from "./NewsletterBanner.module.css";

export function NewsletterBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.content}>
        <div className={styles.copy}>
          <p className={styles.title}>Stay up-to-date with market updates!</p>
          <p className={styles.subtitle}>Subscribe to our newsletter!</p>
        </div>
        <form className={styles.form}>
          <label className={styles.visuallyHidden} htmlFor="newsletter-email">
            Email address
          </label>
          <div className={styles.inputGroup}>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Your Email ID"
              className={styles.emailInput}
              required
            />
            <button type="submit" className={styles.subscribeButton}>
              Subscribe
            </button>
          </div>
          <p className={styles.disclaimer}>
            By clicking on “Subscribe” button, I agree to MeraDhan’s Privacy Policy and Terms of Use.
          </p>
        </form>
      </div>
    </section>
  );
}

