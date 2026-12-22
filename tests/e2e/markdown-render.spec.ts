import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import {
  remarkEscalidraw,
  type MdastNode,
  type RemarkEscalidrawOptions,
  type VFileLike,
} from '../../packages/core/src/index.js';

interface ParseState {
  inCode: boolean;
  codeLang: string;
  codeLines: string[];
  textLines: string[];
  children: MdastNode[];
}

function createTextNode(text: string): MdastNode {
  if (text.startsWith('# ')) {
    return {
      type: 'heading',
      depth: 1,
      children: [{ type: 'text', value: text.slice(2) }],
    };
  }
  if (text.startsWith('## ')) {
    return {
      type: 'heading',
      depth: 2,
      children: [{ type: 'text', value: text.slice(3) }],
    };
  }
  return {
    type: 'paragraph',
    children: [{ type: 'text', value: text }],
  };
}

function flushText(state: ParseState): void {
  if (state.textLines.length === 0) return;
  const text = state.textLines.join('\n').trim();
  state.textLines = [];
  if (text) {
    state.children.push(createTextNode(text));
  }
}

function handleFence(line: string, state: ParseState): boolean {
  const fenceMatch = line.match(/^```([a-zA-Z0-9_-]+)?/);
  if (fenceMatch && !state.inCode) {
    flushText(state);
    state.inCode = true;
    state.codeLang = fenceMatch[1] ?? '';
    state.codeLines = [];
    return true;
  }
  if (line.trim().startsWith('```') && state.inCode) {
    state.inCode = false;
    state.children.push({
      type: 'code',
      lang: state.codeLang || null,
      value: state.codeLines.join('\n'),
    });
    state.codeLines = [];
    state.codeLang = '';
    return true;
  }
  return false;
}

function parseMarkdownToMdast(markdown: string): MdastNode {
  const state: ParseState = {
    inCode: false,
    codeLang: '',
    codeLines: [],
    textLines: [],
    children: [],
  };

  for (const line of markdown.split(/\r?\n/)) {
    if (handleFence(line, state)) continue;
    if (state.inCode) {
      state.codeLines.push(line);
    } else {
      state.textLines.push(line);
    }
  }
  flushText(state);

  return { type: 'root', children: state.children };
}

const renderers: Record<string, (node: MdastNode) => string> = {
  html: (n) => n.value ?? '',
  text: (n) => n.value ?? '',
  heading: (n) => `<h${n.depth ?? 1}>${(n.children ?? []).map(mdastToHtml).join('')}</h${n.depth ?? 1}>`,
  paragraph: (n) => `<p>${(n.children ?? []).map(mdastToHtml).join('')}</p>`,
  code: (n) => `<pre><code${n.lang ? ` class="language-${n.lang}"` : ''}>${n.value ?? ''}</code></pre>`,
  root: (n) => (n.children ?? []).map(mdastToHtml).join('\n'),
};

function mdastToHtml(node: MdastNode): string {
  const renderer = renderers[node.type];
  return renderer ? renderer(node) : '';
}

interface UnifiedProcessor {
  use(
    plugin: (opts?: any) => (tree: MdastNode, file?: VFileLike) => Promise<void> | void,
    options?: any
  ): UnifiedProcessor;
  process(input: string | VFileLike): Promise<{ toString(): string; value: string }>;
}

function unified(): UnifiedProcessor {
  const plugins: Array<[
    (opts?: any) => (tree: MdastNode, file?: VFileLike) => Promise<void> | void,
    any?
  ]> = [];

  const processor: UnifiedProcessor = {
    use(plugin, options) {
      plugins.push([plugin, options]);
      return processor;
    },
    async process(input: string | VFileLike) {
      const file: VFileLike =
        typeof input === 'string'
          ? {
              value: input,
              cwd: process.cwd(),
              path: path.join(process.cwd(), 'document.md'),
              history: [path.join(process.cwd(), 'document.md')],
            }
          : input;

      const raw = file.value ?? '';
      const tree = parseMarkdownToMdast(raw);

      for (const [plugin, opts] of plugins) {
        const transformer = plugin(opts);
        if (typeof transformer === 'function') {
          await transformer(tree, file);
        }
      }

      const html = mdastToHtml(tree);
      return {
        value: html,
        toString() {
          return html;
        },
      };
    },
  };

  return processor;
}

