import type { Metadata } from "next";
import { FolderKanban } from "lucide-react";
import { projects } from "../../data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of Anees's projects.",
};

export default function ProjectsPage() {
  return (
    <main className="page-content">
      <header className="page-heading">
        <p className="eyebrow">Selected work</p>
        <h1>Projects</h1>
        <p>
          A collection of things I&apos;ve been working on. More details will
          appear here as projects are added.
        </p>
      </header>

      <section className="project-grid" aria-label="Project list">
        {projects.length > 0 ? (
          projects.map((project) => (
            <article className="project-card" key={project.title}>
              <span className="project-year">{project.year}</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </article>
          ))
        ) : (
          <div className="empty-state">
            <span className="empty-icon">
              <FolderKanban size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h2>Work in progress</h2>
            <p>Add portfolio entries in <code>src/data/projects.ts</code>.</p>
          </div>
        )}
      </section>
    </main>
  );
}
