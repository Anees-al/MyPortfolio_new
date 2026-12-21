import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./contact-cta.module.css";

export default function ContactCta() {
  return (
    <section className={styles.section} aria-labelledby="contact-cta-title">
      <div className={styles.panel}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Have a project in mind?</p>
          <h2 id="contact-cta-title">Let&apos;s create something thoughtful.</h2>
          <p className={styles.description}>
            Have an idea or a challenge? I&apos;d love to hear about it and
            explore how I can help.
          </p>
        </div>
        <button className={styles.link} type="button" disabled>
          Let&apos;s talk
          <ArrowUpRight
            className={styles.linkIcon}
            size={18}
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
