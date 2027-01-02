import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';
import {bySlug, CHECKED_ON} from '@site/src/data/libraries';
import styles from './styles.module.css';

const SITE = 'https://brewkits.dev';

/** One library page. Route registered by plugins/libraries-routes.ts; slug is the last URL segment. */
export default function LibraryPage(): ReactNode {
  const {pathname} = useLocation();
  const slug = pathname.replace(/\/+$/, '').split('/').pop() ?? '';
  const lib = bySlug(slug);
  if (!lib) {
    return (
      <Layout title="Library not found">
        <main className="container margin-vert--xl">
          <Heading as="h1">Library not found</Heading>
          <Link to="/libraries">See all libraries</Link>
        </main>
      </Layout>
    );
  }
  const url = `${SITE}/libraries/${lib.slug}`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: lib.name,
    description: lib.summary,
    url,
    codeRepository: lib.repo,
    license: lib.license === 'MIT' ? 'https://opensource.org/licenses/MIT' : 'https://www.apache.org/licenses/LICENSE-2.0',
    programmingLanguage: lib.platform === 'Kotlin Multiplatform' ? 'Kotlin' : 'Dart',
    author: {'@type': 'Organization', name: 'BrewKits', url: SITE},
  };
  return (
    <Layout title={`${lib.name}: ${lib.platform} library`} description={lib.summary}>
      <Head>
        <link rel="canonical" href={url} />
        <script type="application/ld+json">{JSON.stringify(ld)}</script>
      </Head>
      <main className={`container margin-vert--lg ${styles.wrap}`}>
        <nav className={styles.crumb} aria-label="Breadcrumb">
          <Link to="/libraries">Libraries</Link> / {lib.name}
        </nav>
        <Heading as="h1">{lib.name}</Heading>
        <p className={styles.lead}>{lib.summary}</p>
        <dl className={styles.facts}>
          <div><dt>Platform</dt><dd>{lib.platform}</dd></div>
          <div><dt>Targets</dt><dd>{lib.targets}</dd></div>
          {lib.requirements && <div><dt>Requirements</dt><dd>{lib.requirements}</dd></div>}
          <div><dt>License</dt><dd>{lib.license}</dd></div>
          {lib.docsUrl && <div><dt>Documentation</dt><dd><a href={lib.docsUrl} rel="noopener">{lib.docsUrl.replace(/^https?:\/\//, '')}</a></dd></div>}
          {lib.apiUrl && <div><dt>API Reference</dt><dd><a href={lib.apiUrl} rel="noopener">Dokka KDoc</a></dd></div>}
          <div><dt>Source</dt><dd><a href={lib.repo} rel="noopener">GitHub</a></dd></div>
          <div><dt>Current version</dt><dd><a href={lib.registry.url} rel="noopener">{lib.registry.label}</a></dd></div>
        </dl>
        <Heading as="h2">Install</Heading>
        <CodeBlock language={lib.install.language}>{lib.install.code}</CodeBlock>
        {lib.install.note && <p className={styles.note}>{lib.install.note}</p>}
        <Heading as="h2">What the README documents</Heading>
        <ul>
          {lib.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <p>
          Full documentation, API reference and changelog are in the{' '}
          <a href={lib.repo} rel="noopener">repository</a>. Found a bug or a security problem? See{' '}
          <Link to="/security">Security</Link> and <Link to="/contributing">Contributing</Link>.
        </p>
        <p className={styles.note}>Facts on this page were checked against the repository source (README, build files, license) on {CHECKED_ON}.</p>
      </main>
    </Layout>
  );
}
