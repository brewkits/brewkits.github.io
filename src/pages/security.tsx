import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {CONTACT_EMAIL} from '@site/src/data/libraries';

export default function Security(): ReactNode {
  return (
    <Layout title="Security" description="How to report a security vulnerability in a BrewKits library or app.">
      <Head>
        <link rel="canonical" href="https://brewkits.dev/security" />
      </Head>
      <main className="container margin-vert--lg" style={{maxWidth: 820}}>
        <Heading as="h1">Security</Heading>
        <p>
          If you believe you found a security vulnerability in a BrewKits library or in the LAM app, please report it
          privately by email to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> instead of opening a public issue.
        </p>
        <Heading as="h2">What to include</Heading>
        <ul>
          <li>The library or app, and the version.</li>
          <li>Steps to reproduce, or a minimal example.</li>
          <li>What an attacker could do with it.</li>
        </ul>
        <p>
          Reports about the website itself are welcome at the same address. We do not run a paid bug bounty program.
        </p>
        <p>
          General bugs belong in the issue tracker of the <Link to="/libraries">relevant repository</Link>.
        </p>
      </main>
    </Layout>
  );
}
