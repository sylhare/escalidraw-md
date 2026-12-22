import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    dts({
      entryRoot: 'src',
      include: ['src'],
      beforeWriteFile: (filePath, content) => {
        if (filePath.endsWith('renderer.d.ts')) {
          return {
            filePath: filePath.replace('renderer.d.ts', 'index.d.ts'),
            content,
          };
        }
      },
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/renderer.ts'),
      name: 'EscalidrawCore',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
    },
    rollupOptions: {
      external: [
        'jsdom',
        '@excalidraw/utils',
        /^node:.*/,
      ],
    },
  },
});
