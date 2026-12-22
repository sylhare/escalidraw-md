import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: ['intro', 'installation', 'configuration'],
    },
    {
      type: 'category',
      label: 'Guides',
      items: ['usage', 'diagrams/file-import', 'diagrams/shapes-and-styles'],
    },
  ],
};

export default sidebars;
