import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

interface FeatureCardProps {
  title: string;
  description: string;
}

const features: FeatureCardProps[] = [
  {
    title: 'Build-Time Rendering',
    description:
      'Compiles Excalidraw code blocks into static SVGs during Docusaurus site build.',
  },
  {
    title: 'No Client Runtime',
    description:
      'Excalidraw and RoughJS libraries run only at build time without client bundle overhead.',
  },
  {
    title: 'Embedded Fonts',
    description:
      'Embeds Virgil and Excalifont glyphs directly into the generated SVGs.',
  },
  {
    title: 'Dark Mode Support',
    description:
      'Adapts stroke and fill colors to Docusaurus theme modes via CSS variables.',
  },
  {
    title: 'Inline & External Files',
    description:
      'Supports both inline JSON diagram definitions and external .excalidraw file imports.',
  },
];

function FeatureCard({ title, description }: FeatureCardProps): React.JSX.Element {
  return (
    <div className="col col--4 margin-bottom--lg">
      <div className="card" style={{ height: '100%' }}>
        <div className="card__header">
          <h3>{title}</h3>
        </div>
        <div className="card__body">
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function Home(): React.JSX.Element {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title="Escalidraw Markdown for Docusaurus"
      description="Compile Excalidraw diagrams to static, accessible SVGs at build time"
    >
      <header
        style={{
          padding: '4rem 2rem',
          textAlign: 'center',
          backgroundColor: 'var(--ifm-color-emphasis-100)',
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            Escalidraw Markdown for Docusaurus
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--ifm-color-emphasis-700)', maxWidth: '720px', margin: '0 auto 2rem' }}>
            {siteConfig.tagline}
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link className="button button--primary button--lg" to="/docs/intro">
              Get Started
            </Link>
            <Link className="button button--secondary button--lg" to="/docs/usage">
              View Guides
            </Link>
          </div>
        </div>
      </header>

      <main style={{ padding: '3rem 0' }}>
        <div className="container">
          <div className="row">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
