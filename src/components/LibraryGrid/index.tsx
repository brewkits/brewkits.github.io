import type {MouseEvent, ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {LIBRARIES} from '@site/src/data/libraries';
import styles from './styles.module.css';

/** Spotlight that follows the pointer; purely visual, no data. */
function spot(e: MouseEvent<HTMLElement>): void {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

/** Card grid of all libraries; every fact comes from src/data/libraries.ts. `bento` gives the home page its uneven layout. */
export default function LibraryGrid({bento = false}: {bento?: boolean}): ReactNode {
  return (
    <ul className={`${styles.grid} ${bento ? styles.bento : ''}`}>
      {LIBRARIES.map((lib, i) => (
        <li key={lib.slug} className={`${styles.card} ${bento ? styles[`b${i}`] : ''}`} onMouseMove={spot}>
          <div className={styles.meta}>
            <span className={styles.platform}>{lib.platform}</span>
            <span className={styles.license}>{lib.license}</span>
          </div>
          <h3 className={styles.name}>
            <Link to={`/libraries/${lib.slug}`}>{lib.name}</Link>
          </h3>
          <p className={styles.summary}>{lib.summary}</p>
          {bento && i === 0 && <pre className={styles.snippet}>{lib.install.code.split('\n').slice(0, 2).join('\n')}</pre>}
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
