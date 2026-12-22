import { exportScene } from '@excalidraw/utils';
import { JSDOM } from 'jsdom';
import { normalizeElements, parseEscalidraw } from './parser.js';
import { isFileReference, resolveDiagram } from './resolver.js';
import type {
  EscalidrawElement,
  EscalidrawOptions,
  EscalidrawSceneData,
  FileResolverOptions,
} from './types.js';

export * from './types.js';
export * from './parser.js';
export * from './resolver.js';
export { exportScene };

// Polyfill __dirname on globalThis in ESM Node if not present
if (
  typeof globalThis !== 'undefined' &&
  typeof (globalThis as unknown as { __dirname?: string }).__dirname === 'undefined' &&
  typeof process !== 'undefined' &&
  typeof process.cwd === 'function'
) {
  (globalThis as unknown as { __dirname: string }).__dirname = process.cwd();
}

let cachedDocument: Document | null = null;

export function getOrCreateDocument(customDoc?: Document): Document {
  if (customDoc) {
    return customDoc;
  }
  if (typeof document !== 'undefined') {
    return document;
  }
  if (!cachedDocument) {
    const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');
    cachedDocument = dom.window.document;
  }
  return cachedDocument;
}

async function resolveInputToSceneData(
  input: EscalidrawSceneData | EscalidrawElement[] | string | unknown,
  options?: FileResolverOptions
): Promise<EscalidrawSceneData> {
  if (typeof input === 'string') {
    return isFileReference(input) ? resolveDiagram(input, options) : parseEscalidraw(input);
  }

  if (Array.isArray(input)) {
    return {
      type: 'excalidraw',
      version: 2,
      source: 'https://excalidraw.com',
      elements: normalizeElements(input),
      appState: {},
      files: {},
    };
  }

  if (input && typeof input === 'object') {
    return isFileReference(input) ? resolveDiagram(input, options) : parseEscalidraw(input);
  }

  throw new Error('Invalid input: expected EscalidrawSceneData, EscalidrawElement[], or JSON string');
}

function buildAppState(
  sceneState?: Record<string, unknown>,
  options?: EscalidrawOptions
): Record<string, unknown> {
  const appState: Record<string, unknown> = {
    ...sceneState,
    ...(options?.appState ?? {}),
  };

  if (options?.exportPadding !== undefined) {
    appState.exportPadding = options.exportPadding;
  }
  if (options?.exportWithDarkMode !== undefined) {
    appState.exportWithDarkMode = options.exportWithDarkMode;
  }
  if (options?.exportBackground !== undefined) {
    appState.exportBackground = options.exportBackground;
  }
  if (options?.viewBackgroundColor !== undefined) {
    appState.viewBackgroundColor = options.viewBackgroundColor;
  }

  return appState;
}

export async function renderSvgElement(
  input: EscalidrawSceneData | EscalidrawElement[] | string | unknown,
  options?: EscalidrawOptions & FileResolverOptions
): Promise<SVGSVGElement> {
  const sceneData = await resolveInputToSceneData(input, options);
  const doc = getOrCreateDocument(options?.document);
  const appState = buildAppState(sceneData.appState, options);
  const files = {
    ...sceneData.files,
    ...(options?.files ?? {}),
  };

  const svg = (await exportScene({
    type: 'svg',
    data: {
      elements: sceneData.elements,
      appState,
      files,
    },
    config: {
      environment: {
        document: doc,
      },
    },
  })) as SVGSVGElement;

  return svg;
}

export async function renderSvg(
  input: EscalidrawSceneData | EscalidrawElement[] | string | unknown,
  options?: EscalidrawOptions & FileResolverOptions
): Promise<string> {
  const svg = await renderSvgElement(input, options);
  return svg.outerHTML;
}
