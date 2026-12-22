import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { remarkEscalidraw } from '../../packages/core/src/remark.js';

const config: Config = {
  title: 'Escalidraw Demo',
  tagline: 'Markdown with Excalidraw diagrams',
  url: 'https://escalidraw-md.example.com',
  baseUrl: '/',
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

  plugins: ['docusaurus-plugin-escalidraw'],

  themeConfig: {
    navbar: {
      title: 'Escalidraw Demo',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
      ],
    },
  },
};

export default config;
