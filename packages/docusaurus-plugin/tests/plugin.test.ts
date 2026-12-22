import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import defaultPlugin, {
  pluginEscalidraw,
  remarkEscalidraw,
  renderEscalidrawToSvg,
  parseEscalidraw,
  resolveDiagram,
  resolveEscalidrawFile,
  type MdastNode,
} from '../src/index.js';

describe('docusaurus-plugin-escalidraw', () => {
  it('exports pluginEscalidraw as default and named export', () => {
    expect(defaultPlugin).toBe(pluginEscalidraw);
    expect(typeof pluginEscalidraw).toBe('function');
  });

  it('creates plugin with correct name and getClientModules method', () => {
    const plugin = pluginEscalidraw();
    expect(plugin.name).toBe('docusaurus-plugin-escalidraw');
    expect(typeof plugin.getClientModules).toBe('function');
  });

  it('returns valid path to escalidraw.css from getClientModules', () => {
    const plugin = pluginEscalidraw();
    const clientModules = plugin.getClientModules?.();

    expect(Array.isArray(clientModules)).toBe(true);
    expect(clientModules).toHaveLength(1);

    const cssPath = clientModules![0];
    expect(typeof cssPath).toBe('string');
    expect(cssPath.endsWith('escalidraw.css')).toBe(true);
    expect(fs.existsSync(cssPath)).toBe(true);
  });

  it('contains expected CSS rules in theme/escalidraw.css', () => {
    const plugin = pluginEscalidraw();
    const modules = plugin.getClientModules?.();
    expect(modules).toBeDefined();
    const cssPath = modules![0];
    const cssContent = fs.readFileSync(cssPath, 'utf-8');

    expect(cssContent).toContain('.escalidraw-container');
    expect(cssContent).toContain('display: flex');
    expect(cssContent).toContain('justify-content: center');
    expect(cssContent).toContain('overflow-x: auto');
    expect(cssContent).toContain('--ifm-card-background-color');
    expect(cssContent).toContain("[data-theme='dark'] .escalidraw-container");
    expect(cssContent).toContain('.escalidraw-container svg');
    expect(cssContent).toContain('max-width: 100%');
    expect(cssContent).toContain('height: auto');
  });

  it('re-exports core diagram tools from @escalidraw-md/core', () => {
    expect(typeof remarkEscalidraw).toBe('function');
    expect(typeof renderEscalidrawToSvg).toBe('function');
    expect(typeof parseEscalidraw).toBe('function');
    expect(typeof resolveDiagram).toBe('function');
    expect(typeof resolveEscalidrawFile).toBe('function');
  });

  it('executes re-exported remarkEscalidraw to transform escalidraw blocks to svg container', async () => {
    const tree: MdastNode = {
      type: 'root',
      children: [
        {
          type: 'code',
          lang: 'escalidraw',
          value: JSON.stringify({
            elements: [
              {
                type: 'rectangle',
                x: 0,
                y: 0,
                width: 100,
                height: 60,
              },
            ],
          }),
        },
      ],
    };

    const transformer = remarkEscalidraw();
    await transformer(tree);

    expect(tree.children?.[0].type).toBe('html');
    const htmlValue = tree.children?.[0].value as string;
    expect(htmlValue).toContain('<div class="escalidraw-container">');
    expect(htmlValue).toContain('<svg');
    expect(htmlValue).toContain('</svg></div>');
  });
});
