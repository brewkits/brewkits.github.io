import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

export default function Contributing(): ReactNode {
  return (
    <Layout title="Contributing" description="How to report issues and contribute to BrewKits open-source libraries.">
      <Head>
        <link rel="canonical" href="https://brewkits.dev/contributing" />
      </Head>
      <main className="container margin-vert--lg" style={{maxWidth: 820}}>
        <Heading as="h1">Contributing</Heading>
        <p>
          Issues and pull requests are welcome on every repository in the{' '}
          <a href="https://github.com/brewkits">BrewKits GitHub organization</a>.
        </p>
        <ul>
          <li>Open an issue first for anything larger than a small fix, so the approach can be agreed before you write code.</li>
          <li>Read the repository README and, where one exists, its CONTRIBUTING file for build and test commands.</li>
          <li>By contributing, you agree your changes are released under the repository license shown on its <Link to="/libraries">library page</Link>.</li>
          <li>Security problems go to <Link to="/security">private reporting</Link>, not the public tracker.</li>
        </ul>
      </main>
    </Layout>
  );
}
