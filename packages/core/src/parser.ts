import type { EscalidrawElement, EscalidrawSceneData } from './types.js';

let nextId = 1;

const DEFAULT_ELEMENT: EscalidrawElement = {
  type: 'rectangle',
  x: 0,
  y: 0,
  width: 100,
  height: 100,
  angle: 0,
  strokeColor: '#1e1e1e',
  backgroundColor: 'transparent',
  fillStyle: 'solid',
  strokeWidth: 2,
  strokeStyle: 'solid',
  roughness: 1,
  opacity: 100,
  groupIds: [],
  frameId: null,
  roundness: null,
  version: 1,
  isDeleted: false,
  boundElements: null,
  link: null,
  locked: false,
};

function normalizeLinearElement(element: EscalidrawElement): void {
  if (element.type !== 'line' && element.type !== 'arrow') {
    return;
  }
  if (!Array.isArray(element.points) || element.points.length === 0) {
    const w = element.width ?? 100;
    const h = element.height === 0 ? 0 : (element.height ?? 0);
    element.points = [[0, 0], [w, h]];
  }
}

function normalizeTextElement(element: EscalidrawElement): void {
  if (element.type !== 'text') {
    return;
  }
  element.text ??= '';
  element.fontSize ??= 20;
  element.fontFamily ??= 1;
  element.textAlign ??= 'left';
  element.verticalAlign ??= 'top';
  element.baseline ??= 18;
}

export function normalizeElement(
  raw: Partial<EscalidrawElement> & { type?: string },
  index = 0
): EscalidrawElement {
  const normalized: EscalidrawElement = {
    ...DEFAULT_ELEMENT,
    ...raw,
    id: raw.id ?? `elem_${Date.now().toString(36)}_${index}_${nextId++}`,
    seed: typeof raw.seed === 'number' ? raw.seed : Math.floor(Math.random() * 2147483647),
    versionNonce:
      typeof raw.versionNonce === 'number' ? raw.versionNonce : Math.floor(Math.random() * 2147483647),
    updated: typeof raw.updated === 'number' ? raw.updated : Date.now(),
    groupIds: Array.isArray(raw.groupIds) ? raw.groupIds : [],
  };

  normalizeLinearElement(normalized);
  normalizeTextElement(normalized);

  return normalized;
}

export function normalizeElements(elements: unknown[]): EscalidrawElement[] {
  if (!Array.isArray(elements)) {
    return [];
  }
  return elements.map((elem, idx) =>
    normalizeElement((elem && typeof elem === 'object' ? elem : {}) as Partial<EscalidrawElement>, idx)
  );
}

function parseJsonInput(input: string): unknown {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error('Failed to parse Excalidraw JSON: input is empty');
  }
  try {
    return JSON.parse(trimmed);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to parse Excalidraw JSON: ${message}`);
  }
}

function toRecord(val: unknown): Record<string, unknown> {
  return val && typeof val === 'object' ? (val as Record<string, unknown>) : {};
}

function parseSceneObject(obj: Record<string, unknown>): EscalidrawSceneData {
  if (!Array.isArray(obj.elements)) {
    throw new Error(
      'Invalid Excalidraw data: expected an array of elements or an object with an "elements" array'
    );
  }
  return {
    type: typeof obj.type === 'string' ? obj.type : 'excalidraw',
    version: typeof obj.version === 'number' ? obj.version : 2,
    source: typeof obj.source === 'string' ? obj.source : 'https://excalidraw.com',
    elements: normalizeElements(obj.elements),
    appState: toRecord(obj.appState),
    files: toRecord(obj.files),
  };
}

export function parseEscalidraw(input: string | unknown): EscalidrawSceneData {
  const parsed = typeof input === 'string' ? parseJsonInput(input) : input;

  if (Array.isArray(parsed)) {
    return {
      type: 'excalidraw',
      version: 2,
      source: 'https://excalidraw.com',
      elements: normalizeElements(parsed),
      appState: {},
      files: {},
    };
  }

  if (parsed && typeof parsed === 'object') {
    return parseSceneObject(parsed as Record<string, unknown>);
  }

  throw new Error(
    'Invalid Excalidraw data: expected an array of elements or an object with an "elements" array'
  );
}
