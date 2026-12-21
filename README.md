<div align="center">

<img src="public/logo.svg" alt="Ícone do projeto: símbolo de código em gradiente" width="96" height="96" />

# Roadmap Developer 2026

<h3>O Guia Definitivo para sua Carreira na Era da IA</h3>

<p>Trilhas de estudo completas, desde o nível Júnior até Especialista, transformadas em um site estático moderno com VitePress.</p>

<a href="https://github.com/juninmd/roadmap-developer/actions/workflows/validate.yml"><img src="https://github.com/juninmd/roadmap-developer/actions/workflows/validate.yml/badge.svg?branch=master" alt="Status do workflow Validate"></a>
<a href="https://github.com/juninmd/roadmap-developer/blob/master/LICENSE"><img src="https://img.shields.io/github/license/juninmd/roadmap-developer?style=flat-square" alt="Licença MIT"></a>
<img src="https://img.shields.io/badge/Status-Atualizado%202026-success?style=flat-square" alt="Status Atualizado 2026">

<br><br>

<img src=".github/assets/screenshots/home.png" alt="Página inicial do site com o título Roadmap Developer 2026, botões para começar pela Base ou escolher a Especialização e cartões de trilhas" width="860" />

</div>

> **Trilhas de estudo para desenvolvedores, do Júnior ao Especialista, em um site estático em português.** Para rodar localmente: `npm ci && npm run docs:dev`.

---

## 🗺️ O Que Você Vai Encontrar

Este projeto foi atualizado para refletir o mercado de tecnologia em **2026**, focando não apenas em código, mas em Inteligência Artificial, Sustentabilidade e Arquitetura Moderna.

- [**Trilha Comum (Base)**](./roadmaps/general/common.md): Git, IA Literacy, Prompt Engineering e Lógica.
- [**Guia de Estudos**](./roadmaps/general/study-guide.md): Passo a passo do nível Júnior ao Especialista.
- [**Padrões de Especialista**](./roadmaps/general/2026-specialist-patterns.md): Referências avançadas para arquitetura e carreira.
- [**Backend**](./roadmaps/backend/backend.md): Microsserviços, IA Engineering (RAG, Agents), Green Software e Observabilidade.
- [**Frontend**](./roadmaps/frontend/frontend.md): Generative UI, Server Actions, WebGPU e Acessibilidade.
- [**Full Stack**](./roadmaps/fullstack/fullstack.md): Server Components, Monorepos, Integração de IA e Arquitetura de Sistemas.
- [**Mobile**](./roadmaps/mobile/mobile.md): On-Device AI (ExecuTorch), Kotlin Multiplatform e Superapps.
- [**Inteligência Artificial**](./roadmaps/ai/artificial-intelligence.md): Agentes Autônomos, LLMOps, Fine-Tuning e Sistemas Compostos.
- [**DevOps & Platform**](./roadmaps/devops/devops.md): Platform Engineering, FinOps e GitOps.
- [**Engenharia de Dados**](./roadmaps/data/data-engineering.md): Lakehouse, Streaming e Governança.
- [**Cybersecurity**](./roadmaps/security/cybersecurity.md): Zero Trust, DevSecOps e Segurança de IA.
- [**QA & Testing**](./roadmaps/qa/qa-testing.md): Playwright, Shift-Left Testing e automação de testes com IA.
- [**📡 Tech Radar 2026**](./radar.md): Posição de cada tecnologia (Adote, Experimente, Avalie, Evite) com filtro por quadrante e links para as trilhas.
- [**Conselhos de Carreira**](./advices.md): Dicas de estudo, carreira e saúde mental.

## 🚀 Rodando Localmente

Para rodar o site de documentação na sua máquina (Node.js 20.19 ou superior):

1.  **Clone o repositório e instale as dependências:**

    ```bash
    git clone https://github.com/juninmd/roadmap-developer.git   # clona o repositório
    cd roadmap-developer                                          # entra na pasta do projeto
    npm ci                                                        # instala as dependências do package-lock.json
    ```

2.  **Verifique a qualidade e os testes:**

    ```bash
    npm run lint             # ESLint sobre o projeto
    npm run lint:md          # markdownlint nos arquivos Markdown
    npm run typecheck        # tsc --noEmit
    npm test                 # lint:md + typecheck + Vitest com cobertura (mínimo 80%)
    npm run test:coverage    # Vitest com relatório de cobertura
    ```

3.  **Rode os testes E2E (opcional):**

    ```bash
    npm run build             # gera .vitepress/dist usado pelo docs:preview
    npx playwright install    # baixa os navegadores (uma vez)
    npm run test:e2e          # Playwright em Chromium, Firefox e WebKit
    ```

4.  **Inicie o servidor de desenvolvimento:**

    ```bash
    npm run docs:dev         # VitePress em modo de desenvolvimento
    ```

    O site estará disponível em `http://localhost:5173`.

5.  **Gere a versão de produção:**

    ```bash
    npm run docs:build       # gera o site estático em .vitepress/dist
    npm run docs:preview     # serve o build gerado em http://localhost:4173
    ```

    `npm run build` é um alias de `npm run docs:build`.

## ⚙️ Como Funciona

Cada trilha é um arquivo Markdown em `roadmaps/`. O VitePress lê esses arquivos, aplica a navegação e a barra lateral definidas em `.vitepress/config.mts` e gera HTML estático.

