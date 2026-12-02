import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <a
            className="button button--secondary button--lg"
            href="https://brewkits.dev/lam/">
            LAM · Film Camera App
          </a>
          <Link
            className="button button--outline button--secondary button--lg"
            to="/docs/intro"
            style={{marginLeft: '1rem'}}>
            Explore Our Libraries
          </Link>
          <Link
            className="button button--primary button--lg"
            to="/blog"
            style={{marginLeft: '1rem'}}>
            Read Our Blog
          </Link>
        </div>
      </div>
    </header>
  );
}

function FeaturedAppSection() {
  return (
    <section style={{padding: '2.5rem 0', borderBottom: '1px solid var(--ifm-toc-border-color)'}}>
      <div className="container">
        <div className="row" style={{alignItems: 'center'}}>
          <div className="col col--8">
            <Heading as="h2" style={{marginBottom: '0.5rem'}}>
              LAM · Film Camera &amp; Cinema (iOS &amp; Android)
            </Heading>
            <p style={{marginBottom: '1rem'}}>
              Real film colour, grain and halation live in the viewfinder for photo &amp; 4K video — 17 camera bodies, 31 film stocks, 49 recipes, True Skin, .cube LUT export. One-time purchase, zero subscriptions.
            </p>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.75rem'}}>
              <a className="button button--primary button--sm" href="https://brewkits.dev/lam/">
                Visit LAM Website
              </a>
              <a className="button button--secondary button--sm" href="https://brewkits.dev/lam/compare.html">
                Compare vs Dazz Cam, VSCO &amp; Huji
              </a>
              <a className="button button--secondary button--sm" href="https://brewkits.dev/lam/manual.html">
                Visual Camera Manual
              </a>
              <a className="button button--secondary button--sm" href="https://brewkits.dev/lam/guides/">
                Film &amp; Camera Guides
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="Home of LAM · Film Camera & Cinema (iOS & Android) and production-ready Flutter and Kotlin Multiplatform libraries.">
      <HomepageHeader />
      <main>
        <FeaturedAppSection />
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
