export type Lang = "en" | "pt";

export interface Competency {
  name: string;
  text: string;
}

export interface CaseSection {
  heading: string;
  body: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  sections: CaseSection[];
}

export interface Job {
  role: string;
  org: string;
  period: string;
  text: string;
}

export interface SiteCopy {
  htmlLang: string;
  name: string;
  jobTitle: string;
  metaTitle: string;
  metaDescription: string;
  nav: { home: string; cases: string; experience: string; contact: string; switchLabel: string };
  hero: { eyebrow: string; headline: string; lead: string; cta: string };
  competenciesTitle: string;
  competencies: Competency[];
  casesTitle: string;
  casesIntro: string;
  readCase: string;
  backToCases: string;
  cases: CaseStudy[];
  experienceTitle: string;
  jobs: Job[];
  contactTitle: string;
  contactText: string;
  linkedinLabel: string;
  footer: string;
}

export const SITE_URL = "https://taleshenrique.dev";
export const LINKEDIN_URL = "https://www.linkedin.com/in/taleshenriquesilva";

export const copy: Record<Lang, SiteCopy> = {
  en: {
    htmlLang: "en",
    name: "Tales Henrique",
    jobTitle: "Forward Deployed Engineer",
    metaTitle: "Tales Henrique — Forward Deployed Engineer",
    metaDescription:
      "Forward Deployed Engineer building AI and data products in production: TypeScript/Node.js, LLM agents, MCP, PostgreSQL, BigQuery, GCP. 13 years in web engineering.",
    nav: { home: "Home", cases: "Cases", experience: "Experience", contact: "Contact", switchLabel: "Português" },
    hero: {
      eyebrow: "Forward Deployed Engineer",
      headline: "I build AI and data products that teams use every day.",
      lead:
        "From the messy operational problem to production: canonical data platforms, LLM agents with guardrails, and MCP servers. TypeScript/Node.js, React, PostgreSQL, BigQuery, GCP. 13 years in web engineering.",
      cta: "See the cases",
    },
    competenciesTitle: "What I do",
    competencies: [
      {
        name: "Forward Deployed Engineering",
        text:
          "I embed with commercial, customer-success and editorial teams, learn their domain and ship the system they use every day: attribution pipelines, a canonical client data platform, onboarding automation. I own the path from the operational problem to production, including rollback and security releases.",
      },
      {
        name: "TypeScript / Node.js",
        text:
          "My main language. Node/Express APIs with Postgres, a React + Vite front end, and an agent pipeline on Hono, Drizzle and Zod with the Claude Agent SDK. Also the language of the OAuth 2.1 MCP server I built for LLM agents.",
      },
      {
        name: "LLM Agents",
        text:
          "Agents in production with guardrails: a 24/7 team assistant that answers from a canonical data store through MCP with human approvals, a sandboxed site-building pipeline with approval gates, and agents that qualify leads and open customer-success tasks.",
      },
      {
        name: "MCP",
        text:
          "Two MCP servers in production. One lets LLM agents create and verify financial calculators as data, with OAuth 2.1, scoped tokens and a safe expression DSL. The other exposes a canonical client data store to a team assistant under a bot identity.",
      },
      {
        name: "GCP Cloud Run",
        text:
          "I deploy and operate production services on Cloud Run with Cloud SQL, Cloud Scheduler and Workload Identity Federation: schema cutovers with rollback and backup, scheduled data-refresh jobs and security releases (OAuth scopes, CSRF, CSP).",
      },
    ],
    casesTitle: "Cases",
    casesIntro: "Each case follows the same path: problem, domain, system, production, result. Only verified results.",
    readCase: "Read the case",
    backToCases: "All cases",
    cases: [
      {
        slug: "osot-agent-platform",
        title: "OSOT: a canonical client data platform with agents on top",
        summary:
          "One source of truth for a marketing agency's clients, exposed through an API, an export contract and an MCP server to a 24/7 team assistant and a gated site pipeline.",
        tags: ["TypeScript", "Node.js", "PostgreSQL", "MCP", "LLM agents", "Cloudflare Workers"],
        sections: [
          {
            heading: "Problem",
            body: [
              "Client information lived across onboarding calls, spreadsheets and individual tools. Onboarding a new client was a days-long manual process, and nothing downstream (assistants, site builds) had a trusted place to read from.",
            ],
          },
          {
            heading: "Domain",
            body: [
              "Marketing agency operations: client onboarding, customer success and website production, with customer-success and marketing teams as daily users.",
            ],
          },
          {
            heading: "System",
            body: [
              "OSOT (One Source of Truth) is an Express API with a React/Vite interface on Postgres, behind single sign-on. Writes go only through a versioned API that records provenance. A keyed machine-intake endpoint receives onboarding data, and a versioned export contract feeds other systems.",
              "An MCP server exposes the store to a Claude Code assistant that runs 24/7 behind the team's chat, answers from OSOT and the SOPs under a bot identity, and asks for human approval on sensitive actions.",
              "A separate pipeline (FLOW) takes a client from OSOT data to a live Astro site with its own repository, in linear steps with human approval gates. The agent runs sandboxed: environment allowlist, writes limited to the workspace, no git push or network tools.",
              "An LLM onboarding system turns a call transcript into a complete, validated onboarding form.",
            ],
          },
          {
            heading: "Production",
            body: [
              "Single deployable service with Postgres, SSO, versioned migrations and a verification script. Client sites are hosted on Cloudflare Workers.",
            ],
          },
          {
            heading: "Result",
            body: [
              "Client onboarding went from days to minutes.",
              "The team assistant and the site pipeline read from one governed source instead of from copies.",
            ],
          },
        ],
      },
      {
        slug: "mcp-financial-calculators",
        title: "An MCP server that lets LLM agents build financial calculators as data",
        summary:
          "A custom Model Context Protocol server with OAuth 2.1 and a safe expression DSL, plus the rebuild of about ten legacy calculators under Brazilian tax law Lei 15.270/2025.",
        tags: ["MCP", "OAuth 2.1", "Node.js", "TypeScript", "WordPress", "Vitest"],
        sections: [
          {
            heading: "Problem",
            body: [
              "A publisher needed financial calculators (income tax, payroll tax, social security, 13th salary, fixed income, financing) kept correct as the law changes, and wanted LLM agents to help maintain them without being allowed to run arbitrary code.",
            ],
          },
          {
            heading: "Domain",
            body: [
              "Brazilian personal finance and tax rules. Wrong numbers here have direct consequences for readers.",
            ],
          },
          {
            heading: "System",
            body: [
              "An MCP server with OAuth 2.1 lets agents create, update and verify calculators as data, using scoped tokens and a dedicated WordPress role.",
              "Formulas are data trees evaluated by a safe expression DSL: a whitelist of 12 operators, no eval or new Function, and depth limits checked on both client and server.",
              "About ten legacy calculators were rebuilt as ACF Gutenberg blocks implementing Lei 15.270/2025.",
            ],
          },
          {
            heading: "Production",
            body: [
              "Running in the publisher's CMS. A characterization suite of 116 Vitest tests and a PHP-to-JS parity suite guard the math across both runtimes.",
            ],
          },
          {
            heading: "Result",
            body: [
              "An annual-adjustment calculation that overcharged users who should have been exempt was found and fixed.",
              "Agents can maintain calculators through a narrow, auditable interface instead of free-form code.",
            ],
          },
        ],
      },
      {
        slug: "orbit-campaign-attribution",
        title: "Orbit: attributing content to campaigns without inventing data",
        summary:
          "An internal platform built with a commercial team to compare planned vs. actual editorial campaigns across YouTube, Instagram, TikTok, LinkedIn, email and ads. Co-built with another engineer.",
        tags: ["TypeScript", "React", "PostgreSQL", "BigQuery", "GCP Cloud Run"],
        sections: [
          {
            heading: "Problem",
            body: [
              "A commercial team sold editorial campaigns but could not easily compare what was agreed with what was delivered across many channels and ad platforms.",
            ],
          },
          {
            heading: "Domain",
            body: [
              "Editorial campaigns: agreements, content pieces, goals, scorecards and ad investment, with data arriving from several platforms.",
            ],
          },
          {
            heading: "System",
            body: [
              "A hybrid pipeline: automatic discovery proposes which content belongs to which campaign piece, and a human approves. When the taxonomy fails, the system leaves the item pending instead of guessing.",
              "Engagement is materialized at ingest so requests read only from Postgres. Ad investment is attributed by destination (YouTube, Site, or explicitly pending).",
            ],
          },
          {
            heading: "Production",
            body: [
              "Runs on GCP Cloud Run with Cloud SQL. Schema changes ship as migrations with jobs, rollback and backup, and security releases cover scopes, OAuth grants, CSRF and CSP.",
            ],
          },
          {
            heading: "Result",
            body: [
              "Scorecard latency dropped from seconds to tens of milliseconds.",
              "Attribution never invents a link: unresolved items stay visible as pending.",
            ],
          },
        ],
      },
    ],
    experienceTitle: "Experience",
    jobs: [
      {
        role: "Forward Deployed Engineer, AI Applications (Freelance)",
        org: "Blue Crocus Solutions",
        period: "Jan 2026 – Present",
        text: "LLM and data systems for a marketing agency, embedded with customer-success and marketing teams.",
      },
      {
        role: "Senior WordPress Developer",
        org: "Olly Olly",
        period: "Dec 2024 – Jan 2026",
        text: "Data-driven WordPress for a US marketing agency: Meta Ads CAPI, HubSpot, GTM, Gutenberg, Playwright E2E.",
      },
      {
        role: "Full Stack Developer with SEO Focus",
        org: "Boulder SEO Marketing",
        period: "Sep 2023 – Dec 2024",
        text: "Technical SEO, performance and measurement for US clients.",
      },
      {
        role: "Tech Lead",
        org: "Grupo Suno",
        period: "Oct 2022 – May 2023",
        text: "Led a multidisciplinary team on a high-traffic news portal: Core Web Vitals and continuous delivery.",
      },
      {
        role: "Scrum Master and Project Manager",
        org: "OKN Group",
        period: "Jun 2015 – Jun 2019",
        text: "Led multidisciplinary teams with Scrum and Kanban, after starting as a front-end developer in 2013.",
      },
    ],
    contactTitle: "Contact",
    contactText: "The best way to reach me is LinkedIn.",
    linkedinLabel: "LinkedIn",
    footer: "Tales Henrique · São Paulo, Brazil · Remote",
  },
  pt: {
    htmlLang: "pt-BR",
    name: "Tales Henrique",
    jobTitle: "Forward Deployed Engineer",
    metaTitle: "Tales Henrique — Forward Deployed Engineer",
    metaDescription:
      "Forward Deployed Engineer que constrói produtos de IA e dados em produção: TypeScript/Node.js, agentes LLM, MCP, PostgreSQL, BigQuery, GCP. 13 anos em engenharia web.",
    nav: { home: "Início", cases: "Cases", experience: "Experiência", contact: "Contato", switchLabel: "English" },
    hero: {
      eyebrow: "Forward Deployed Engineer",
      headline: "Construo produtos de IA e dados que times usam todo dia.",
      lead:
        "Do problema operacional bagunçado até produção: plataformas canônicas de dados, agentes LLM com guardrails e servidores MCP. TypeScript/Node.js, React, PostgreSQL, BigQuery, GCP. 13 anos em engenharia web.",
      cta: "Ver os cases",
    },
    competenciesTitle: "O que eu faço",
    competencies: [
      {
        name: "Forward Deployed Engineering",
        text:
          "Trabalho embutido em times comerciais, de customer success e editoriais, aprendo o domínio e entrego o sistema que eles usam todo dia: pipelines de atribuição, plataforma canônica de dados de clientes, automação de onboarding. Assumo o caminho do problema operacional até produção, incluindo rollback e releases de segurança.",
      },
      {
        name: "TypeScript / Node.js",
        text:
          "Minha linguagem principal. APIs Node/Express com Postgres, front-end React + Vite e um pipeline de agentes em Hono, Drizzle e Zod com Claude Agent SDK. Também é a linguagem do servidor MCP com OAuth 2.1 que construí para agentes LLM.",
      },
      {
        name: "LLM Agents",
        text:
          "Agentes em produção com guardrails: assistente 24/7 do time que responde a partir de uma base canônica via MCP com aprovações humanas, pipeline de sites em sandbox com gates de aprovação e agentes que qualificam leads e abrem tarefas de customer success.",
      },
      {
        name: "MCP",
        text:
          "Dois servidores MCP em produção. Um permite que agentes LLM criem e verifiquem calculadoras financeiras como dado, com OAuth 2.1, tokens com escopo e uma DSL de expressões segura. O outro expõe uma base canônica de clientes a um assistente do time com identidade de bot.",
      },
      {
        name: "GCP Cloud Run",
        text:
          "Faço deploy e opero serviços em produção no Cloud Run com Cloud SQL, Cloud Scheduler e Workload Identity Federation: cutovers de schema com rollback e backup, jobs agendados de refresh de dados e releases de segurança (escopos OAuth, CSRF, CSP).",
      },
    ],
    casesTitle: "Cases",
    casesIntro: "Cada case segue o mesmo caminho: problema, domínio, sistema, produção, resultado. Só resultados verificados.",
    readCase: "Ler o case",
    backToCases: "Todos os cases",
    cases: [
      {
        slug: "osot-agent-platform",
        title: "OSOT: plataforma canônica de dados de clientes com agentes por cima",
        summary:
          "Uma fonte única da verdade para os clientes de uma agência de marketing, exposta por API, contrato de export e servidor MCP a um assistente 24/7 do time e a um pipeline de sites com gates.",
        tags: ["TypeScript", "Node.js", "PostgreSQL", "MCP", "Agentes LLM", "Cloudflare Workers"],
        sections: [
          {
            heading: "Problema",
            body: [
              "A informação dos clientes ficava espalhada entre calls de onboarding, planilhas e ferramentas individuais. Fazer o onboarding de um cliente novo era um processo manual de dias, e nada a jusante (assistentes, construção de sites) tinha um lugar confiável para ler.",
            ],
          },
          {
            heading: "Domínio",
            body: [
              "Operação de agência de marketing: onboarding de clientes, customer success e produção de sites, com os times de customer success e marketing como usuários diários.",
            ],
          },
          {
            heading: "Sistema",
            body: [
              "O OSOT (One Source of Truth) é uma API Express com interface React/Vite sobre Postgres, atrás de single sign-on. A escrita passa só por uma API versionada que registra proveniência. Um endpoint de intake por máquina, com chave, recebe os dados do onboarding, e um contrato de export versionado alimenta outros sistemas.",
              "Um servidor MCP expõe a base a um assistente Claude Code que roda 24/7 atrás do chat do time, responde a partir do OSOT e dos SOPs com identidade de bot e pede aprovação humana em ações sensíveis.",
              "Um pipeline separado (FLOW) leva o cliente dos dados do OSOT até um site Astro no ar, com repositório próprio, em etapas lineares com gates de aprovação humana. O agente roda em sandbox: allowlist de ambiente, escrita só no workspace, sem git push nem ferramentas de rede.",
              "Um sistema de onboarding com LLM transforma a transcrição da call em um formulário de onboarding completo e validado.",
            ],
          },
          {
            heading: "Produção",
            body: [
              "Serviço único com Postgres, SSO, migrations versionadas e script de verificação. Os sites dos clientes são hospedados em Cloudflare Workers.",
            ],
          },
          {
            heading: "Resultado",
            body: [
              "O onboarding de clientes passou de dias para minutos.",
              "O assistente do time e o pipeline de sites leem de uma fonte governada em vez de cópias.",
            ],
          },
        ],
      },
      {
        slug: "mcp-financial-calculators",
        title: "Um servidor MCP para agentes LLM construírem calculadoras financeiras como dado",
        summary:
          "Um servidor Model Context Protocol customizado, com OAuth 2.1 e uma DSL de expressões segura, mais a reconstrução de cerca de dez calculadoras legadas conforme a Lei 15.270/2025.",
        tags: ["MCP", "OAuth 2.1", "Node.js", "TypeScript", "WordPress", "Vitest"],
        sections: [
          {
            heading: "Problema",
            body: [
              "Um publisher precisava de calculadoras financeiras (IRPF, IRRF, INSS, 13º, renda fixa, financiamento) corretas conforme a lei muda, e queria que agentes LLM ajudassem a mantê-las sem poder executar código arbitrário.",
            ],
          },
          {
            heading: "Domínio",
            body: [
              "Finanças pessoais e regras tributárias brasileiras. Número errado aqui tem consequência direta para o leitor.",
            ],
          },
          {
            heading: "Sistema",
            body: [
              "Um servidor MCP com OAuth 2.1 permite que agentes criem, atualizem e verifiquem calculadoras como dado, com tokens com escopo e uma role dedicada no WordPress.",
              "As fórmulas são árvores de dados avaliadas por uma DSL de expressões segura: whitelist de 12 operadores, sem eval nem new Function e limites de profundidade checados no cliente e no servidor.",
              "Cerca de dez calculadoras legadas foram reconstruídas como blocos ACF Gutenberg, implementando a Lei 15.270/2025.",
            ],
          },
          {
            heading: "Produção",
            body: [
              "Rodando no CMS do publisher. Uma suíte de caracterização com 116 testes Vitest e uma suíte de paridade PHP-JS protegem a matemática nos dois runtimes.",
            ],
          },
          {
            heading: "Resultado",
            body: [
              "Um cálculo de ajuste anual que cobrava a mais de usuários que deveriam ser isentos foi encontrado e corrigido.",
              "Agentes mantêm as calculadoras por uma interface estreita e auditável em vez de código livre.",
            ],
          },
        ],
      },
      {
        slug: "orbit-campaign-attribution",
        title: "Orbit: atribuir conteúdo a campanhas sem inventar dado",
        summary:
          "Plataforma interna construída com um time comercial para comparar campanhas editoriais previsto vs. realizado entre YouTube, Instagram, TikTok, LinkedIn, e-mail e ads. Co-construída com outro engenheiro.",
        tags: ["TypeScript", "React", "PostgreSQL", "BigQuery", "GCP Cloud Run"],
        sections: [
          {
            heading: "Problema",
            body: [
              "Um time comercial vendia campanhas editoriais, mas não conseguia comparar com facilidade o que foi combinado com o que foi entregue em vários canais e plataformas de ads.",
            ],
          },
          {
            heading: "Domínio",
            body: [
              "Campanhas editoriais: acordos, peças de conteúdo, metas, scorecards e investimento em ads, com dados chegando de várias plataformas.",
            ],
          },
          {
            heading: "Sistema",
            body: [
              "Um pipeline híbrido: a descoberta automática propõe qual conteúdo pertence a qual peça de campanha e uma pessoa aprova. Quando a taxonomia falha, o sistema deixa o item pendente em vez de chutar.",
              "O engajamento é materializado no ingest para que as requests leiam só do Postgres. O investimento em ads é atribuído por destino (YouTube, Site ou pendência explícita).",
            ],
          },
          {
            heading: "Produção",
            body: [
              "Roda no GCP Cloud Run com Cloud SQL. Mudanças de schema saem como migrations com jobs, rollback e backup, e os releases de segurança cobrem escopos, OAuth grants, CSRF e CSP.",
            ],
          },
          {
            heading: "Resultado",
            body: [
              "A latência do scorecard caiu de segundos para dezenas de milissegundos.",
              "A atribuição nunca inventa um vínculo: o que não resolve fica visível como pendente.",
            ],
          },
        ],
      },
    ],
    experienceTitle: "Experiência",
    jobs: [
      {
        role: "Forward Deployed Engineer, AI Applications (Freelance)",
        org: "Blue Crocus Solutions",
        period: "jan 2026 – presente",
        text: "Sistemas de LLM e dados para uma agência de marketing, junto dos times de customer success e marketing.",
      },
      {
        role: "Sênior WordPress developer",
        org: "Olly Olly",
        period: "dez 2024 – jan 2026",
        text: "WordPress orientado a dados para uma agência americana de marketing: Meta Ads CAPI, HubSpot, GTM, Gutenberg, E2E com Playwright.",
      },
      {
        role: "Full Stack Developer com Foco em SEO",
        org: "Boulder SEO Marketing",
        period: "set 2023 – dez 2024",
        text: "SEO técnico, performance e mensuração para clientes americanos.",
      },
      {
        role: "Tech Lead",
        org: "Grupo Suno",
        period: "out 2022 – mai 2023",
        text: "Liderei um time multidisciplinar em um portal de notícias de alto tráfego: Core Web Vitals e entrega contínua.",
      },
      {
        role: "Scrum Master e Gerente de Projetos",
        org: "OKN Group",
        period: "jun 2015 – jun 2019",
        text: "Liderei times multidisciplinares com Scrum e Kanban, depois de começar como desenvolvedor front-end em 2013.",
      },
    ],
    contactTitle: "Contato",
    contactText: "A melhor forma de falar comigo é pelo LinkedIn.",
    linkedinLabel: "LinkedIn",
    footer: "Tales Henrique · São Paulo, Brasil · Remoto",
  },
};

export function prefix(lang: Lang): string {
  return lang === "pt" ? "/pt" : "";
}
