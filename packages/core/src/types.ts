export type ElementType =
  | 'rectangle'
  | 'diamond'
  | 'ellipse'
  | 'line'
  | 'arrow'
  | 'freedraw'
  | 'text'
  | 'image'
  | 'frame'
  | string;

export interface EscalidrawElement {
  id?: string;
  type: ElementType;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  angle?: number;
  strokeColor?: string;
  backgroundColor?: string;
  fillStyle?: 'solid' | 'hachure' | 'zigzag' | 'cross-hatch' | 'dots' | string;
  strokeWidth?: number;
  strokeStyle?: 'solid' | 'dashed' | 'dotted' | string;
  roughness?: number;
  opacity?: number;
  groupIds?: string[];
  frameId?: string | null;
  roundness?: { type: number; value?: number } | null;
  seed?: number;
  version?: number;
  versionNonce?: number;
  isDeleted?: boolean;
  boundElements?: Array<{ id: string; type: 'arrow' | 'text' }> | null;
  updated?: number;
  link?: string | null;
  locked?: boolean;
  customData?: Record<string, unknown>;
  points?: Array<[number, number]>;
  text?: string;
  fontSize?: number;
  fontFamily?: number;
  textAlign?: string;
  verticalAlign?: string;
  baseline?: number;
  containerId?: string | null;
  originalText?: string;
  [key: string]: unknown;
}

export interface EscalidrawSceneData {
  type?: string;
  version?: number;
  source?: string;
  elements: EscalidrawElement[];
  appState?: Record<string, unknown>;
  files?: Record<string, unknown>;
}

export interface EscalidrawOptions {
  appState?: Record<string, unknown>;
  files?: Record<string, unknown>;
  exportPadding?: number;
  exportWithDarkMode?: boolean;
  exportBackground?: boolean;
  viewBackgroundColor?: string;
  document?: Document;
  [key: string]: unknown;
}

export interface FileResolverOptions {
  baseDir?: string;
  cwd?: string;
}
