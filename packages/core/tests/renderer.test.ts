import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  extractFileReference,
  getOrCreateDocument,
  isFileReference,
  normalizeElement,
  normalizeElements,
  parseEscalidraw,
  renderSvg,
  renderSvgElement,
  resolveDiagram,
  resolveDiagramSync,
} from '../src/renderer.js';

describe('Excalidraw Parser', () => {
  it('parses full Excalidraw format with appState and files', () => {
    const raw = {
      type: 'excalidraw',
      version: 2,
      source: 'https://excalidraw.com',
      elements: [
        {
          type: 'rectangle',
          x: 10,
          y: 20,
          width: 150,
          height: 80,
        },
      ],
      appState: {
        viewBackgroundColor: '#abcdef',
      },
      files: {},
    };

    const scene = parseEscalidraw(raw);
    expect(scene.type).toBe('excalidraw');
    expect(scene.elements).toHaveLength(1);
    expect(scene.elements[0].type).toBe('rectangle');
    expect(scene.elements[0].x).toBe(10);
    expect(scene.elements[0].y).toBe(20);
    expect(scene.elements[0].width).toBe(150);
    expect(scene.elements[0].height).toBe(80);
    expect(scene.elements[0].isDeleted).toBe(false);
    expect(scene.elements[0].id).toBeDefined();
    expect(typeof scene.elements[0].seed).toBe('number');
    expect(scene.appState?.viewBackgroundColor).toBe('#abcdef');
  });

  it('parses simplified elements array', () => {
    const raw = [
      { type: 'ellipse', x: 0, y: 0, width: 50, height: 50 },
      { type: 'diamond', x: 60, y: 0, width: 40, height: 40 },
    ];

    const scene = parseEscalidraw(raw);
    expect(scene.elements).toHaveLength(2);
    expect(scene.elements[0].type).toBe('ellipse');
    expect(scene.elements[1].type).toBe('diamond');
  });

  it('parses JSON string with elements', () => {
    const jsonStr = JSON.stringify({
      elements: [{ type: 'rectangle', width: 200, height: 100 }],
    });

    const scene = parseEscalidraw(jsonStr);
    expect(scene.elements).toHaveLength(1);
    expect(scene.elements[0].width).toBe(200);
    expect(scene.elements[0].height).toBe(100);
  });

  it('normalizes missing fields on elements', () => {
    const element = normalizeElement({ type: 'arrow', width: 120, height: 0 });
    expect(element.id).toBeDefined();
    expect(element.isDeleted).toBe(false);
    expect(element.version).toBe(1);
    expect(element.strokeColor).toBe('#1e1e1e');
    expect(element.backgroundColor).toBe('transparent');
    expect(element.points).toEqual([
      [0, 0],
      [120, 0],
    ]);

    const normalizedBatch = normalizeElements([{ type: 'rectangle' }, { type: 'ellipse' }]);
    expect(normalizedBatch).toHaveLength(2);
    expect(normalizedBatch[0].type).toBe('rectangle');
    expect(normalizedBatch[1].type).toBe('ellipse');
  });

  it('normalizes text elements with defaults', () => {
    const element = normalizeElement({ type: 'text', text: 'Sample text' });
    expect(element.text).toBe('Sample text');
    expect(element.fontSize).toBe(20);
    expect(element.fontFamily).toBe(1);
    expect(element.textAlign).toBe('left');
  });

  it('throws helpful error on invalid JSON string', () => {
    expect(() => parseEscalidraw('not a valid json {')).toThrowError(
      /Failed to parse Excalidraw JSON/
    );
  });

  it('throws error on empty string', () => {
    expect(() => parseEscalidraw('   ')).toThrowError(
      'Failed to parse Excalidraw JSON: input is empty'
    );
  });

  it('throws error when data has no elements array', () => {
    expect(() => parseEscalidraw({ foo: 'bar' })).toThrowError(
      /Invalid Excalidraw data: expected an array of elements or an object with an "elements" array/
    );
  });
});

