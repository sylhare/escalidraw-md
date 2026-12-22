export {
  remarkEscalidraw,
  renderEscalidrawToSvg,
  type RemarkEscalidrawOptions,
  type MdastNode,
  type VFileLike,
  type RemarkTransformer,
} from './remark.js';

export {
  renderSvg,
  renderSvg as renderEscalidrawToSvgInRenderer,
  renderSvgElement,
  getOrCreateDocument,
  exportScene,
} from './renderer.js';

export {
  parseEscalidraw,
  normalizeElement,
  normalizeElements,
} from './parser.js';

export {
  resolveDiagram,
  resolveDiagram as resolveEscalidrawFile,
  resolveDiagramSync,
  extractFileReference,
  isFileReference,
  resolveFilePath,
} from './resolver.js';

export * from './types.js';
