import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  parseEscalidraw,
  remarkEscalidraw,
  renderEscalidrawToSvg,
  resolveEscalidrawFile,
  type MdastNode,
} from '../src/index.js';

interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, any>;
  children?: HastNode[];
  value?: string;
}

interface VFile {
  value: string;
  path?: string;
  history?: string[];
  cwd?: string;
  toString(): string;
}

function handleCodeFence(
  line: string,
  state: { inCode: boolean; codeLang: string; codeLines: string[] },
  children: MdastNode[]
): boolean {
  const fenceMatch = line.match(/^```([a-zA-Z0-9_-]+)?/);
  if (fenceMatch && !state.inCode) {
    state.inCode = true;
    state.codeLang = fenceMatch[1] ?? '';
    state.codeLines = [];
    return true;
  }
  if (line.trim().startsWith('```') && state.inCode) {
    state.inCode = false;
    children.push({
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

function parseMarkdown(md: string): MdastNode {
  const lines = md.split(/\r?\n/);
  const children: MdastNode[] = [];
  const state = { inCode: false, codeLang: '', codeLines: [] as string[] };
  let textLines: string[] = [];

  const flushText = () => {
    if (textLines.length === 0) return;
    const text = textLines.join('\n').trim();
    if (text) {
      children.push({ type: 'paragraph', children: [{ type: 'text', value: text }] });
    }
    textLines = [];
  };

  for (const line of lines) {
    if (handleCodeFence(line, state, children)) {
      flushText();
    } else if (state.inCode) {
      state.codeLines.push(line);
    } else {
      textLines.push(line);
    }
  }
  flushText();

  return { type: 'root', children };
}

function convertMdastChildToHast(child: MdastNode): HastNode {
  switch (child.type) {
    case 'html':
      return { type: 'raw', value: child.value ?? '' };
    case 'code':
      return {
        type: 'element',
        tagName: 'pre',
        children: [
          {
            type: 'element',
            tagName: 'code',
            properties: child.lang ? { className: [`language-${child.lang}`] } : {},
            children: [{ type: 'text', value: child.value ?? '' }],
          },
        ],
      };
    case 'paragraph':
      return {
        type: 'element',
        tagName: 'p',
        children: (child.children ?? []).map((c) => ({
          type: 'text',
          value: c.value ?? '',
        })),
      };
    default:
      return { type: 'raw', value: child.value ?? '' };
  }
}

function mdastToHast(mdast: MdastNode, _options?: { allowDangerousHtml?: boolean }): HastNode {
  return {
    type: 'root',
    children: (mdast.children ?? []).map(convertMdastChildToHast),
  };
}

function hastToString(hast: HastNode, _options?: { allowDangerousHtml?: boolean }): string {
  let html = '';
  for (const child of hast.children ?? []) {
    if (child.type === 'raw') {
      html += child.value ?? '';
    } else if (child.type === 'text') {
      html += child.value ?? '';
    } else if (child.type === 'element') {
      const tag = child.tagName;
      const classAttr = child.properties?.className?.length
        ? ` class="${child.properties.className.join(' ')}"`
        : '';
      const inner = child.children ? hastToString({ type: 'root', children: child.children }) : '';
      html += `<${tag}${classAttr}>${inner}</${tag}>`;
    }
  }
  return html;
}

function remarkParse(this: any) {
  this.Parser = (doc: string): MdastNode => parseMarkdown(doc);
}

function remarkRehype(_options?: { allowDangerousHtml?: boolean }) {
  return (tree: MdastNode): HastNode => mdastToHast(tree, _options);
}

function rehypeStringify(this: any, _options?: { allowDangerousHtml?: boolean }) {
  this.Compiler = (tree: HastNode): string => hastToString(tree, _options);
}

function unified() {
  const plugins: Array<[any, any?]> = [];
  const context: { Parser?: (doc: string) => MdastNode; Compiler?: (tree: HastNode) => string } = {};

  const processor = {
    use(plugin: any, options?: any) {
      plugins.push([plugin, options]);
      return processor;
    },
    async process(input: string | VFile) {
      const file: VFile =
        typeof input === 'string'
          ? {
              value: input,
              cwd: process.cwd(),
              history: [],
              toString() {
                return this.value;
              },
            }
          : input;

      const transformers: Array<(tree: any, file: VFile) => Promise<any> | any> = [];
      for (const [plugin, options] of plugins) {
        const result = plugin.call(context, options);
        if (typeof result === 'function') {
          transformers.push(result);
        }
      }

      let tree: any = context.Parser ? context.Parser(file.value) : parseMarkdown(file.value);

      for (const transformer of transformers) {
        const nextTree = await transformer(tree, file);
        if (nextTree !== undefined) {
          tree = nextTree;
        }
      }

      file.value = context.Compiler ? context.Compiler(tree) : hastToString(tree);
      return file;
    },
  };

  return processor;
}

describe('remarkEscalidraw plugin', () => {
  let tempDir: string;
  let sampleDiagramPath: string;

  beforeAll(async () => {
    tempDir = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'escalidraw-remark-test-'));
    sampleDiagramPath = path.join(tempDir, 'architecture.excalidraw');
    await fs.promises.writeFile(
      sampleDiagramPath,
      JSON.stringify({
        type: 'excalidraw',
        version: 2,
        elements: [
          {
            type: 'rectangle',
            x: 0,
            y: 0,
            width: 140,
            height: 70,
            strokeColor: '#ff0000',
          },
        ],
      }),
      'utf-8'
    );
  });

  afterAll(async () => {
    await fs.promises.rm(tempDir, { recursive: true, force: true });
  });

  it('transforms inline JSON escalidraw code block to <div class="escalidraw-container"><svg ...></svg></div>', async () => {
    const markdown = [
      '# Document Title',
      '',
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

    const result = await unified()
      .use(remarkParse)
      .use(remarkEscalidraw)
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeStringify, { allowDangerousHtml: true })
      .process(markdown);

    const html = String(result);

    expect(html).toContain('<div class="escalidraw-container">');
    expect(html).toContain('</div>');
    expect(html).toContain('<svg');
    expect(html).toContain('</svg>');
    expect(html).toContain('viewBox=');

    // Verify exact nesting: <div class="escalidraw-container"><svg ...></svg></div>
    expect(html).toMatch(/<div class="escalidraw-container"><svg[\s\S]*<\/svg><\/div>/);
  });

  it('leaves non-escalidraw code blocks (e.g. ts) completely untouched', async () => {
    const markdown = [
      '```ts',
      'const message: string = "hello escalidraw";',
      'console.log(message);',
      '```',
    ].join('\n');

    const result = await unified()
      .use(remarkParse)
      .use(remarkEscalidraw)
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeStringify, { allowDangerousHtml: true })
      .process(markdown);

    const html = String(result);

    expect(html).not.toContain('escalidraw-container');
    expect(html).toContain('<pre><code class="language-ts">');
    expect(html).toContain('const message: string = "hello escalidraw";');
  });

  it('transforms imported .excalidraw file reference relative to processed markdown file', async () => {
    const docPath = path.join(tempDir, 'docs', 'index.md');
    await fs.promises.mkdir(path.dirname(docPath), { recursive: true });

    const relativeDiagramPath = path.join(path.dirname(docPath), 'flow.excalidraw');
    await fs.promises.writeFile(
      relativeDiagramPath,
      JSON.stringify({
        elements: [
          {
            type: 'ellipse',
            x: 10,
            y: 10,
            width: 80,
            height: 80,
          },
        ],
      }),
      'utf-8'
    );

    const markdown = [
      '# Diagram Reference',
      '',
      '```escalidraw',
      'file: ./flow.excalidraw',
      '```',
    ].join('\n');

    const vfile: VFile = {
      value: markdown,
      history: [docPath],
      cwd: tempDir,
      toString() {
        return this.value;
      },
    };

    const result = await unified()
      .use(remarkParse)
      .use(remarkEscalidraw)
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeStringify, { allowDangerousHtml: true })
      .process(vfile);

    const html = String(result);

    expect(html).toContain('<div class="escalidraw-container"><svg');
    expect(html).toContain('</svg></div>');
    expect(html).toContain('viewBox=');
  });

  it('supports excalidraw as code fence language', async () => {
    const markdown = [
      '```excalidraw',
      JSON.stringify({
        elements: [
          {
            type: 'diamond',
            x: 0,
            y: 0,
            width: 60,
            height: 60,
          },
        ],
      }),
      '```',
    ].join('\n');

    const result = await unified()
      .use(remarkParse)
      .use(remarkEscalidraw)
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeStringify, { allowDangerousHtml: true })
      .process(markdown);

    const html = String(result);

    expect(html).toContain('<div class="escalidraw-container"><svg');
    expect(html).toContain('</svg></div>');
  });

  it('respects custom container className option', async () => {
    const markdown = [
      '```escalidraw',
      JSON.stringify({
        elements: [{ type: 'rectangle', width: 50, height: 50 }],
      }),
      '```',
    ].join('\n');

    const result = await unified()
      .use(remarkParse)
      .use(remarkEscalidraw, { className: 'custom-escalidraw-box' })
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeStringify, { allowDangerousHtml: true })
      .process(markdown);

    const html = String(result);

    expect(html).toContain('<div class="custom-escalidraw-box"><svg');
    expect(html).toContain('</svg></div>');
  });

  it('supports direct AST transformation invocation', async () => {
    const tree: MdastNode = {
      type: 'root',
      children: [
        {
          type: 'code',
          lang: 'escalidraw',
          value: JSON.stringify([{ type: 'rectangle', width: 80, height: 80 }]),
        },
        {
          type: 'code',
          lang: 'javascript',
          value: 'console.log("hello");',
        },
      ],
    };

    await remarkEscalidraw()(tree);

    expect(tree.children?.[0].type).toBe('html');
    expect(tree.children?.[0].value).toContain('<div class="escalidraw-container"><svg');
    expect(tree.children?.[0].lang).toBeUndefined();

    // JS code block unchanged
    expect(tree.children?.[1].type).toBe('code');
    expect(tree.children?.[1].lang).toBe('javascript');
  });

  it('exports renderEscalidrawToSvg, parseEscalidraw, resolveEscalidrawFile from index', async () => {
    expect(typeof renderEscalidrawToSvg).toBe('function');
    expect(typeof parseEscalidraw).toBe('function');
    expect(typeof resolveEscalidrawFile).toBe('function');
    expect(typeof remarkEscalidraw).toBe('function');

    const scene = parseEscalidraw({ elements: [{ type: 'rectangle', width: 100, height: 100 }] });
    expect(scene.elements).toHaveLength(1);

    const svg = await renderEscalidrawToSvg(scene);
    expect(svg).toContain('<svg');

    const resolved = await resolveEscalidrawFile(`file: ${sampleDiagramPath}`);
    expect(resolved.elements).toHaveLength(1);
    expect(resolved.elements[0].strokeColor).toBe('#ff0000');
  });
});
