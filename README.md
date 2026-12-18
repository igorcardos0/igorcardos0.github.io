# igorcardos0.github.io

Portfólio de Igor de Souza Cardoso, engenheiro de software (back-end e full stack).
Site estático em [Astro](https://astro.build), uma página, sem framework de UI e sem fontes baixadas.
A versão anterior (Next.js) está na branch `legacy-v1`.

## Rodar

Requer Node.js 22 ou mais novo.

```bash
npm install
npm run dev        # http://localhost:4321
npm test           # Vitest: schema, normalização, seed e formatação do feed
npm run build      # gera dist/
npm run preview    # serve dist/
```

## Estrutura

```text
src/data/profile.ts         todo o texto do site (experiência, projetos, stack, formação)
src/data/images.json        largura/altura de cada print (gerado por npm run images)
src/components/             ProjectCard, OpenSource (feed do Jenkins), Icon
src/lib/github-data.ts      lê public/data/github.json no build; cai para o seed se faltar
src/scripts/main.ts         JS progressivo: filtros, "carregar mais", scroll-spy, copiar e-mail
scripts/lib/github.mjs      schema único, normalização, contadores, parser do seed (testado)
scripts/fetch-github.mjs    coleta da API do GitHub -> public/data/github.json
docs/issues-jenkins.md      seed e fallback do feed (tabela markdown)
public/projects/<slug>/     prints em WebP
lighthouse/                 relatórios do Lighthouse (HTML)
docs/capturas/              capturas de teste em 390 px e 1440 px
```

## Feed do GitHub (open source)

O navegador nunca chama a API do GitHub. O fluxo é:

1. `.github/workflows/deploy.yml` roda a cada 30 minutos (e em todo push na `main`).
2. `scripts/fetch-github.mjs` busca, com paginação e backoff em rate limit:
   - PRs do Igor em `jenkinsci` (`author:`), reviews (`reviewed-by:`), issues atribuídas (`assignee:`) e issues em que participou (`involves:`), pela Search API;
   - o calendário de contribuições (GraphQL `contributionsCollection` com token; sem token, a página pública de contribuições);
   - commits recentes (`/search/commits`).
3. Tudo é normalizado para um schema único (`type`, `repo`, `number`, `title`, `state`, `url`, `createdAt`, `closedAt`, `mergedAt`, `resolutionMs`, `labels`, `role`) e gravado em `public/data/github.json` com `generatedAt`.
4. O build renderiza o feed em HTML estático (`<time datetime>`); o JS só calcula "há X min" e os filtros.
5. Se a coleta mudou algo além do `generatedAt`, o workflow faz commit do JSON (`[skip ci]`) e publica no GitHub Pages.

Falhas: se uma parte da API falhar, aquela parte vem do último JSON bom; se tudo falhar, o JSON anterior é mantido; na primeira execução sem JSON, o seed de `docs/issues-jenkins.md` é usado. Um JSON inválido no build também cai para o seed.

Testar o fallback localmente:

```bash
SIMULATE_API_FAILURE=1 node scripts/fetch-github.mjs                  # mantém o JSON atual
SIMULATE_API_FAILURE=1 GITHUB_DATA_OUT=/tmp/x.json node scripts/fetch-github.mjs   # gera a partir do seed
```

No PowerShell: `$env:SIMULATE_API_FAILURE='1'; node scripts/fetch-github.mjs`.

### Token

- No CI, o `GITHUB_TOKEN` do próprio workflow já basta (dados públicos).
- Opcional: crie um fine-grained PAT só com acesso de leitura a repositórios públicos e salve como secret `GH_READ_TOKEN` (Settings → Secrets and variables → Actions). O workflow usa ele quando existir.
- Localmente: `GITHUB_TOKEN=... npm run data`. Sem token também funciona, com limites menores (a busca espera 6,5 s entre páginas).
- O token só é lido do ambiente: não vai para o bundle nem para o repositório.

GitHub desativa workflows agendados depois de 60 dias sem atividade no repositório; os commits de dados mantêm o agendamento vivo, mas vale conferir a aba Actions de vez em quando.

## Regenerar os prints

Os prints de Donations Dashboard, Faro, TaskFlow e Atlas vêm de execuções locais com dados simulados; Harbor VTS, Abajur e BitEnglish vêm dos próprios repositórios (BitEnglish usa a imagem de telas da versão anterior do site, em `docs/imagens-v1/`).

```bash
# 1. clones fora deste repositório
mkdir ~/portfolio-src && cd ~/portfolio-src
for r in harbor-vts abajur atlas-frontend donations-dashboard faro taskflow-pwa bitenglish; do
  git clone --depth 1 https://github.com/igorcardos0/$r.git
done

# 2. dados simulados (reescreve o mock do Faro com nomes inventados e domínios .example,
#    cria o .env.local de demo do TaskFlow)
node scripts/seed-demos.mjs

# 3. subir os apps, cada um num terminal
(cd ~/portfolio-src/donations-dashboard && npm install && npx ng serve --port 4200)
(cd ~/portfolio-src/faro && npm install && npx next dev -p 3000)
(cd ~/portfolio-src/taskflow-pwa && npm install && npx next dev -p 3001)
(cd ~/portfolio-src/atlas-frontend/frontend && npm install && \
  NEXT_PUBLIC_DEV_MODE=true NEXT_PUBLIC_API_URL=http://localhost:3999/api npx next dev -p 3002)

# 4. capturar (1440x900, deviceScaleFactor 2) e converter para WebP (máx. 1600 px)
npx playwright install chromium
npm run shots
npm run images
```

O Atlas não tem backend de demonstração: ele roda com login local (`NEXT_PUBLIC_DEV_MODE`) e a única chamada do dashboard é respondida pelo fixture `scripts/fixtures/atlas-dashboard.mjs`. A tabela de doações do Donations Dashboard fica de fora de propósito, porque o mock gera e-mails em provedores reais. Confira cada imagem antes de publicar.

## Currículo em PDF

`npm run resume` gera `public/curriculo.pdf` a partir de `src/data/profile.ts` (os mesmos dados do site), com Playwright. Rode de novo sempre que mudar experiência, stack ou formação. O botão "Baixar currículo" só aparece quando o arquivo existe. O PDF não leva telefone nem endereço.

## Ícones e Open Graph

`node scripts/make-icons.mjs` gera `favicon.ico`, `apple-touch-icon.png` e `og.png` a partir de SVG.

## Deploy

GitHub Pages pelo workflow `deploy.yml` (Settings → Pages → Source: GitHub Actions).
