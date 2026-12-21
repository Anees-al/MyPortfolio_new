"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import styles from "./site-header.module.css";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const visibleNavigation = navigation.filter(
    (item) => item.href !== pathname,
  );

  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/" aria-label="Anees home">
        <span className={styles.brandIcon} aria-hidden="true">
          A
        </span>
        <span className={styles.brandName}>
          Anees<span className={styles.brandMark}></span>
        </span>
      </Link>
      <nav className={styles.navigation} aria-label="Main navigation">
        {visibleNavigation.map((item) =>
          item.href === "/contact" ? (
            <span
              className={`${styles.navLink} ${styles.contactLink} ${styles.disabledContactLink}`}
              key={item.href}
              aria-disabled="true"
            >
              {item.label}
              <ArrowUpRight
                className={styles.contactArrow}
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </span>
          ) : (
            <Link
              className={styles.navLink}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ),
        )}
      </nav>
    </header>
  );
}
