import Image from "next/image";
import styles from "./Footer.module.css";
import FacebookIcon from "@/svgs/facebook.png";
import YoutubeIcon from "@/svgs/youtube 1.png";
import TwitterIcon from "@/svgs/twitter 1.png";
import LinkedinIcon from "@/svgs/linkedin 1.png";
import InstagramIcon from "@/svgs/instagram 1.png";
import LocationIcon from "@/svgs/location-dot.png";
import EnvelopeIcon from "@/svgs/envelope.png";

const products = ["Bonds", "Fixed Deposits", "DhanGPT", "Return Calculator"];
const company = ["About Us", "Contact Us", "Career", "Media Kit", "Press", "News"];
const resources = ["Blog", "Tutorials", "Newsletter", "Events", "Help Center", "Support"];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p className={styles.disclaimer}>
          Disclaimer : Investments in debt securities/ municipal debt securities/ securitised debt instruments are
          subject to risks including delay and/ or default in payment. Read all the offer related documents carefully.
        </p>
        <div className={styles.divider} />
        <div className={styles.content}>
          <div className={styles.brandColumn}>
            <p className={styles.brand}>MeraDhan</p>
            <div className={styles.socials}>
              <Image src={FacebookIcon} alt="Facebook" />
              <Image src={YoutubeIcon} alt="YouTube" />
              <Image src={TwitterIcon} alt="Twitter" />
              <Image src={LinkedinIcon} alt="LinkedIn" />
              <Image src={InstagramIcon} alt="Instagram" />
            </div>
            <div className={styles.contactRow}>
              <Image
                src={LocationIcon}
                alt=""
                aria-hidden="true"
                className={`${styles.contactIconImage} ${styles.location}`}
              />
              <p>
                D 2703, Ashok Tower, Dr SSR Road, Parel (East)
                <br />
                Mumbai - 400012, Maharashtra
              </p>
            </div>
            <div className={styles.contactRow}>
              <Image
                src={EnvelopeIcon}
                alt=""
                aria-hidden="true"
                className={`${styles.contactIconImage} ${styles.mail}`}
              />
              <p>contact@meradhan.co</p>
            </div>
          </div>
          <div className={styles.linkColumns}>
            <FooterLinks title="Products" links={products} />
            <FooterLinks title="Company" links={company} />
            <FooterLinks title="Resources" links={resources} />
          </div>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className={styles.bottomBarInner}>
          <span>© 2024 MeraDhan. All Rights Reserved.</span>
          <div className={styles.bottomLinks}>
            {["Terms of Use", "Privacy Policy", "Cookie Policy"].map((item) => (
              <a key={item} href="#" aria-label={item}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

type FooterLinksProps = {
  title: string;
  links: string[];
};

function FooterLinks({ title, links }: FooterLinksProps) {
  return (
    <div className={styles.linkColumn}>
      <p className={styles.columnTitle}>{title}</p>
      <ul>
        {links.map((link) => (
          <li key={link}>
            <a href="#" aria-label={link}>
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

