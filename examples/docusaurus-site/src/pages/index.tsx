import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Home(): React.JSX.Element {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title={siteConfig.title}
      description="Escalidraw demo site showing Excalidraw diagrams rendered in Markdown"
    >
      <main style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h1>{siteConfig.title}</h1>
        <p>{siteConfig.tagline}</p>
        <div style={{ marginTop: '2rem' }}>
          <Link className="button button--primary button--lg" to="/docs/intro">
            Explore Documentation
          </Link>
        </div>
      </main>
    </Layout>
  );
}
