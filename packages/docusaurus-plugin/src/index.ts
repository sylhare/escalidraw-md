import pluginEscalidraw from './plugin.js';

export default pluginEscalidraw;
export { pluginEscalidraw };

export {
  remarkEscalidraw,
  renderEscalidrawToSvg,
  renderSvg,
  renderSvgElement,
  getOrCreateDocument,
  exportScene,
  parseEscalidraw,
  normalizeElement,
  normalizeElements,
  resolveDiagram,
  resolveEscalidrawFile,
  resolveDiagramSync,
  extractFileReference,
  isFileReference,
  resolveFilePath,
  type RemarkEscalidrawOptions,
  type MdastNode,
  type VFileLike,
  type RemarkTransformer,
  type EscalidrawSceneData,
  type EscalidrawElement,
  type EscalidrawOptions,
  type FileResolverOptions,
} from '@escalidraw-md/core';

export * from './plugin.js';
export * from '@escalidraw-md/core';
