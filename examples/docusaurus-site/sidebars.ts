import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Diagrams',
      items: ['diagrams/file-import'],
    },
  ],
};

export default sidebars;
