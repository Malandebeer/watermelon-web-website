import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { Logo } from "@/components/logo";
import { BrowserFrame } from "@/components/ui/primitives";
import type { Project } from "@/components/home/projects";
import styles from "@/app/home.module.css";

/** Client sites as a plain list: screenshot, name, one line, a link to the live site. */
export function WorkStack({ projects }: { projects: readonly Project[] }) {
  return (
    <ol className={styles.stack}>
      {projects.map((project) => (
        <li key={project.title} className={styles.stackSlot}>
          <article className={styles.stackCard}>
            <div className={styles.stackMeta}>
              {project.sister ? (
                <p className={`${styles.stackKind} ${styles.stackSister}`}>
                  <Logo size={26} title="" />
                  {project.kind}
                </p>
              ) : null}
              <h3 className={styles.stackTitle}>{project.title}</h3>
              <p className={styles.stackSummary}>{project.summary}</p>
              <a
                className={styles.stackLink}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit {project.domain}
                <ArrowUpRight aria-hidden="true" />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
            <div className={styles.stackShot}>
              <BrowserFrame
                src={project.image}
                domain={project.domain}
                alt={`${project.title} homepage`}
                sizes="(max-width: 900px) 92vw, 60vw"
              />
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