describe('File Resolver', () => {
  let tempDir: string;
  let testFilePath: string;
  const sampleDiagram = {
    type: 'excalidraw',
    version: 2,
    elements: [
      {
        type: 'rectangle',
        x: 0,
        y: 0,
        width: 100,
        height: 100,
      },
    ],
  };

  beforeAll(async () => {
    tempDir = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'escalidraw-test-'));
    testFilePath = path.join(tempDir, 'sample.excalidraw');
    await fs.promises.writeFile(testFilePath, JSON.stringify(sampleDiagram), 'utf-8');
  });

  afterAll(async () => {
    await fs.promises.rm(tempDir, { recursive: true, force: true });
  });

  it('detects file references from directives and objects', () => {
    expect(extractFileReference('file: ./my-diagram.excalidraw')).toBe('./my-diagram.excalidraw');
    expect(extractFileReference('src: ./path/to/file.json')).toBe('./path/to/file.json');
    expect(extractFileReference('file: "./quoted.excalidraw"')).toBe('./quoted.excalidraw');
    expect(extractFileReference('{"file": "./data.excalidraw"}')).toBe('./data.excalidraw');
    expect(extractFileReference('{"src": "./data.excalidraw"}')).toBe('./data.excalidraw');
    expect(extractFileReference({ file: './object-file.excalidraw' })).toBe(
      './object-file.excalidraw'
    );
    expect(extractFileReference({ src: './object-src.excalidraw' })).toBe('./object-src.excalidraw');

    expect(isFileReference('file: ./test.excalidraw')).toBe(true);
    expect(isFileReference('{"elements": []}')).toBe(false);
    expect(isFileReference({ elements: [] })).toBe(false);
    expect(isFileReference('not a reference')).toBe(false);
  });

  it('resolves relative file paths asynchronously', async () => {
    const scene = await resolveDiagram('file: ./sample.excalidraw', { baseDir: tempDir });
    expect(scene.elements).toHaveLength(1);
    expect(scene.elements[0].type).toBe('rectangle');
  });

  it('resolves relative file paths synchronously', () => {
    const scene = resolveDiagramSync({ file: 'sample.excalidraw' }, { baseDir: tempDir });
    expect(scene.elements).toHaveLength(1);
    expect(scene.elements[0].type).toBe('rectangle');
  });

  it('throws helpful error message when referenced file does not exist', async () => {
    const missingFile = './missing-file.excalidraw';
    await expect(
      resolveDiagram(`file: ${missingFile}`, { baseDir: tempDir })
    ).rejects.toThrowError(
      new RegExp(`Excalidraw file not found: "${missingFile}" \\(resolved to ".+"\\)`)
    );

    expect(() =>
      resolveDiagramSync({ file: missingFile }, { baseDir: tempDir })
    ).toThrowError(
      new RegExp(`Excalidraw file not found: "${missingFile}" \\(resolved to ".+"\\)`)
    );
  });
});

describe('SVG Renderer Engine', () => {
  it('provides a JSDOM document instance in Node.js environment', () => {
    const doc = getOrCreateDocument();
    expect(doc).toBeDefined();
    expect(typeof doc.createElement).toBe('function');
  });

  it('renders rectangle element to SVG with viewBox, dimensions, and path/rect', async () => {
    const elements = [
      {
        type: 'rectangle',
        x: 0,
        y: 0,
        width: 120,
        height: 80,
      },
    ];

    const svg = await renderSvg(elements);

    expect(svg).toContain('<svg');
    expect(svg).toContain('viewBox=');
    expect(svg).toContain('width=');
    expect(svg).toContain('height=');
    expect(svg).toContain('<path');
    expect(svg).toContain('<rect');

    // Parse viewBox to verify dimensions
    const viewBoxMatch = svg.match(/viewBox="([^"]+)"/);
    expect(viewBoxMatch).not.toBeNull();
    const parts = viewBoxMatch![1].split(' ').map(Number);
    expect(parts.length).toBe(4);
    // Elements width 120 + padding >= 120
    expect(parts[2]).toBeGreaterThanOrEqual(120);
    // Elements height 80 + padding >= 80
    expect(parts[3]).toBeGreaterThanOrEqual(80);
  });

  it('renders arrow element with path elements', async () => {
    const elements = [
      {
        id: 'arrow-1',
        type: 'arrow',
        x: 10,
        y: 10,
        width: 100,
        height: 50,
        points: [
          [0, 0],
          [100, 50],
        ],
      },
    ];

    const svg = await renderSvg(elements);
    expect(svg).toContain('<svg');
    expect(svg).toContain('viewBox=');
    expect(svg).toContain('<path');
  });

  it('renders text element and contains text content', async () => {
    const elements = [
      {
        type: 'text',
        x: 0,
        y: 0,
        width: 150,
        height: 30,
        text: 'Escalidraw Core Architecture',
      },
    ];

    const svg = await renderSvg(elements);
    expect(svg).toContain('<svg');
    expect(svg).toContain('Escalidraw Core Architecture');
  });

  it('renders from JSON string directly', async () => {
    const jsonStr = JSON.stringify({
      elements: [
        {
          type: 'rectangle',
          x: 0,
          y: 0,
          width: 90,
          height: 90,
        },
      ],
    });

    const svg = await renderSvg(jsonStr);
    expect(svg).toContain('<svg');
    expect(svg).toContain('<path');
  });

  it('renders directly from SVGSVGElement node', async () => {
    const svgElem = await renderSvgElement([
      { type: 'rectangle', x: 0, y: 0, width: 50, height: 50 },
    ]);
    expect(svgElem).toBeDefined();
    expect(svgElem.tagName.toLowerCase()).toBe('svg');
    expect(svgElem.getAttribute('viewBox')).toBeTruthy();
  });

  it('respects viewBackgroundColor and dark mode options', async () => {
    const svg = await renderSvg(
      [{ type: 'rectangle', x: 0, y: 0, width: 100, height: 100 }],
      {
        viewBackgroundColor: '#123456',
        exportWithDarkMode: true,
      }
    );

    expect(svg).toContain('#123456');
  });

  it('renders diagram resolved from file reference', async () => {
    const tempDir = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'escalidraw-render-test-'));
    const filePath = path.join(tempDir, 'diagram.excalidraw');
    await fs.promises.writeFile(
      filePath,
      JSON.stringify({
        elements: [{ type: 'rectangle', x: 0, y: 0, width: 100, height: 100 }],
      }),
      'utf-8'
    );

    try {
      const svg = await renderSvg('file: ./diagram.excalidraw', { baseDir: tempDir });
      expect(svg).toContain('<svg');
      expect(svg).toContain('<path');
    } finally {
      await fs.promises.rm(tempDir, { recursive: true, force: true });
    }
  });
});
