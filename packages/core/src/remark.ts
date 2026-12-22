import path from 'node:path';
import { renderSvg as renderEscalidrawToSvg } from './renderer.js';
import type { EscalidrawOptions, FileResolverOptions } from './types.js';

export { renderEscalidrawToSvg };

export interface RemarkEscalidrawOptions extends EscalidrawOptions, FileResolverOptions {
  className?: string;
}

export interface MdastNode {
  type: string;
  lang?: string | null;
  meta?: string | null;
  value?: string;
  children?: MdastNode[];
  data?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface VFileLike {
  path?: string;
  history?: string[];
  cwd?: string;
  value?: string;
  [key: string]: unknown;
}

export type RemarkTransformer = (tree: MdastNode, file?: VFileLike) => Promise<void>;

function resolveBaseDir(file?: VFileLike, options?: RemarkEscalidrawOptions): string {
  if (options?.baseDir) {
    return options.baseDir;
  }

  const filePath = file?.history?.[0] || file?.path;
  if (filePath) {
    const cwd = file?.cwd || options?.cwd || process.cwd();
    const absoluteFilePath = path.isAbsolute(filePath) ? filePath : path.resolve(cwd, filePath);
    return path.dirname(absoluteFilePath);
  }

  if (file?.cwd) {
    return file.cwd;
  }

  return options?.cwd || process.cwd();
}

function collectEscalidrawNodes(node: MdastNode, matches: MdastNode[]): void {
  if (!node || typeof node !== 'object') {
    return;
  }

  if (node.type === 'code') {
    const lang = typeof node.lang === 'string' ? node.lang.trim().toLowerCase() : '';
    if (lang === 'escalidraw' || lang === 'excalidraw') {
      matches.push(node);
    }
  }

  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      collectEscalidrawNodes(child, matches);
    }
  }
}

export function remarkEscalidraw(
  tree: MdastNode,
  file?: VFileLike
): Promise<void>;
export function remarkEscalidraw(
  options?: RemarkEscalidrawOptions
): RemarkTransformer;
export function remarkEscalidraw(
  optionsOrTree?: RemarkEscalidrawOptions | MdastNode,
  maybeFile?: VFileLike
): RemarkTransformer | Promise<void> {
  const isDirectAstCall =
    optionsOrTree !== null &&
    typeof optionsOrTree === 'object' &&
    ('type' in optionsOrTree || 'children' in optionsOrTree);

  const options: RemarkEscalidrawOptions = isDirectAstCall
    ? {}
    : ((optionsOrTree as RemarkEscalidrawOptions) ?? {});

  const transformer: RemarkTransformer = async (tree: MdastNode, file?: VFileLike): Promise<void> => {
    const matches: MdastNode[] = [];
    collectEscalidrawNodes(tree, matches);

    if (matches.length === 0) {
      return;
    }

    const baseDir = resolveBaseDir(file, options);
    const className = options.className ?? 'escalidraw-container';

    await Promise.all(
      matches.map(async (node) => {
        const rawContent = node.value ?? '';
        const svg = await renderEscalidrawToSvg(rawContent, {
          ...options,
          baseDir,
        });

        node.type = 'html';
        node.value = `<div class="${className}">${svg}</div>`;
        delete node.lang;
        delete node.meta;
      })
    );
  };

  if (isDirectAstCall) {
    return transformer(optionsOrTree as MdastNode, maybeFile);
  }

  return transformer;
}
