import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import LibraryGrid from '@site/src/components/LibraryGrid';
import {LIBRARIES} from '@site/src/data/libraries';

import styles from './index.module.css';

const SITE_LD = [
  {'@context': 'https://schema.org', '@type': 'Organization', name: 'BrewKits', url: 'https://brewkits.dev', logo: 'https://brewkits.dev/img/logo.png', sameAs: ['https://github.com/brewkits']},
  {'@context': 'https://schema.org', '@type': 'WebSite', name: 'BrewKits', url: 'https://brewkits.dev'},
];

const LICENSES = Array.from(new Set(LIBRARIES.map((l) => l.license))).join(' · ');
const PLATFORMS = Array.from(new Set(LIBRARIES.map((l) => (l.platform === 'Kotlin Multiplatform' ? 'KMP' : l.platform)))).join(' · ');

function CodeWindow() {
  return (
    <div className={styles.window} aria-label="Install examples">
      <div className={styles.windowBar}>
        <span /><span /><span />
        <em>build.gradle.kts</em>
      </div>
      <pre className={styles.code}><code>{`commonMain.dependencies {
    implementation("dev.brewkits:grant-core:<version>")
    implementation("dev.brewkits:krelay:<version>")
    implementation("dev.brewkits:kmpworkmanager:<version>")
}`}</code></pre>
      <div className={styles.windowBar}>
        <span /><span /><span />
        <em>terminal</em>
      </div>
      <pre className={styles.code}><code>{`$ flutter pub add native_workmanager
$ flutter pub add hyper_render`}</code></pre>
    </div>
  );
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Open source · Flutter · Kotlin Multiplatform</p>
          <Heading as="h1" className={styles.title}>
            Libraries for mobile, <em>built to be relied on.</em>
          </Heading>
          <p className={styles.lead}>
            Small, focused packages with their license, source and registry page one click away. Maintained by BrewKits, who also make the LAM film camera app.
          </p>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/libraries">
              Browse libraries
            </Link>
            <a className="button button--secondary button--lg" href="https://github.com/brewkits" rel="noopener">
              GitHub
            </a>
          </div>
          <dl className={styles.facts}>
            <div className={styles.fact}><b>{LIBRARIES.length}</b><span>libraries</span></div>
            <div className={styles.fact}><b>{LICENSES}</b><span>licenses</span></div>
            <div className={styles.fact}><b>{PLATFORMS}</b><span>platforms</span></div>
          </dl>
        </div>
        <CodeWindow />
      </div>
    </header>
  );
}

function Libraries() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.sectionHead}>
          <Heading as="h2">Libraries</Heading>
          <p>Each page links to the source repository, the license and the package registry where the current version is shown.</p>
        </div>
        <LibraryGrid />
        <div className={styles.more}>
          <Link to="/libraries">All libraries</Link>
          <Link to="/about">About BrewKits</Link>
          <Link to="/security">Security</Link>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <section className={styles.section} style={{paddingTop: 0}}>
      <div className="container">
        <div className={styles.app}>
          <div className={styles.appBody}>
            <p className={styles.eyebrow}>Also from BrewKits</p>
            <Heading as="h2">LAM, a film camera for iPhone and Android</Heading>
            <p>
              Film colour, grain and halation shown live in the viewfinder, for photos and 4K video. One-time purchase, no subscription.
            </p>
            <div className={styles.appLinks}>
              <a className="button button--primary" href="/lam/">Visit LAM</a>
              <a className="text" href="/lam/compare.html">Compare</a>
              <a className="text" href="/lam/guides/en/">Guides</a>
              <a className="text" href="/lam/manual.html">Manual</a>
            </div>
          </div>
          <div className={styles.phoneWrap}>
            <img className={styles.phone} src="/img/lam-viewfinder.webp" width={280} height={546} alt="LAM viewfinder with the film strip selector" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Flutter and Kotlin Multiplatform libraries, and the LAM film camera app"
      description="BrewKits: open-source Flutter, Dart and Kotlin Multiplatform libraries (MIT and Apache-2.0) and LAM · Film Camera & Cinema for iOS and Android.">
      <Head>
        {SITE_LD.map((d) => (
          <script key={d['@type']} type="application/ld+json">{JSON.stringify(d)}</script>
        ))}
      </Head>
      <Hero />
      <main>
        <Libraries />
        <App />
      </main>
    </Layout>
  );
}
