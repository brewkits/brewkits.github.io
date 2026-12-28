import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import LibraryGrid from '@site/src/components/LibraryGrid';
import TemplateGrid from '@site/src/components/TemplateGrid';
import {CHECKED_ON, LIBRARIES} from '@site/src/data/libraries';
import {TEMPLATES_CHECKED_ON} from '@site/src/data/templates';

export default function Libraries(): ReactNode {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: LIBRARIES.map((l, i) => ({'@type': 'ListItem', position: i + 1, url: `https://brewkits.dev/libraries/${l.slug}`, name: l.name})),
  };
  return (
    <Layout
      title="Open-source Flutter and Kotlin Multiplatform libraries"
      description="BrewKits open-source libraries for Flutter, Dart and Kotlin Multiplatform: permissions, background tasks, debouncing, HTML rendering. MIT and Apache-2.0 licensed.">
      <Head>
        <link rel="canonical" href="https://brewkits.dev/libraries" />
        <script type="application/ld+json">{JSON.stringify(ld)}</script>
      </Head>
      <main className="container margin-vert--lg">
        <Heading as="h1">Libraries</Heading>
        <p>
          Open-source packages maintained by BrewKits for Flutter, Dart and Kotlin Multiplatform. Each page links to the
          source, the license and the package registry where the current version is shown.
        </p>
        <LibraryGrid bento />
        <p style={{marginTop: '2rem', fontSize: '.85rem', opacity: 0.8}}>Facts read from the repositories on {CHECKED_ON}.</p>
        <Heading as="h2" id="templates" style={{marginTop: '3rem'}}>Starter templates</Heading>
        <p>Repositories to start a new app from. Each README says what is implemented, what is tested and what is not.</p>
        <TemplateGrid />
        <p style={{marginTop: '2rem', fontSize: '.85rem', opacity: 0.8}}>Facts read from the repositories on {TEMPLATES_CHECKED_ON}.</p>
      </main>
    </Layout>
  );
}
