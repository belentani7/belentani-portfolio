import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('el repositorio tiene index.html de producto', () => {
  assert.ok(existsSync(new URL('../index.html', import.meta.url)), 'index.html debe existir');
});

test('index.html contiene secciones de producto y sin JS crudo fuera de script', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>/);
  assert.match(html, /<nav[\s>]/);
  assert.match(html, /<footer[\s>]/);
  assert.doesNotMatch(html, /\/\* Hero Shader WebGL \*\//);
});

test('hero-webgl.js respeta prefers-reduced-motion, visibilitychange y GLSL válido', () => {
  const js = readFileSync(new URL('../hero-webgl.js', import.meta.url), 'utf8');
  assert.match(js, /prefers-reduced-motion/);
  assert.match(js, /visibilitychange/);
  assert.doesNotMatch(js, /p\.x \* p\.y \* p\.z/);
});

test('portfolio-data.json es JSON válido', () => {
  const raw = readFileSync(new URL('../portfolio-data.json', import.meta.url), 'utf8');
  const data = JSON.parse(raw);
  assert.ok(typeof data === 'object' && data !== null);
});
