import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { remarkEscalidraw } from '@sylhare/docusaurus-plugin-escalidraw';

const config: Config = {
  title: 'Escalidraw Markdown for Docusaurus',
  tagline: 'Compile Excalidraw diagrams to static SVGs at build time',
  url: 'https://sylhare.github.io',
  baseUrl: '/escalidraw-md/',
  onBrokenLinks: 'throw',
  markdown: {
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          beforeDefaultRemarkPlugins: [remarkEscalidraw],
        },
        blog: false,
      } satisfies Preset.Options,
    ],
  ],

  plugins: ['@sylhare/docusaurus-plugin-escalidraw'],

  themeConfig: {
    navbar: {
      title: 'Escalidraw Markdown for Docusaurus',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/docs/intro',
          label: 'Getting Started',
          position: 'left',
        },
        {
          to: '/docs/usage',
          label: 'Guides',
          position: 'left',
        },
        {
          href: 'https://github.com/sylhare/escalidraw-md',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
  },
};

export default config;
