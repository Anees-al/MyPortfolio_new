import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import HeroOrbitalVisual from "./hero-orbital-visual";
import styles from "./home-hero.module.css";

export default function HomeHero() {
  return (
    <main className="page-content home-page">
      <section className={`hero ${styles.hero}`} aria-labelledby="home-title">
        <div
          className="mb-8 flex flex-wrap items-center gap-3"
          aria-label="Professional roles"
        >
          <span className="h-px w-8 bg-[#2563EB]" aria-hidden="true" />
          <p className={styles.roleAccent}>
            JavaScript Developer
          </p>
          <span className="h-1 w-1 rounded-full bg-[#2563EB]" aria-hidden="true" />
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
            Software Engineer
          </p>
          <span className="h-px w-8 bg-[#2563EB]" aria-hidden="true" />
        </div>

        <h1 className={styles.title} id="home-title">
          Building digital
          <br />
          <span className={styles.highlight}>experiences that move.</span>
        </h1>
        <p className={styles.description}>
          I&apos;m a React-focused full-stack JavaScript developer who enjoys
          turning complex ideas into thoughtful digital products — across web,
          mobile, and the systems that power them.
        </p>
        <div className="button-row">
          <Link className="button button-primary" href="/projects">
            Explore projects
            <ArrowUpRight
              className={styles.projectLinkIcon}
              size={16}
              aria-hidden="true"
            />
          </Link>
          <button className="button button-secondary" type="button" disabled>
            <Mail
              className={styles.contactLinkIcon}
              size={16}
              aria-hidden="true"
            />
            Let&apos;s connect
          </button>
        </div>

        <div
          className={styles.profileMeta}
          role="group"
          aria-label="Profile details"
        >
          <div className={styles.metaItem}>
            <p className={styles.metaLabel}>Based in</p>
            <p className={styles.metaValue}>Kerala, India</p>
          </div>
          <span className={styles.metaDivider} aria-hidden="true" />
          <div className={styles.metaItem}>
            <p className={styles.metaLabel}>Currently at</p>
            <p className={styles.metaValue}>Smartrabbitz Innovation</p>
          </div>
        </div>
      </section>

      <HeroOrbitalVisual />
    </main>
  );
}
