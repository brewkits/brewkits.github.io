import {useState, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import LibraryGrid from '@site/src/components/LibraryGrid';
import TemplateGrid from '@site/src/components/TemplateGrid';
import {LIBRARIES} from '@site/src/data/libraries';

import styles from './index.module.css';

const SITE_LD = [
  {'@context': 'https://schema.org', '@type': 'Organization', name: 'BrewKits', url: 'https://brewkits.dev', logo: 'https://brewkits.dev/img/logo.png', sameAs: ['https://github.com/brewkits']},
  {'@context': 'https://schema.org', '@type': 'WebSite', name: 'BrewKits', url: 'https://brewkits.dev'},
];

const LICENSES = Array.from(new Set(LIBRARIES.map((l) => l.license))).join(' · ');
const PLATFORMS = Array.from(new Set(LIBRARIES.map((l) => (l.platform === 'Kotlin Multiplatform' ? 'KMP' : l.platform)))).join(' · ');

const TABS = [
  {id: 'kmp', label: 'build.gradle.kts', lines: [
    [['k', 'commonMain.dependencies'], ['p', ' {']],
    [['p', '    '], ['k', 'implementation'], ['p', '('], ['s', '"dev.brewkits:grant-core:<version>"'], ['p', ')']],
    [['p', '    '], ['k', 'implementation'], ['p', '('], ['s', '"dev.brewkits:krelay:<version>"'], ['p', ')']],
    [['p', '    '], ['k', 'implementation'], ['p', '('], ['s', '"dev.brewkits:kmpworkmanager:<version>"'], ['p', ')']],
    [['p', '}']],
  ]},
  {id: 'flutter', label: 'terminal', lines: [
    [['c', '$ '], ['k', 'flutter pub add'], ['s', ' native_workmanager']],
    [['c', '$ '], ['k', 'flutter pub add'], ['s', ' hyper_render']],
    [['c', '$ '], ['k', 'flutter pub add'], ['s', ' flutter_debounce_throttle']],
  ]},
] as const;

function CodeWindow() {
  const [tab, setTab] = useState(0);
  return (
    <div className={styles.window}>
      <div className={styles.windowBar}>
        <span /><span /><span />
        <div role="tablist" className={styles.tabs}>
          {TABS.map((t, i) => (
            <button key={t.id} role="tab" aria-selected={tab === i} className={tab === i ? styles.tabOn : ''} onClick={() => setTab(i)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <pre className={styles.code}>
        <code>
          {TABS[tab].lines.map((line, li) => (
            <div key={li}>
              {line.map(([cls, text], ti) => (
                <span key={ti} className={styles[cls]}>{text}</span>
              ))}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={`container ${styles.heroInner}`}>
        <a className={styles.pill} href="/lam/">Also from BrewKits: LAM, a film camera for iPhone and Android <span aria-hidden="true">→</span></a>
        <Heading as="h1" className={styles.title}>
          Open-source libraries <em>for mobile apps.</em>
        </Heading>
        <p className={styles.lead}>
          Open-source packages for Flutter and Kotlin Multiplatform, each with its license, source and registry page one click away.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/libraries">Browse libraries</Link>
          <a className="button button--secondary button--lg" href="https://github.com/brewkits" rel="noopener">GitHub</a>
        </div>
        <CodeWindow />
        <dl className={styles.facts}>
          <div className={styles.fact}><b>{LIBRARIES.length}</b><span>libraries</span></div>
          <div className={styles.fact}><b>{LICENSES}</b><span>licenses</span></div>
          <div className={styles.fact}><b>{PLATFORMS}</b><span>platforms</span></div>
        </dl>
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
        <LibraryGrid bento />
        <div className={styles.more}>
          <Link to="/libraries">All libraries</Link>
          <Link to="/about">About BrewKits</Link>
          <Link to="/security">Security</Link>
        </div>
      </div>
    </section>
  );
}

function Templates() {
  return (
    <section className={styles.section} style={{paddingTop: 0}}>
      <div className="container">
        <div className={styles.sectionHead}>
          <Heading as="h2">Starter templates</Heading>
          <p>Repositories to start a new app from. Each README says what is implemented, what is tested and what is not.</p>
        </div>
        <TemplateGrid />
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
        <Templates />
        <App />
      </main>
    </Layout>
  );
}
