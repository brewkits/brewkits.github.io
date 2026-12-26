import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';

// The interview prep hub moved to a private site with a sign-in. This page only says so.
export default function PrepMoved(): React.ReactElement {
  return (
    <Layout title="Prep" description="The interview prep hub moved.">
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className="container margin-vert--xl" style={{maxWidth: 640}}>
        <h1>Trang kiến thức phỏng vấn đã chuyển</h1>
        <p>
          Trang này giờ là trang riêng, cần đăng nhập:{' '}
          <a href="https://brewkits-prep.pages.dev/prep">brewkits-prep.pages.dev</a>. CV vẫn ở <a href="/cv">brewkits.dev/cv</a>.
        </p>
      </main>
    </Layout>
  );
}
