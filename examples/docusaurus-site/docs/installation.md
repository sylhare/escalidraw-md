# Installation

Install `docusaurus-plugin-escalidraw` and its core compilation engine `@escalidraw-md/core` as development dependencies in your Docusaurus project.

## Package Manager Commands

Choose your preferred package manager:

### pnpm

```bash
pnpm add -D docusaurus-plugin-escalidraw @escalidraw-md/core
```

### npm

```bash
npm install -D docusaurus-plugin-escalidraw @escalidraw-md/core
```

### yarn

```bash
yarn add -D docusaurus-plugin-escalidraw @escalidraw-md/core
```

## Packages

- **`docusaurus-plugin-escalidraw`**: Docusaurus plugin that injects container CSS and re-exports the `remarkEscalidraw` Markdown AST transformer.
- **`@escalidraw-md/core`**: Core Excalidraw parser, RoughJS SVG generator, and file resolver.

## Prerequisites

- **Node.js**: Version 18.0.0 or higher.
- **Docusaurus**: Version 3.x (preset classic).

## Next Steps

Once installed, proceed to [Configuration](./configuration.md) to register the plugin and Remark transformer in `docusaurus.config.ts`.
