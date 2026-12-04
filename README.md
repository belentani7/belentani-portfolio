# Pedro Belentani — Portfólio de Engenharia de Produto Independente (2026)

Plataforma oficial de posicionamento técnico e editorial de **Pedro Marcos Santos Belentani (`BELENTANI` / `belentani7`)**, refletindo a consolidação em **Engenharia de Produto Independente (2026)**: Sistemas de IA Multi-Agente, Arquitetura Trust & Safety, Experiências 3D WebGL e Engenharia Vocal Neural.

- **Contacto oficial**: `belentani7studio@proton.com`
- **Ecossistema principal**: <https://www.belentani.es>
- **Repositório GitHub**: <https://github.com/belentani7/belentani-portfolio>

## Problema que Resolve

Substitui templates estáticos genéricos por uma aplicação estática exportável de baixa latência (Next.js App Router `output: "export"`), zero rastreamento de terceiros, conformidade **RGPD / GDPR (UE 2016/679)** por concepção e módulo criptográfico cliente **AES-256-GCM (`PBKDF2-SHA-256`, 210.000 iterações)** para briefings sensíveis.

## Arquitetura Técnica

```mermaid
flowchart LR
  Visitante["Visitante / Recrutador"] --> AppStatic["Next.js Static Export (out/)"]
  AppStatic --> Hero2026["Posicionamento 2026 (IA · Trust & Safety · WebGL)"]
  AppStatic --> BlogMD["Artigos Analíticos (Parser Frontmatter Nativo)"]
  AppStatic --> VaultAES["lib/gdpr-aes256-vault.ts (Web Crypto AES-256-GCM)"]
```

## Stack Real

- **Frontend**: Next.js 16 (`output: "export"`), React 19, TypeScript 5.6, Tailwind CSS 4, Framer Motion
- **Segurança & Privacidade**: Web Crypto API (`AES-256-GCM` + `PBKDF2-SHA-256`), cabeçalhos HTTP estritos (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), RGPD Privacy by Design
- **Testes**: Node.js Native Test Runner (`node --test tests/`)

## Instalação e Verificação em 3 Comandos

```powershell
npm install
npm test
npm run build
```

## Variáveis de Ambiente

Nenhuma chave secreta é exposta ou exigida para a compilação estática (`NEXT_PUBLIC_SITE_URL` opcional para URL canônica).
