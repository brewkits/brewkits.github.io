import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {CONTACT_EMAIL} from '@site/src/data/libraries';

export default function About(): ReactNode {
  return (
    <Layout
      title="About BrewKits"
      description="BrewKits publishes open-source Flutter, Dart and Kotlin Multiplatform libraries and the LAM film camera app. How we license, maintain and support our work.">
      <Head>
        <link rel="canonical" href="https://brewkits.dev/about" />
      </Head>
      <main className="container margin-vert--lg" style={{maxWidth: 820}}>
        <Heading as="h1">About BrewKits</Heading>
        <p>
          BrewKits publishes open-source libraries for Flutter, Dart and Kotlin Multiplatform, and LAM, a film camera
          app for iPhone and Android.
        </p>
        <Heading as="h2">How we work</Heading>
        <ul>
          <li><strong>Open licenses.</strong> Every library states its license (MIT or Apache-2.0) on its page and in its repository.</li>
          <li><strong>Public source.</strong> Code, issues and releases live on <a href="https://github.com/brewkits">GitHub</a>.</li>
          <li><strong>Claims with sources.</strong> We do not publish performance or usage numbers on this site unless we can point to where they come from.</li>
          <li><strong>Privacy.</strong> The LAM app processes photos and audio on the device; details are in the <a href="/lam/privacy.html">LAM privacy policy</a>.</li>
        </ul>
        <Heading as="h2">What we publish</Heading>
        <p>
          See the <Link to="/libraries">libraries</Link> and the <a href="/lam/">LAM app</a>. Guides and release notes are on the{' '}
          <Link to="/blog">blog</Link>.
        </p>
        <Heading as="h2">Contact</Heading>
        <p>
          Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. For bugs and feature requests, open an issue in the
          relevant repository so others can see it. To report a vulnerability, see <Link to="/security">Security</Link>.
        </p>
        <p>
          Author identifier: <a href="https://orcid.org/0009-0009-7570-8672" rel="noopener">ORCID iD 0009-0009-7570-8672</a>.
        </p>
        <p>
          You can support the work through <a href="https://www.buymeacoffee.com/brewkits" rel="noopener">Buy Me a Coffee</a> or{' '}
          <a href="https://www.patreon.com/brewkits" rel="noopener">Patreon</a>; see <Link to="/sponsors">Sponsors</Link>.
        </p>
      </main>
    </Layout>
  );
}
