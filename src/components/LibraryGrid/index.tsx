import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {LIBRARIES} from '@site/src/data/libraries';
import styles from './styles.module.css';

/** Card grid of all libraries; every fact comes from src/data/libraries.ts. */
export default function LibraryGrid(): ReactNode {
  return (
    <ul className={styles.grid}>
      {LIBRARIES.map((lib) => (
        <li key={lib.slug} className={styles.card}>
          <div className={styles.meta}>
            <span className={styles.platform}>{lib.platform}</span>
            <span className={styles.license}>{lib.license}</span>
          </div>
          <h3 className={styles.name}>
            <Link to={`/libraries/${lib.slug}`}>{lib.name}</Link>
          </h3>
          <p className={styles.summary}>{lib.summary}</p>
          <div className={styles.links}>
            <Link to={`/libraries/${lib.slug}`}>Details</Link>
            <a href={lib.repo} rel="noopener">GitHub</a>
            <a href={lib.registry.url} rel="noopener">{lib.platform === 'Kotlin Multiplatform' ? 'Maven Central' : 'pub.dev'}</a>
          </div>
        </li>
      ))}
    </ul>
  );
}
