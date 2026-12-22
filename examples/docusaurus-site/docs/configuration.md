# Configuration

To enable Escalidraw in your Docusaurus site, register the remark transformer and Docusaurus theme plugin in `docusaurus.config.ts`.

## Setup in `docusaurus.config.ts`

Add the import and configure both `plugins` and `beforeDefaultRemarkPlugins`:

```typescript
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { remarkEscalidraw } from 'docusaurus-plugin-escalidraw';

const config: Config = {
  // ... your site configuration
  plugins: ['docusaurus-plugin-escalidraw'],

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

## How It Works

1. **`import { remarkEscalidraw } from 'docusaurus-plugin-escalidraw'`**:
   Imports the Unified/Remark AST transformer that discovers ````escalidraw and ````excalidraw code blocks and replaces them with inline SVG markup.

2. **`plugins: ['docusaurus-plugin-escalidraw']`**:
   Registers the client-side stylesheet that supplies `.escalidraw-container` flexbox alignment and CSS theme variables for seamless dark/light mode transitions.

3. **`beforeDefaultRemarkPlugins: [remarkEscalidraw]`**:
   Ensures Escalidraw processes diagram code blocks before Docusaurus's default code block highlighters (Prism) handle them.

## Next Steps

Now that your site is configured, see [Usage](./usage.md) to learn how to author inline diagrams and import external `.excalidraw` files.