```mermaid
flowchart TD
    A["roadmaps/*/*.md e páginas .md<br/>trilhas em Markdown"] --> B["index.md<br/>página inicial"]
    A --> C[".vitepress/config.mts<br/>nav, sidebar e Mermaid"]
    A --> D[".vitepress/theme/<br/>tema custom, TechRadar.vue e radar-data.ts"]
    B --> E["npm run docs:build<br/>VitePress build"]
    C --> E
    D --> E
    E --> F[".vitepress/dist<br/>HTML estático"]
    F --> G["GitHub Pages<br/>publica .vitepress/dist"]
```

- **Sem servidor de aplicação:** o resultado do build são arquivos estáticos; não há banco de dados nem API em execução.
- **Diagramas Mermaid** são renderizados no build pelo `vitepress-plugin-mermaid`, configurado em `.vitepress/config.mts`.
- **Tech Radar:** a página `radar.md` renderiza o componente `.vitepress/theme/TechRadar.vue` com os dados de `.vitepress/theme/radar-data.ts`; os links usam `withBase` para funcionar tanto em `/` quanto no subcaminho do GitHub Pages.

### 📁 Estrutura do Repositório

- `roadmaps/` — trilhas de estudo em Markdown, separadas por área (`ai/`, `backend/`, `data/`, `devops/`, `frontend/`, `fullstack/`, `general/`, `mobile/`, `qa/`, `security/`).
- `.vitepress/` — configuração do site (`config.mts`), tema customizado, `TechRadar.vue`, dados do radar e CSS.
- `utils/link-checker.ts` — extração e verificação de links Markdown usada pelos testes unitários.
- `tests/` — testes Vitest (`tests/link-checker.test.ts`); `tests-e2e/` — fluxos Playwright.
- `.github/workflows/` — `validate.yml`, `security.yml`, `sast.yml` e `comments-scan.yml` (guardrails reutilizáveis via `juninmd/base-actions@main`), `release-drafter.yml` (notas de release via base-actions) e `pages.yml` (deploy no GitHub Pages).

## 🛡️ CI e Guardrails

Os workflows de CI deste repositório chamam os reusable workflows de `juninmd/base-actions` pelo branch `main` (nunca por SHA), com `permissions` mínimas declaradas no topo, `concurrency` nos fluxos de pull request e sem cron próprio — a automação central da frota cuida das varreduras agendadas.

| Workflow | Guardrail base-actions | Gatilhos |
| --- | --- | --- |
| `.github/workflows/validate.yml` | `reusable-validate.yml@main` — build, lint, typecheck, testes, cobertura e segredos | `pull_request`, `push` em `main`/`master` |
| `.github/workflows/security.yml` | `reusable-security-scan.yml@main` — segredos no histórico git (Gitleaks + TruffleHog) | `push` em `main`/`master`, `pull_request`, `workflow_dispatch` |
| `.github/workflows/sast.yml` | `reusable-sast.yml@main` — TruffleHog, Trivy, Semgrep e zizmor no filesystem | `push` em `main`/`master`, `pull_request`, `workflow_dispatch` |
| `.github/workflows/comments-scan.yml` | `reusable-comments-scan.yml@main` — segredos em issues, PRs, reviews e comentários | `issue_comment`, `issues`, `pull_request_review`, `pull_request_review_comment`, `workflow_dispatch` |
| `.github/workflows/release-drafter.yml` | `reusable-release-drafter.yml@main` — rascunho de release e autolabeler | `push` em `main`/`master`, `pull_request_target` (`opened`, `reopened`, `synchronize`) |

- Actions de terceiros, quando usadas, são fixadas por SHA de commit de 40 caracteres com a tag em comentário; `juninmd/base-actions` é sempre referenciada por `@main`.
- O `comments-scan` usa apenas gatilhos de eventos e `workflow_dispatch`, sem `schedule`/cron, para preservar o custo de Actions.
- A configuração do Release Drafter está em `.github/release-drafter.yml` (categorias, autolabeler por Conventional Commits e version resolver).

## 📦 Deploy

O workflow `.github/workflows/pages.yml` faz o build (`npm ci && npm run docs:build` com `GH_PAGES=true`, base `/roadmap-developer/`) e publica `.vitepress/dist` no GitHub Pages a cada push na `master`: <https://juninmd.github.io/roadmap-developer/>

Para publicar sua própria cópia, habilite Settings > Pages > Source: GitHub Actions no seu fork.

O workflow `.github/workflows/validate.yml` roda em pull requests e pushes para `main`/`master` usando a validação reutilizável de `juninmd/base-actions`, que executa build (`npm run build`), lint e testes (`npm test`, cobrindo markdownlint, typecheck e cobertura).

## 🤝 Contribuição

Quer sugerir um novo tópico ou corrigir algo?
Leia nosso [Guia de Contribuição](./CONTRIBUTING.md) para saber como ajudar.

## ⚠️ Limitações Conhecidas

- Requer Node.js 20.19 ou superior (`engines` em `package.json`).
- O teste E2E roda em Chromium, Firefox e WebKit e depende do build em `.vitepress/dist`; sem os navegadores do Playwright instalados (`npx playwright install`), os projetos Firefox e WebKit falham.
- O deploy acontece apenas em push na `master`; pull requests não geram preview publicado.

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](./LICENSE) para detalhes.

---

_Inspirado pelo trabalho incrível da comunidade open source e projetos como roadmap.sh._
