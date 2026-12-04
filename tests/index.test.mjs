import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('HTML Identity Gate: portfólio profissional não contém index.html intruso de JUDAS ERA OMEGA CORE', () => {
  assert.equal(
    existsSync(new URL('../index.html', import.meta.url)),
    false,
    'Raiz Next.js não deve conter index.html estático intruso que sequestre o deploy Vercel'
  );
  const page = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8');
  const hero = readFileSync(new URL('../components/Hero.tsx', import.meta.url), 'utf8');
  assert.match(page, /SovereignLab/);
  assert.match(hero, /Pedro/);
  assert.match(hero, /Belentani/);
  assert.doesNotMatch(hero, /JUDAS ERA OMEGA CORE — Archivo Vivo V3/);
});

test('HTML Identity Gate: out/index.html compilado (quando presente) entrega identidade profissional própria', () => {
  const outHtmlUrl = new URL('../out/index.html', import.meta.url);
  if (existsSync(outHtmlUrl)) {
    const html = readFileSync(outHtmlUrl, 'utf8');
    assert.match(html, /Pedro/i);
    assert.match(html, /Belentani/i);
    assert.doesNotMatch(html, /JUDAS ERA OMEGA CORE — Archivo Vivo V3/);
  }
});
