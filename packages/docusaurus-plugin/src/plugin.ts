import type { LoadContext, Plugin, PluginOptions } from '@docusaurus/types';

declare const require:
  | {
      resolve: (id: string) => string;
    }
  | undefined;

export type PluginEscalidrawOptions = PluginOptions;

function resolveThemeCss(): string {
  if (typeof require !== 'undefined' && typeof require.resolve === 'function') {
    return require.resolve('./theme/escalidraw.css');
  }

  try {
    const cssRelativePath = './theme/escalidraw.css';
    return new URL(cssRelativePath, import.meta.url).pathname;
  } catch {
    return './theme/escalidraw.css';
  }
}

export default function pluginEscalidraw(
  _context?: LoadContext,
  _options?: PluginEscalidrawOptions
): Plugin {
  return {
    name: 'docusaurus-plugin-escalidraw',
    getClientModules() {
      return [resolveThemeCss()];
    },
  };
}

export { pluginEscalidraw };
