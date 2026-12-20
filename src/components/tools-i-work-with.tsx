import { Code2, Server, Smartphone, Workflow } from "lucide-react";
import styles from "./tools-i-work-with.module.css";

const categories = [
  {
    number: "01",
    icon: Code2,
    name: "Frontend",
    type: "Technologies",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02",
    icon: Server,
    name: "Backend & APIs",
    type: "Technologies",
    items: ["JavaScript", "Node.js", "REST APIs", "Databases"],
  },
  {
    number: "03",
    icon: Smartphone,
    name: "Mobile",
    type: "Technologies",
    items: ["React Native", "Expo", "TypeScript", "Responsive UI"],
  },
  {
    number: "04",
    icon: Workflow,
    name: "Workflow",
    type: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export default function ToolsIWorkWith() {
  return (
    <section className={styles.section} aria-labelledby="tools-title">
      <div className={styles.content}>
        <header className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>My toolkit</p>
            <h2 id="tools-title">Tools I work with</h2>
          </div>
          <p className={styles.intro}>
            <span className={styles.introLead}>
              I’m most comfortable building modern React interfaces,
              integrating APIs and shaping reusable UI architecture.
            </span>
            <span>
              I keep expanding my skills across the application stack.
            </span>
          </p>
          <div className={styles.artwork} aria-hidden="true">
            <div className={styles.artworkOrbit}>
              <span className={styles.orbitMarker} />
            </div>
            <div className={styles.artworkCore}>{"{ }"}</div>
            <span className={`${styles.techToken} ${styles.tokenJs}`}>JS</span>
            <span className={`${styles.techToken} ${styles.tokenReact}`}>REACT</span>
            <span className={`${styles.techToken} ${styles.tokenApi}`}>API</span>
            <span className={`${styles.techToken} ${styles.tokenGit}`}>GIT</span>
          </div>
        </header>

        <div className={styles.categories}>
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <article className={styles.category} key={category.number}>
                <div className={styles.categoryHeading}>
                  <span className={styles.number}>{category.number}</span>
                  <p className={styles.categoryType}>{category.type}</p>
                </div>
                <div className={styles.categoryTitle}>
                  <span className={styles.categoryIcon}>
                    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3>{category.name}</h3>
                </div>
                <ul className={styles.items}>
                  {category.items.map((item) => (
                    <li className={styles.item} key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
