import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";
import { shareTags, SITE_URL } from "../utils/share-meta";

// GitHub Pages serves the site under /<repo>/; local dev and e2e keep the root.
const base = process.env.GH_PAGES ? "/roadmap-developer/" : "/";

export default withMermaid(
  defineConfig({
    lang: "pt-BR",
    title: "Roadmap Developer 2026",
    description:
      "Trilhas de estudo gratuitas em português para desenvolvedores, do Júnior ao Especialista, com fundamentos, carreira e uso responsável de IA.",
    base,
    cleanUrls: true,
    lastUpdated: true,
    srcExclude: [
      "README.md",
      "AGENTS.md",
      "CHANGELOG.md",
      "CONTRIBUTING.md",
      "SECURITY.md",
    ],
    head: [
      ["link", { rel: "icon", href: `${base}logo.svg` }],
      ["meta", { property: "og:type", content: "website" }],
      ["meta", { property: "og:locale", content: "pt_BR" }],
      ["meta", { property: "og:site_name", content: "Roadmap Developer 2026" }],
    ],
    sitemap: { hostname: SITE_URL },
    transformHead: ({ pageData, description }) =>
      shareTags({ ...pageData, description: pageData.description || description }),
    vite: {
      ssr: {
        noExternal: ["mermaid", "vitepress-plugin-mermaid"],
      },
      optimizeDeps: {
        include: ["mermaid"],
      },
      build: {
        chunkSizeWarningLimit: 1500,
      },
    },
    themeConfig: {
      outline: { label: "Nesta página", level: [2, 3] },
      docFooter: { prev: "Anterior", next: "Próximo" },
      returnToTopLabel: "Voltar ao topo",
      sidebarMenuLabel: "Menu",
      darkModeSwitchLabel: "Tema",
      lightModeSwitchTitle: "Mudar para o tema claro",
      darkModeSwitchTitle: "Mudar para o tema escuro",
      skipToContentLabel: "Pular para o conteúdo",
      langMenuLabel: "Mudar idioma",
      lastUpdated: {
        text: "Atualizado em",
        formatOptions: { dateStyle: "short", timeStyle: "short", forceLocale: true },
      },
      notFound: {
        title: "PÁGINA NÃO ENCONTRADA",
        quote: "Este caminho não está no roadmap. Volte ao início e escolha outra trilha.",
        linkLabel: "Ir para a página inicial",
        linkText: "Voltar ao início",
      },
      nav: [
        { text: "Home", link: "/" },
        { text: "Visão Geral (ROADMAP)", link: "/roadmap" },
        {
          text: "Trilhas",
          items: [
            { text: "Comum", link: "/roadmaps/general/common" },
            { text: "Guia de Estudos", link: "/roadmaps/general/study-guide" },
            {
              text: "Padrões de Especialista",
              link: "/roadmaps/general/2026-specialist-patterns",
            },
            { text: "Frontend", link: "/roadmaps/frontend/frontend" },
            { text: "Backend", link: "/roadmaps/backend/backend" },
            { text: "Full Stack", link: "/roadmaps/fullstack/fullstack" },
            { text: "Mobile", link: "/roadmaps/mobile/mobile" },
            { text: "DevOps", link: "/roadmaps/devops/devops" },
            {
              text: "Engenharia de Dados",
              link: "/roadmaps/data/data-engineering",
            },
            { text: "Cybersecurity", link: "/roadmaps/security/cybersecurity" },
            { text: "AI", link: "/roadmaps/ai/artificial-intelligence" },
            { text: "QA & Testing", link: "/roadmaps/qa/qa-testing" },
          ],
        },
        { text: "📡 Tech Radar", link: "/radar" },
        { text: "Conselhos", link: "/advices" },
      ],

      sidebar: [
        {
          text: "Introdução",
          items: [
            { text: "Início", link: "/" },
            { text: "Visão Geral (ROADMAP)", link: "/roadmap" },
            { text: "📡 Tech Radar 2026", link: "/radar" },
            { text: "Conselhos de Carreira", link: "/advices" },
          ],
        },
        {
          text: "Trilhas de Estudo",
          items: [
            { text: "Trilha Comum (Base)", link: "/roadmaps/general/common" },
            {
              text: "Guia de Estudos 2026",
              link: "/roadmaps/general/study-guide",
            },
            {
              text: "Padrões de Especialista (2026)",
              link: "/roadmaps/general/2026-specialist-patterns",
            },
            { text: "Frontend", link: "/roadmaps/frontend/frontend" },
            { text: "Backend", link: "/roadmaps/backend/backend" },
            { text: "Full Stack", link: "/roadmaps/fullstack/fullstack" },
            { text: "Mobile", link: "/roadmaps/mobile/mobile" },
            { text: "DevOps", link: "/roadmaps/devops/devops" },
            {
              text: "Engenharia de Dados",
              link: "/roadmaps/data/data-engineering",
            },
            { text: "Cybersecurity", link: "/roadmaps/security/cybersecurity" },
            {
              text: "Inteligência Artificial",
              link: "/roadmaps/ai/artificial-intelligence",
            },
            { text: "QA & Testing", link: "/roadmaps/qa/qa-testing" },
          ],
        },
      ],

      socialLinks: [
        { icon: "github", link: "https://github.com/juninmd/roadmap-developer" },
      ],

      editLink: {
        pattern:
          "https://github.com/juninmd/roadmap-developer/edit/master/:path",
        text: "Sugerir uma mudança nesta página",
      },

      footer: {
        message:
          'Lançado sob a licença MIT. Inspirado em <a href="https://github.com/kamranahmedse/developer-roadmap">roadmap.sh</a>.',
        copyright: "Copyright © 2026 Roadmap Developer",
      },

      search: {
        provider: "local",
        options: {
          translations: {
            button: { buttonText: "Buscar", buttonAriaLabel: "Buscar" },
            modal: {
              displayDetails: "Mostrar lista detalhada",
              resetButtonTitle: "Limpar busca",
              backButtonTitle: "Fechar busca",
              noResultsText: "Nenhum resultado para",
              footer: {
                selectText: "selecionar",
                selectKeyAriaLabel: "Enter",
                navigateText: "navegar",
                navigateUpKeyAriaLabel: "seta para cima",
                navigateDownKeyAriaLabel: "seta para baixo",
                closeText: "fechar",
                closeKeyAriaLabel: "Esc",
              },
            },
          },
        },
      },
    },
  }),
);
