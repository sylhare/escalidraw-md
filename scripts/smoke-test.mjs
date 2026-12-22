import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const coreDir = path.resolve(rootDir, 'packages/core');

let tmpDir = null;
let tarballPath = null;

try {
  console.log('Building packages/core...');
  execSync('pnpm --filter ./packages/core run build', {
    cwd: rootDir,
    stdio: 'inherit',
  });

  console.log('Packing @sylhare/escalidraw-core...');
  const packOutput = execSync('pnpm pack', {
    cwd: coreDir,
    encoding: 'utf-8',
  });

  const lines = packOutput.trim().split('\n');
  const tarballName = lines
    .slice()
    .reverse()
    .find((line) => line.trim().endsWith('.tgz'))
    ?.trim();

  if (tarballName) {
    tarballPath = path.resolve(coreDir, tarballName);
  } else {
    const files = fs.readdirSync(coreDir);
    const found = files.find((f) => f.endsWith('.tgz'));
    if (found) {
      tarballPath = path.resolve(coreDir, found);
    }
  }

  if (!tarballPath || !fs.existsSync(tarballPath)) {
    throw new Error(`Failed to locate generated tarball in ${coreDir}`);
  }

  console.log(`Generated tarball at: ${tarballPath}`);

  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'smoke-test-'));
  console.log(`Created isolated test directory at: ${tmpDir}`);

  const packageJson = {
    name: 'smoke-test-isolated',
    version: '1.0.0',
    type: 'module',
    private: true,
  };

  fs.writeFileSync(
    path.join(tmpDir, 'package.json'),
    JSON.stringify(packageJson, null, 2),
    'utf-8'
  );

  console.log('Installing packed tarball in isolated directory...');
  execSync(`pnpm add "${tarballPath}"`, {
    cwd: tmpDir,
    stdio: 'inherit',
  });

  const verifyScript = `
import assert from 'node:assert';
import { remarkEscalidraw, renderSvg } from '@sylhare/escalidraw-core';

assert.strictEqual(
  typeof remarkEscalidraw,
  'function',
  'remarkEscalidraw must be exported as a function'
);
assert.strictEqual(
  typeof renderSvg,
  'function',
  'renderSvg must be exported as a function'
);

const sampleElements = [
  {
    type: 'rectangle',
    x: 10,
    y: 20,
    width: 150,
    height: 80,
  },
];

const svg = await renderSvg(sampleElements);

assert.ok(svg && typeof svg === 'string', 'renderSvg output must be a string');
assert.ok(svg.length > 0, 'renderSvg output must not be empty');
assert.ok(svg.includes('<svg'), 'renderSvg output must contain <svg tag');
assert.ok(svg.includes('</svg>'), 'renderSvg output must contain </svg> tag');

console.log('Verification succeeded: valid SVG markup generated (' + svg.length + ' bytes)');
`;

  fs.writeFileSync(path.join(tmpDir, 'verify.mjs'), verifyScript, 'utf-8');

  console.log('Executing isolated verification script...');
  execSync('node verify.mjs', {
    cwd: tmpDir,
    stdio: 'inherit',
  });

  console.log('Smoke test passed successfully.');
} catch (error) {
  console.error('Smoke test failed:', error);
  process.exitCode = 1;
} finally {
  if (tarballPath && fs.existsSync(tarballPath)) {
    try {
      fs.unlinkSync(tarballPath);
      console.log(`Cleaned up tarball at ${tarballPath}`);
    } catch (cleanupErr) {
      console.warn(`Warning: Failed to remove tarball ${tarballPath}:`, cleanupErr);
    }
  }

  if (tmpDir && fs.existsSync(tmpDir)) {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
      console.log(`Cleaned up temporary directory at ${tmpDir}`);
    } catch (cleanupErr) {
      console.warn(`Warning: Failed to remove temporary directory ${tmpDir}:`, cleanupErr);
    }
  }
}