async function compileMarkdownToHtml(
  markdown: string,
  options?: RemarkEscalidrawOptions,
  file?: VFileLike
): Promise<string> {
  const processor = unified().use(remarkEscalidraw, options);
  const input = file ? { ...file, value: markdown } : markdown;
  const result = await processor.process(input);
  return result.toString();
}

test.describe('Standalone Markdown Pipeline', () => {
  let tempDir: string;

  test.beforeAll(async () => {
    tempDir = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'escalidraw-e2e-md-'));
  });

  test.afterAll(async () => {
    await fs.promises.rm(tempDir, { recursive: true, force: true });
  });

  test('standalone remarkEscalidraw unified pipeline compiling markdown with escalidraw codeblock into HTML with svg', async ({ page }) => {
    const markdown = [
      '# Architecture Diagram',
      '',
      'Below is an inline Escalidraw diagram:',
      '',
      '```escalidraw',
      JSON.stringify({
        elements: [
          {
            type: 'rectangle',
            x: 0,
            y: 0,
            width: 180,
            height: 90,
            strokeColor: '#1e1e1e',
            backgroundColor: '#a5d8ff',
            fillStyle: 'solid',
          },
          {
            type: 'text',
            x: 20,
            y: 35,
            text: 'Service A',
            fontSize: 20,
          },
        ],
      }),
      '```',
    ].join('\n');

    const result = await unified()
      .use(remarkEscalidraw)
      .process(markdown);

    const html = result.toString();

    expect(html).toContain('<div class="escalidraw-container">');
    expect(html).toContain('<svg');
    expect(html).toContain('</svg>');
    expect(html).toContain('</div>');

    await page.setContent(html);

    const container = page.locator('.escalidraw-container');
    await expect(container).toBeVisible();

    const svg = container.locator('svg');
    await expect(svg).toBeVisible();
    await expect(svg).toHaveAttribute('viewBox', /.+/);

    const paths = svg.locator('path');
    await expect(paths.first()).toBeVisible();
    expect(await paths.count()).toBeGreaterThan(0);
  });

  test('compiles inline escalidraw codeblock to HTML with rendered SVG', async ({ page }) => {
    const markdown = [
      '# Architecture Diagram',
      '',
      'Below is an inline Escalidraw diagram:',
      '',
      '```escalidraw',
      JSON.stringify({
        elements: [
          {
            type: 'rectangle',
            x: 0,
            y: 0,
            width: 180,
            height: 90,
            strokeColor: '#1e1e1e',
            backgroundColor: '#a5d8ff',
            fillStyle: 'solid',
          },
          {
            type: 'text',
            x: 20,
            y: 35,
            text: 'Service A',
            fontSize: 20,
          },
        ],
      }),
      '```',
    ].join('\n');

    const html = await compileMarkdownToHtml(markdown);

    expect(html).toContain('<div class="escalidraw-container">');
    expect(html).toContain('<svg');
    expect(html).toContain('</svg>');
    expect(html).toContain('</div>');

    await page.setContent(html);

    const container = page.locator('.escalidraw-container');
    await expect(container).toBeVisible();

    const svg = container.locator('svg');
    await expect(svg).toBeVisible();
    await expect(svg).toHaveAttribute('viewBox', /.+/);

    const paths = svg.locator('path');
    await expect(paths.first()).toBeVisible();
    expect(await paths.count()).toBeGreaterThan(0);
  });

  test('compiles external file reference escalidraw codeblock to HTML with SVG', async ({ page }) => {
    const diagramPath = path.join(tempDir, 'sample-diagram.excalidraw');
    await fs.promises.writeFile(
      diagramPath,
      JSON.stringify({
        type: 'excalidraw',
        version: 2,
        elements: [
          {
            type: 'ellipse',
            x: 0,
            y: 0,
            width: 120,
            height: 120,
            strokeColor: '#2b8a3e',
            backgroundColor: '#d3f9d8',
          },
          {
            type: 'text',
            x: 25,
            y: 50,
            text: 'Database',
            fontSize: 18,
          },
        ],
      }),
      'utf-8'
    );

    const markdown = [
      '# File-based Diagram',
      '',
      '```escalidraw',
      'file: ./sample-diagram.excalidraw',
      '```',
    ].join('\n');

    const mockFile: VFileLike = {
      path: path.join(tempDir, 'document.md'),
      cwd: tempDir,
    };

    const html = await compileMarkdownToHtml(markdown, {}, mockFile);

    expect(html).toContain('<div class="escalidraw-container">');
    expect(html).toContain('<svg');

    await page.setContent(html);

    const container = page.locator('.escalidraw-container');
    await expect(container).toBeVisible();

    const svg = container.locator('svg');
    await expect(svg).toBeVisible();
    await expect(svg).toHaveAttribute('viewBox', /.+/);

    const paths = svg.locator('path');
    await expect(paths.first()).toBeVisible();
  });

  test('leaves non-escalidraw codeblocks intact as pre/code elements', async ({ page }) => {
    const markdown = [
      '# Code Sample',
      '',
      '```typescript',
      'const message: string = "hello escalidraw";',
      'console.log(message);',
      '```',
    ].join('\n');

    const html = await compileMarkdownToHtml(markdown);

    expect(html).not.toContain('escalidraw-container');
    expect(html).toContain('<pre><code class="language-typescript">');

    await page.setContent(html);

    const pre = page.locator('pre');
    await expect(pre).toBeVisible();

    const code = page.locator('pre code.language-typescript');
    await expect(code).toBeVisible();
    await expect(code).toContainText('hello escalidraw');

    await expect(page.locator('.escalidraw-container')).toHaveCount(0);
  });

  test('compiles multiple escalidraw codeblocks in a single document', async ({ page }) => {
    const markdown = [
      '# Multi-diagram Document',
      '',
      '```escalidraw',
      JSON.stringify({
        elements: [
          {
            type: 'rectangle',
            x: 0,
            y: 0,
            width: 100,
            height: 60,
            strokeColor: '#e03131',
          },
        ],
      }),
      '```',
      '',
      'Some prose between diagrams.',
      '',
      '```escalidraw',
      JSON.stringify({
        elements: [
          {
            type: 'ellipse',
            x: 0,
            y: 0,
            width: 80,
            height: 80,
            strokeColor: '#1971c2',
          },
        ],
      }),
      '```',
    ].join('\n');

    const html = await compileMarkdownToHtml(markdown);

    await page.setContent(html);

    const containers = page.locator('.escalidraw-container');
    await expect(containers).toHaveCount(2);

    for (let i = 0; i < 2; i++) {
      const container = containers.nth(i);
      await expect(container).toBeVisible();
      const svg = container.locator('svg');
      await expect(svg).toBeVisible();
      await expect(svg).toHaveAttribute('viewBox', /.+/);
    }
  });

  test('supports custom className option in remarkEscalidraw', async ({ page }) => {
    const markdown = [
      '```escalidraw',
      JSON.stringify({
        elements: [
          {
            type: 'rectangle',
            x: 0,
            y: 0,
            width: 100,
            height: 100,
          },
        ],
      }),
      '```',
    ].join('\n');

    const html = await compileMarkdownToHtml(markdown, {
      className: 'custom-escalidraw-wrapper',
    });

    expect(html).toContain('<div class="custom-escalidraw-wrapper">');

    await page.setContent(html);

    const customContainer = page.locator('.custom-escalidraw-wrapper');
    await expect(customContainer).toBeVisible();
    await expect(customContainer.locator('svg')).toBeVisible();
  });
});
