<div align="center">

<img src="public/logo.svg" alt="Ícone do projeto: símbolo de código em gradiente" width="96" height="96" />

# Roadmap Developer 2026

<h3>Trilhas de estudo em português para quem desenvolve software, do Júnior ao Especialista</h3>

<p><a href="https://juninmd.github.io/roadmap-developer/"><strong>Abrir o site</strong></a> · <a href="https://juninmd.github.io/roadmap-developer/roadmap">Descobrir minha trilha</a> · <a href="https://juninmd.github.io/roadmap-developer/radar">Tech Radar</a></p>

<a href="https://github.com/juninmd/roadmap-developer/actions/workflows/validate.yml"><img src="https://github.com/juninmd/roadmap-developer/actions/workflows/validate.yml/badge.svg?branch=master" alt="Status do workflow Validate"></a>
<a href="https://github.com/juninmd/roadmap-developer/blob/master/LICENSE"><img src="https://img.shields.io/github/license/juninmd/roadmap-developer?style=flat-square" alt="Licença MIT"></a>
<img src="https://img.shields.io/badge/Status-Atualizado%202026-success?style=flat-square" alt="Status Atualizado 2026">

<br><br>

<img src=".github/assets/screenshots/home.png" alt="Página inicial do site com o título Roadmap Developer 2026, botões para começar pela Base ou escolher a Especialização e cartões de trilhas" width="860" />

</div>

Site gratuito, sem cadastro. Para rodar na sua máquina: `npm ci && npm run docs:dev`.

## 🧭 O Que Dá para Fazer no Site

| Descobrir por onde ir | Ver o que adotar ou evitar |
| --- | --- |
| <img src=".github/assets/screenshots/quiz.png" alt="Resultado do teste: trilha recomendada Backend, 86% de compatibilidade, com DevOps como segunda opção" width="420" /> | <img src=".github/assets/screenshots/radar.png" alt="Tech Radar 2026 no tema escuro, com tecnologias em quatro anéis: Adote, Experimente, Avalie e Evite" width="420" /> |
| Quatro perguntas indicam a trilha que mais combina com você. | O Tech Radar filtra por quadrante e leva à trilha de cada tecnologia. |

- **Marcar o que já estudou:** cada trilha tem uma lista de tópicos e uma barra de progresso, salvas só no seu navegador.
- **Levar o plano com você:** a página Visão Geral baixa um checklist em Markdown com o que você já concluiu.
- **Buscar** em todas as trilhas com `Ctrl K`.

## 🗺️ Trilhas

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
    A --> D[".vitepress/theme/<br/>tema, radar, teste de trilha e progresso"]
    B --> E["npm run docs:build<br/>VitePress build"]
    C --> E
    D --> E
    E --> F[".vitepress/dist<br/>HTML estático"]
    F --> G["GitHub Pages<br/>publica .vitepress/dist"]
```

- **Sem servidor de aplicação:** o resultado do build são arquivos estáticos; não há banco de dados nem API em execução. O progresso fica no `localStorage` do navegador de cada pessoa.
- **Diagramas Mermaid** são renderizados no build pelo `vitepress-plugin-mermaid`, configurado em `.vitepress/config.mts`.
- **Tech Radar:** a página `radar.md` renderiza o componente `.vitepress/theme/TechRadar.vue` com os dados de `.vitepress/theme/radar-data.ts`; os links usam `withBase` para funcionar tanto em `/` quanto no subcaminho do GitHub Pages.

### 📁 Estrutura do Repositório

- `roadmaps/` — trilhas de estudo em Markdown, separadas por área (`ai/`, `backend/`, `data/`, `devops/`, `frontend/`, `fullstack/`, `general/`, `mobile/`, `qa/`, `security/`).
- `.vitepress/` — configuração do site (`config.mts`) e tema: `TechRadar.vue`, `TrailProgress.vue`, `components/` (teste de trilha e exportação do plano), dados do radar e CSS.
- `utils/` — regras sem interface, cobertas pelos testes: `trail-recommender.ts` (teste de trilha), `trail-progress.ts` (progresso), `study-plan.ts` (exportação) e `link-checker.ts` (links dos arquivos Markdown).
- `tests/` — testes Vitest; `tests-e2e/` — fluxos Playwright.
- `.github/workflows/` — `validate.yml`, `security.yml`, `sast.yml` e `comments-scan.yml` (guardrails reutilizáveis via `juninmd/base-actions@main`), `release-drafter.yml` (notas de release via base-actions) e `pages.yml` (deploy no GitHub Pages).

## 🛡️ CI

Os workflows chamam os modelos reutilizáveis de `juninmd/base-actions@main`.

| Workflow | O que confere |
| --- | --- |
| `validate.yml` | build, lint, tipos, testes e cobertura |
| `security.yml` | segredos no histórico do git |
| `sast.yml` | TruffleHog, Trivy, Semgrep e zizmor nos arquivos |
| `comments-scan.yml` | segredos em issues, PRs e comentários |
| `release-drafter.yml` | rascunho das notas de versão |

## 📦 Deploy

O workflow `.github/workflows/pages.yml` faz o build (`npm ci && npm run docs:build` com `GH_PAGES=true`, base `/roadmap-developer/`) e publica `.vitepress/dist` no GitHub Pages a cada push na `master`: <https://juninmd.github.io/roadmap-developer/>

Para publicar sua própria cópia, habilite Settings > Pages > Source: GitHub Actions no seu fork.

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
