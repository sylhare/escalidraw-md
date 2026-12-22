# escalidraw-md

Markdown and Excalidraw integration utilities and Docusaurus plugins for rendering and embedding interactive Excalidraw diagrams directly from Markdown.

## Architecture

This monorepo is organized using pnpm workspaces:

- **`packages/escalidraw-md` (Core Package)**: Core engine for parsing, transforming, and embedding Excalidraw diagrams into Markdown documents with theme and asset resolution.
- **`packages/docusaurus-plugin-escalidraw-md` (Docusaurus Plugin)**: Official Docusaurus v3 plugin that integrates `escalidraw-md` into Docusaurus documentation sites.
- **`examples/`**: Example documentation sites and sample integrations.
- **`tests/`**: End-to-end and cross-package integration test suites.

## Development Commands

Root commands managed via `pnpm`:

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm run build

# Run unit tests across packages
pnpm run test

# Run end-to-end tests (Playwright)
pnpm run test:e2e

# Lint codebase with oxlint
pnpm run lint

# Check types across packages
pnpm run typecheck
```

## Usage

### Installation

```bash
pnpm add escalidraw-md
```

### Docusaurus Plugin Setup

Add the plugin to `docusaurus.config.js`:

```js
export default {
  // ...
  plugins: [
    ['docusaurus-plugin-escalidraw-md', {
      // plugin options
    }],
  ],
};
```

## License

MIT
