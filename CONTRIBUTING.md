# Guia de Contribuição

Obrigado por querer contribuir com o **Roadmap Developer 2026**! Este projeto é mantido pela comunidade para ajudar desenvolvedores a se manterem atualizados.

## 🚀 Como Rodar o Projeto Localmente

Este projeto usa [VitePress](https://vitepress.dev/) para gerar o site estático.

### Pré-requisitos

- Node.js (versão 20.19 ou superior)
- npm (o projeto usa `package-lock.json`)

### Passos

1.  **Clone o repositório:**

    ```bash
    git clone https://github.com/juninmd/roadmap-developer.git
    cd roadmap-developer
    ```

2.  **Instale as dependências:**

    ```bash
    npm ci
    ```

3.  **Rode o servidor de desenvolvimento:**

    ```bash
    npm run docs:dev
    ```

    O site estará disponível em `http://localhost:5173`. As mudanças nos arquivos Markdown são refletidas instantaneamente.

4.  **Verifique o Build de Produção:**
    Antes de enviar suas mudanças, verifique se o build passa sem erros:
    ```bash
    npm run docs:build
    ```

## 🔄 Diretrizes de CI/CD e Qualidade de Código

Para garantir a qualidade, segurança e estabilidade do projeto, implementamos um pipeline de CI/CD rigoroso com GitHub Actions. Todas as contribuições devem passar por essas validações antes de serem mescladas.

### 1. Testes e Cobertura (Mínimo 80%)

- **Testes Unitários:** Utilizamos [Vitest](https://vitest.dev/). Todas as novas funções e utilitários devem ter testes correspondentes.
- **Cobertura de Código:** É exigido um mínimo de 80% de cobertura (linhas, funções, branches e statements).
- **Testes E2E:** Utilizamos [Playwright](https://playwright.dev/) para garantir que a navegação e renderização do VitePress funcionem corretamente.
- **Comandos úteis:**
  - Rodar lint de Markdown, typecheck e testes com cobertura: `npm test`
  - Rodar apenas testes e cobertura: `npm run test:coverage`
  - Rodar testes E2E (após `npm run build` e `npx playwright install`): `npm run test:e2e`

### 2. Linting e Formatação

- **Código TypeScript/JavaScript:** Utilizamos ESLint. Verifique com `npm run lint`.
- **Arquivos Markdown:** Utilizamos Markdownlint para manter o padrão. Verifique com `npm run lint:md`.
- **Type Checking:** O projeto usa TypeScript estrito. Valide com `npm run typecheck`.

### 3. Pipeline de CI/CD

Os workflows ficam em `.github/workflows/`:

1. **Validate (`validate.yml`):** acionado em `pull_request` e em `push` para `main`/`master`; usa a validação reutilizável de `juninmd/base-actions`, que executa build (`npm run build`), lint (`npm run lint`) e testes (`npm test`, incluindo markdownlint, typecheck e Vitest com cobertura), além da varredura de segredos e auditoria de dependências.
2. **Deploy Pages (`pages.yml`):** em `push` para `master`, gera o build com `GH_PAGES=true` e publica `.vitepress/dist` no GitHub Pages.
3. **Security Scan (`security.yml`) e SAST (`sast.yml`):** varredura de segredos e análise estática em `push` para `main`/`master`.
4. **Release Drafter (`release-drafter.yml`):** atualiza o rascunho de release a partir de pushes e pull requests.

### 4. Variáveis de Ambiente

Atualmente, o projeto não exige variáveis de ambiente complexas para rodar localmente, pois é um site estático gerado pelo VitePress.

- Caso o projeto expanda para requerer APIs externas, utilize um arquivo `.env.local` (que já está no `.gitignore`) para testes locais e documente as chaves necessárias no README. As chaves de produção devem ser configuradas de forma segura nas _Secrets_ do GitHub Actions.

## 📝 Como Contribuir com Conteúdo

1.  **Estrutura:** Todo o conteúdo está na pasta `roadmaps/`.
2.  **Imagens:** Use a sintaxe padrão do Markdown. Para diagramas, prefira usar [Mermaid](https://mermaid.js.org/) dentro de blocos de código:

    ````markdown
    ```mermaid
    flowchart TD
      A[Start] --> B{Is it?}
      B -- Yes --> C[OK]
      B -- No --> D[Rethink]
    ```
    ````

    ```

3.  **Links:** Verifique se os links que você adicionou funcionam e são relevantes.
4.  **Estilo:** Mantenha um tom encorajador, prático e direto.

## 🤝 Pull Requests

1.  Crie uma branch para sua feature (`git checkout -b feature/novo-conteudo`).
2.  Faça o commit das suas alterações.
3.  Abra um Pull Request descrevendo o que você mudou e por quê.

Obrigado por ajudar a comunidade! 🚀
