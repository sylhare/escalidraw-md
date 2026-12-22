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
    title: 'Build-Time Compilation',
    description:
      'Compiles Excalidraw diagrams directly into static, accessible SVGs at site build time, integrating seamlessly with Remark and Docusaurus.',
  },
  {
    title: 'Zero Client Bundle',
    description:
      'RoughJS and the Excalidraw runtime are never shipped to the client browser, keeping pages lightweight and blazing fast.',
  },
  {
    title: 'Zero Layout Shift (CLS)',
    description:
      'Inline SVGs are pre-rendered into the HTML with precise viewBox dimensions, preventing page reflows and layout jumps.',
  },
  {
    title: 'Embedded Fonts',
    description:
      'Hand-drawn Virgil and Excalifont typefaces are embedded directly into generated SVGs for cross-platform visual fidelity.',
  },
  {
    title: 'Dark Mode Integration',
    description:
      'Native CSS variable support enables automatic theme switching matching your Docusaurus color mode toggle.',
  },
  {
    title: 'Flexible Syntax',
    description:
      'Supports both inline JSON diagram definitions and external .excalidraw file imports with automatic relative path resolution.',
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
