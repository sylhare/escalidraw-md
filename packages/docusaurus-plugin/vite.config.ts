import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  resolve: {
    alias: {
      '@sylhare/escalidraw-core': resolve(__dirname, '../core/src/index.ts'),
    },
  },
  plugins: [
    {
      name: 'copy-theme-css',
      closeBundle() {
        const src = resolve(__dirname, 'src/theme/escalidraw.css');
        const dest = resolve(__dirname, 'dist/theme/escalidraw.css');
        mkdirSync(dirname(dest), { recursive: true });
        copyFileSync(src, dest);
      },
    },
    dts({
      entryRoot: 'src',
      include: ['src'],
    }) as any,
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'EscalidrawPlugin',
      formats: ['es', 'cjs'],
      fileName: (format: string) => (format === 'es' ? 'index.js' : 'index.cjs'),
    },
    rollupOptions: {
      external: [
        '@sylhare/escalidraw-core',
        '@docusaurus/core',
        '@docusaurus/types',
        /^node:.*/,
      ],
      output: {
        exports: 'named',
      },
    },
  },
});
