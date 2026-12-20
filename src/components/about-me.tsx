import { Sparkles } from "lucide-react";
import styles from "./about-me.module.css";

export default function AboutMe() {
  return (
    <section className={styles.section} aria-labelledby="about-title">
      <div className={styles.suspension}>
        <span className={styles.pin} aria-hidden="true" />
        <span className={styles.thread} aria-hidden="true" />
        <div className={styles.content}>
          <header className={styles.heading}>
            <p className={styles.eyebrow}>About me</p>
            <div className={styles.titleRow}>
              <Sparkles
                className={styles.titleIcon}
                size={30}
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <h2 id="about-title">
                Curious by nature.
                <br />
                Practical by design.
              </h2>
            </div>
          </header>

          <div className={styles.copy}>
            <p>
              I&apos;m a developer who cares about how software feels to use and
              how it works under the hood. I enjoy breaking down complex
              requirements, building reusable components and collaborating to
              turn ideas into reliable products.
            </p>
            <p>
              My primary focus is React development. I&apos;m also interested in
              mobile development and the backend foundations that make complete
              applications work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
