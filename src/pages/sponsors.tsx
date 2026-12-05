import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Head from '@docusaurus/Head';
import LibraryGrid from '@site/src/components/LibraryGrid';
import styles from './sponsors.module.css';

/** Plain support page: how to support the work and what it covers. No unsourced claims or sponsor perks are promised. */
export default function Sponsors(): ReactNode {
  return (
    <Layout title="Support BrewKits" description="Support the maintenance of BrewKits open-source Flutter and Kotlin Multiplatform libraries.">
      <Head>
        <link rel="canonical" href="https://brewkits.dev/sponsors" />
      </Head>
      <main className="container margin-vert--lg">
        <header className={styles.head}>
          <Heading as="h1">Support BrewKits</Heading>
          <p>
            The libraries below are free and open source. Support goes toward keeping them maintained: answering issues, fixing bugs
            and shipping releases.
          </p>
          <div className={styles.buttons}>
            <a className="button button--primary button--lg" href="https://www.buymeacoffee.com/brewkits" rel="noopener">
              Buy Me a Coffee
            </a>
            <a className="button button--secondary button--lg" href="https://www.patreon.com/brewkits" rel="noopener">
              Patreon
            </a>
          </div>
          <p className={styles.note}>One-time or recurring, whichever the platform you choose offers. Support does not change a library's license or give access to private code.</p>
        </header>
        <section>
          <Heading as="h2" className={styles.h2}>What it supports</Heading>
          <LibraryGrid />
        </section>
      </main>
    </Layout>
  );
}
