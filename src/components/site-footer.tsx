import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  return (
    <footer className={`site-footer ${styles.footer}`}>
      <div className={styles.identity}>
        <span className={styles.wordmark}>
          Anees<span className={styles.brandMark}>.</span>
        </span>
        <p className={styles.copyright}>© 2026 Anees. All rights reserved.</p>
      </div>
      <span
        className={`${styles.contactLink} ${styles.disabledContactLink}`}
        aria-disabled="true"
      >
        Say hello
        <ArrowUpRight
          className={styles.arrow}
          size={16}
          aria-hidden="true"
        />
      </span>
    </footer>
  );
}
