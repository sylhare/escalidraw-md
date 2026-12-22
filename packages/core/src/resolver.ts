import fs from 'node:fs';
import path from 'node:path';
import { parseEscalidraw } from './parser.js';
import type { EscalidrawSceneData, FileResolverOptions } from './types.js';

function extractFromObject(input: unknown): string | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return null;
  }
  const record = input as Record<string, unknown>;
  if (typeof record.file === 'string') {
    return record.file.trim();
  }
  if (typeof record.src === 'string') {
    return record.src.trim();
  }
  return null;
}

function extractFromString(trimmed: string): string | null {
  const directiveMatch = trimmed.match(/^(?:file|src):\s*["']?([^"'\r\n]+)["']?$/i);
  if (directiveMatch) {
    return directiveMatch[1].trim();
  }

  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    try {
      return extractFromObject(JSON.parse(trimmed));
    } catch {
      return null;
    }
  }

  return null;
}

export function extractFileReference(input: unknown): string | null {
  if (typeof input === 'string') {
    const trimmed = input.trim();
    return trimmed ? extractFromString(trimmed) : null;
  }
  return extractFromObject(input);
}

export function isFileReference(input: unknown): boolean {
  return extractFileReference(input) !== null;
}

export function resolveFilePath(fileRef: string, options?: FileResolverOptions): string {
  const baseDir = options?.baseDir ?? options?.cwd ?? process.cwd();
  return path.isAbsolute(fileRef) ? fileRef : path.resolve(baseDir, fileRef);
}

export async function resolveDiagram(
  input: string | unknown,
  options?: FileResolverOptions
): Promise<EscalidrawSceneData> {
  const fileRef = extractFileReference(input);
  if (!fileRef) {
    return parseEscalidraw(input);
  }

  const resolvedPath = resolveFilePath(fileRef, options);

  let exists = false;
  try {
    await fs.promises.access(resolvedPath, fs.constants.F_OK);
    exists = true;
  } catch {
    exists = false;
  }

  if (!exists) {
    throw new Error(`Excalidraw file not found: "${fileRef}" (resolved to "${resolvedPath}")`);
  }

  const content = await fs.promises.readFile(resolvedPath, 'utf-8');
  return parseEscalidraw(content);
}

export function resolveDiagramSync(
  input: string | unknown,
  options?: FileResolverOptions
): EscalidrawSceneData {
  const fileRef = extractFileReference(input);
  if (!fileRef) {
    return parseEscalidraw(input);
  }

  const resolvedPath = resolveFilePath(fileRef, options);

  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`Excalidraw file not found: "${fileRef}" (resolved to "${resolvedPath}")`);
  }

  const content = fs.readFileSync(resolvedPath, 'utf-8');
  return parseEscalidraw(content);
}
