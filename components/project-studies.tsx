import Image from "next/image";
import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/chevron-right.mjs";
import { caseStudies } from "@/data/case-studies";
import styles from "./editorial.module.css";

export function ProjectStudies() {
  return (
    <div className={styles.projectGrid}>
      {caseStudies.map((study) => (
        <article className={styles.project} key={study.slug}>
          <div className={styles.projectImage}>
            <Image
              src={study.project.image}
              alt=""
              width={1348}
              height={926}
              sizes="(max-width: 767px) 90vw, 45vw"
            />
          </div>
          <h3>
            <Link href={`/work/${study.slug}`}>{study.project.title}</Link>
          </h3>
          <p>{study.introduction}</p>
          <Link className={styles.textLink} href={`/work/${study.slug}`}>
            Read the {study.project.title} case study{" "}
            <ArrowRight aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}
