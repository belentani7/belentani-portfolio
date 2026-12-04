import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('portfólio 2026 reflete transição para engenharia de produto independente, RGPD e AES-256-GCM', () => {
  const hero = readFileSync(new URL('../components/Hero.tsx', import.meta.url), 'utf8');
  const about = readFileSync(new URL('../components/About.tsx', import.meta.url), 'utf8');
  const footer = readFileSync(new URL('../components/Footer.tsx', import.meta.url), 'utf8');
  const vault = readFileSync(new URL('../lib/gdpr-aes256-vault.ts', import.meta.url), 'utf8');

  assert.match(hero, /Engenharia de Produto Independente/i);
  assert.match(hero, /2026/);
  assert.match(about, /AES-256-GCM/);
  assert.match(about, /RGPD/);
  assert.match(footer, /belentani7studio@proton\.com/);
  assert.match(footer, /github\.com\/belentani7/);
  assert.match(vault, /AES-GCM/);
  assert.match(vault, /PBKDF2/);
});

test('Web Crypto AES-256-GCM nativa do runtime cifra e decifra payload com integridade', async () => {
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const baseKey = await globalThis.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode('Belentani-2026-Portfolio!'),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  const aesKey = await globalThis.crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 12000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
  const msg = JSON.stringify({ autor: 'Pedro Belentani', rgpd: true, ano: 2026 });
  const enc = await globalThis.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, tagLength: 128 },
    aesKey,
    new TextEncoder().encode(msg),
  );
  const dec = await globalThis.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv, tagLength: 128 },
    aesKey,
    enc,
  );
  assert.equal(new TextDecoder().decode(dec), msg);
});
