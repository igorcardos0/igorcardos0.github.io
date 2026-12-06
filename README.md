# Portfólio — Igor de Souza Cardoso

Site pessoal em Next.js (export estático) publicado no GitHub Pages: https://igorcardos0.github.io

Mostra experiência, projetos com estudos de caso e contato, em português e inglês.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Estrutura

- `app/content.ts`: experiência, projetos e estudos de caso (PT e EN).
- `app/copy.ts`: textos longos das seções.
- `app/ui.ts`: textos da interface.
- `public/`: imagens, logos, vídeos dos projetos e o currículo em PDF.
- `app/_og/opengraph-image.tsx`: origem da imagem de compartilhamento (ver o comentário no arquivo).

## Formulário de contato

O formulário envia mensagens pelo EmailJS. Copie `.env.example` para `.env.local` e preencha o Service ID, o Template ID e a Public Key.

## Deploy

Push na branch principal publica o site pelo workflow em `.github/workflows/deploy.yml`.
