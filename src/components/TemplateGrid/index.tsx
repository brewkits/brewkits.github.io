import type {ReactNode} from 'react';
import {TEMPLATES} from '@site/src/data/templates';
import styles from '../LibraryGrid/styles.module.css';

/** Cards of the starter templates, in the look of LibraryGrid; every fact comes from src/data/templates.ts. */
export default function TemplateGrid(): ReactNode {
  return (
    <ul className={styles.grid}>
      {TEMPLATES.map((t) => (
        <li key={t.name} className={styles.card}>
          <div className={styles.meta}>
            <span className={styles.platform}>{t.platform}</span>
            <span className={styles.license}>{t.license}</span>
          </div>
          <h3 className={styles.name}>
            <a href={t.page ?? t.repo}>{t.name}</a>
          </h3>
          <p className={styles.summary}>{t.summary}</p>
          <div className={styles.links}>
            {t.page && <a href={t.page}>Project page</a>}
            <a href={t.repo} rel="noopener">GitHub</a>
            <a href={`${t.repo}/releases`} rel="noopener">Releases</a>
          </div>
        </li>
      ))}
    </ul>
  );
}
