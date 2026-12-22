# Configuration

Register the plugin and remark transformer in `docusaurus.config.ts`:

```typescript
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { remarkEscalidraw } from '@sylhare/docusaurus-plugin-escalidraw';

const config: Config = {
  plugins: ['@sylhare/docusaurus-plugin-escalidraw'],

  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          beforeDefaultRemarkPlugins: [remarkEscalidraw],
        },
      } satisfies Preset.Options,
    ],
  ],
};

export default config;
```

## Options

- **`remarkEscalidraw`**: Transforms `escalidraw` and `excalidraw` code blocks into inline SVGs during Markdown compilation.
- **`@sylhare/docusaurus-plugin-escalidraw`**: Injects styles for `.escalidraw-container` and binds CSS variables for light/dark mode.
