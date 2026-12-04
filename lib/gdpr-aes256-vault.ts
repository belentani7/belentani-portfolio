/**
 * Cofre de Privacidade RGPD e Criptografia Autenticada AES-256-GCM (Web Crypto API)
 * Portfólio Pedro Belentani — Engenharia de Produto Independente (2026).
 */

export interface EnvelopeMensagemSegura {
  protocolo: 'BELENTANI-PORTFOLIO-AES256-GCM-2026';
  algoritmo: 'AES-256-GCM';
  kdf: 'PBKDF2-SHA-256';
  iteracoes: number;
  saltBase64: string;
  ivBase64: string;
  cargaCifradaBase64: string;
  consentimentoRgpdIso: string;
}

export const METADADOS_CONFORMIDADE_2026 = {
  posicionamento: 'Engenharia de Produto Independente (2026) · AI Systems, Trust & Safety & 3D WebGL',
  contactoOficial: 'belentani7studio@proton.com',
  githubOficial: 'https://github.com/belentani7',
  regulamentoPrivacidade: 'GDPR / RGPD (UE) 2016/679 — Privacy by Design & Zero Tracking',
  criptografiaTransporteLocal: 'AES-256-GCM (PBKDF2-SHA-256, 210.000 iterações)',
} as const;

function codificarBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== 'undefined') return Buffer.from(bytes).toString('base64');
  let bin = '';
  for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function decodificarBase64(b64: string): Uint8Array {
  if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(b64, 'base64'));
  const bin = atob(b64);
  const res = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) res[i] = bin.charCodeAt(i);
  return res;
}

export async function cifrarBriefingClienteAes256(
  mensagemJson: string,
  fraseChave: string,
  iteracoes = 210_000,
): Promise<EnvelopeMensagemSegura> {
  if (!fraseChave || fraseChave.trim().length < 8) {
    throw new Error('Frase-chave mínima de 8 caracteres exigida para AES-256-GCM.');
  }
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const chaveBase = await globalThis.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(fraseChave),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  const chaveAes = await globalThis.crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations: iteracoes, hash: 'SHA-256' },
    chaveBase,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  );
  const cifrado = await globalThis.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv as BufferSource, tagLength: 128 },
    chaveAes,
    new TextEncoder().encode(mensagemJson) as BufferSource,
  );
  return {
    protocolo: 'BELENTANI-PORTFOLIO-AES256-GCM-2026',
    algoritmo: 'AES-256-GCM',
    kdf: 'PBKDF2-SHA-256',
    iteracoes,
    saltBase64: codificarBase64(salt),
    ivBase64: codificarBase64(iv),
    cargaCifradaBase64: codificarBase64(new Uint8Array(cifrado)),
    consentimentoRgpdIso: new Date().toISOString(),
  };
}

export async function decifrarBriefingClienteAes256(
  envelope: EnvelopeMensagemSegura,
  fraseChave: string,
): Promise<string> {
  const salt = decodificarBase64(envelope.saltBase64);
  const iv = decodificarBase64(envelope.ivBase64);
  const dados = decodificarBase64(envelope.cargaCifradaBase64);
  const chaveBase = await globalThis.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(fraseChave),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  const chaveAes = await globalThis.crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations: envelope.iteracoes, hash: 'SHA-256' },
    chaveBase,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  );
  const claro = await globalThis.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv as BufferSource, tagLength: 128 },
    chaveAes,
    dados as BufferSource,
  );
  return new TextDecoder().decode(claro);
}
