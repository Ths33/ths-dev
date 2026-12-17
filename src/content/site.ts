export type Lang = "en" | "pt";

export interface Competency { name: string; text: string; }
export interface CaseSection { heading: string; body: string[]; }
export interface CaseStudy {
  slug: string; kicker: string; title: string; summary: string;
  metric: string; metricLabel: string; tags: string[]; sections: CaseSection[];
}
export interface Job { role: string; org: string; period: string; text: string; bullets: string[]; }
export interface Metric { value: string; label: string; }
export interface StackGroup { name: string; items: string[]; }
export interface MoreWork { title: string; text: string; tags: string[]; }

export interface SiteCopy {
  htmlLang: string; name: string; jobTitle: string;
  metaTitle: string; metaDescription: string;
  nav: { cases: string; stack: string; experience: string; contact: string; switchLabel: string };
  hero: { eyebrow: string; headline: string; lead: string; cta: string; ctaSecondary: string; diagramCaption: string };
  metrics: Metric[];
  competenciesTitle: string; competencies: Competency[];
  casesTitle: string; casesIntro: string; readCase: string; backToCases: string; cases: CaseStudy[];
  stackTitle: string; stackIntro: string; stack: StackGroup[];
  experienceTitle: string; jobs: Job[];
  moreTitle: string; moreWork: MoreWork[];
  contactTitle: string; contactText: string; linkedinLabel: string; githubLabel: string;
  footer: string;
}

export const SITE_URL = "https://taleshenrique.dev";
export const LINKEDIN_URL = "https://www.linkedin.com/in/taleshenriquesilva";
export const GITHUB_URL = "https://github.com/Ths33";
// Real content-update date for sitemap lastmod; bump when copy changes.
export const CONTENT_UPDATED = "2026-12-17";

const enCases: CaseStudy[] = [
  {
    slug: "osot-agent-platform",
    kicker: "Agency operations · Canonical data platform",
    title: "OSOT: AI agents that can't invent client data",
    summary: "A canonical client-data platform for a marketing agency where every fact carries provenance, AI output lands as a mention to confirm, and only a person can close. One operations registry serves the UI, jobs and AI assistants over REST and MCP.",
    metric: "0 invented facts", metricLabel: "agents propose, people confirm and close; conflicts block",
    tags: ["Canonical data platform", "Provenance", "Human-in-the-loop", "MCP", "OAuth 2.1", "TypeScript", "Fastify", "React", "PostgreSQL"],
    sections: [
      { heading: "Problem", body: ["Client information lived across onboarding calls, spreadsheets and individual tools. Onboarding a new client was a days-long manual process, downstream assistants and site builds had no trusted place to read from, and letting AI write client data directly would have meant accepting invented facts into the record."] },
      { heading: "Domain", body: ["Marketing agency operations: sales, client onboarding, customer success, tracking and website production, with customer-facing teams as daily users. The core judgment: facts (what is true about a client, and who said so) are a different thing from process (where our work for that client stands), and the system keeps them apart."] },
      { heading: "System", body: [
        "OSOT (One Source of Truth) is an append-only log of client facts with provenance. Facts live in the log; each front (onboarding, tracking, crawler, dashboard) keeps only its own process tables and never copies a fact into a second store.",
        "Every UI action, server job and AI call is the same kind of thing: a registry operation with a typed contract, a handler and a scope check, exposed over REST and MCP. Humans, jobs and agents share one audited API surface instead of three ways to write data.",
        "The lifecycle runs sale → onboarding call → the person's own AI assistant structures the transcript through MCP (no LLM on the server) → facts land as mentions to confirm → a person confirms or disputes, conflicts block closing, and the assistant can never close → the client goes active and workstreams unlock.",
        "Identity is always a person, or a trusted service account acting for that person — never a free-floating AI identity. Writes are attributed, and company knowledge (SOPs) is versioned separately from client facts.",
      ]},
      { heading: "Production", body: [
        "Fastify API and React front ends on Postgres, behind SSO with OAuth 2.1 scopes for MCP access. Multiple fronts run live on the same fact base, with CRM conversation sync, team alerts and weekly tracking.",
        "Site provisioning is one operation: from confirmed facts, a worker creates the private GitHub repo from a template, wires the Cloudflare Worker and Builds, grants team access and starts the first deploy — idempotent and resume-safe, so a retry continues instead of duplicating. Confirmed facts are exported into the repo; access and billing data never are.",
      ]},
      { heading: "Result", body: [
        "Client onboarding went from days to minutes, with a person validating what the assistant structured.",
        "Agents work on client data without being able to invent it: unconfirmed stays visibly unconfirmed, and closing is a human act.",
        "A sale can become a live site pipeline by command, reading from the same governed source as everything else.",
      ]},
    ],
  },
  {
    slug: "e2e-health-platform",
    kicker: "Publishing · Quality platform",
    title: "An autonomous E2E health platform for a high-traffic publisher",
    summary: "Designed and operated end to end: a Playwright suite with visual evidence, a multi-environment dashboard, and a link monitor that checks both that pages are up and that security-blocked URLs stay blocked. 41 catalogued checks + 11 calculators, running on scheduled Cloud Run jobs.",
    metric: "41 + 11", metricLabel: "catalogued checks + calculators guarded, with visual evidence per run",
    tags: ["Playwright", "E2E", "Next.js", "TypeScript", "Cloud Run", "Firestore", "GCS", "Observability", "GCP"],
    sections: [
      { heading: "Problem", body: ["Silent regressions in templates, SEO, ads and calculators; no clear answer to whether the site was down or the WAF was blocking the bot; and a WordPress attack surface nobody was watching continuously."] },
      { heading: "Domain", body: ["A high-traffic financial-media publisher: reader templates, ads, AMP, cookies, newsletter and financial calculators, where a broken page is immediately visible to readers and advertisers."] },
      { heading: "System", body: [
        "A Playwright suite of 41 catalogued checks plus 11 calculators/simulators, each run producing evidence: screenshot, SEO snapshot and console capture. Calculators are verified through a block test contract with an AI judge.",
        "A Next.js dashboard across production, staging and homologation: runs, coverage, library, admin, monitor and shareable run links, behind Google auth with viewer, tester and super-admin roles.",
        "A dedicated HTTP link monitor with a dual probe (reader/cache view vs. origin) and ok/unstable/error states, plus security expectations: URLs that must not return 200, probed without any bypass.",
      ]},
      { heading: "Production", body: ["GCP Cloud Run: one service for the dashboard and two scheduled jobs (daily suite, hourly monitor), Firestore and GCS for artifacts with signed URLs, Secret Manager, Docker multi-stage builds and Slack alerts only when state changes."] },
      { heading: "Result", body: ["Quality runs autonomously on a schedule with evidence a team can open, instead of depending on someone remembering to test.", "Security perimeter regressions surface as monitor errors, not as surprises."] },
    ],
  },
  {
    slug: "orbit-campaign-attribution",
    kicker: "Media · Data platform",
    title: "Orbit: attributing content to campaigns without inventing data",
    summary: "An internal platform built with a commercial team to compare planned vs. actual editorial campaigns across YouTube, Instagram, TikTok, LinkedIn, email and ads. Co-built with another engineer.",
    metric: "Tens of ms", metricLabel: "scorecard latency in production, down from seconds",
    tags: ["Python", "FastAPI", "TypeScript", "React", "PostgreSQL", "BigQuery", "GCP Cloud Run"],
    sections: [
      { heading: "Problem", body: ["A commercial team sold editorial campaigns but could not easily compare what was agreed with what was delivered across many channels and ad platforms."] },
      { heading: "Domain", body: ["Editorial campaigns: agreements, content pieces, goals, scorecards and ad investment, with data arriving from several platforms."] },
      { heading: "System", body: [
        "A hybrid pipeline: automatic discovery proposes which content belongs to which campaign piece, and a human approves. When the taxonomy fails, the system leaves the item pending instead of guessing.",
        "Engagement is materialized at ingest so requests read only from Postgres. Ad investment is attributed by destination (YouTube, Site, or explicitly pending).",
      ]},
      { heading: "Production", body: ["Runs on GCP Cloud Run with Cloud SQL. Schema changes ship as migrations with jobs, rollback and backup, and security releases cover scopes, OAuth grants, CSRF and CSP."] },
      { heading: "Result", body: ["Scorecard latency dropped from seconds to tens of milliseconds.", "Attribution never invents a link: unresolved items stay visible as pending."] },
    ],
  },
  {
    slug: "mcp-financial-calculators",
    kicker: "Financial media · MCP + agents",
    title: "An MCP server that lets LLM agents build financial calculators as data",
    summary: "A custom Model Context Protocol server with OAuth 2.1 and a safe expression DSL, plus the rebuild of about ten legacy calculators under Brazilian tax law Lei 15.270/2025.",
    metric: "116 tests", metricLabel: "characterization suite guarding the math, plus PHP↔JS parity",
    tags: ["MCP", "OAuth 2.1", "Python", "TypeScript", "WordPress", "Vitest"],
    sections: [
      { heading: "Problem", body: ["A publisher needed financial calculators (income tax, payroll tax, social security, 13th salary, fixed income, financing) kept correct as the law changes, and wanted LLM agents to help maintain them without being allowed to run arbitrary code."] },
      { heading: "Domain", body: ["Brazilian personal finance and tax rules. Wrong numbers here have direct consequences for readers."] },
      { heading: "System", body: [
        "An MCP server with OAuth 2.1 lets agents create, update and verify calculators as data, using scoped tokens and a dedicated WordPress role with per-key value ranges on fiscal parameters.",
        "Formulas are data trees evaluated by a safe expression DSL: a whitelist of 12 operators, no eval or new Function, and depth limits checked on both client and server.",
        "About ten legacy calculators were rebuilt as ACF Gutenberg blocks with pure client-side engines, implementing Lei 15.270/2025.",
      ]},
      { heading: "Production", body: ["Running in the publisher's CMS. A characterization suite of 116 Vitest tests and a PHP-to-JS parity suite guard the math across both runtimes."] },
      { heading: "Result", body: [
        "An annual-adjustment calculation that overcharged users who should have been exempt was found and fixed.",
        "Agents can maintain calculators through a narrow, auditable interface instead of free-form code.",
      ]},
    ],
  },
  {
    slug: "llm-client-operations",
    kicker: "Agency operations · Customer operations",
    title: "LLM agents for client onboarding, lead qualification and customer success",
    summary: "Agents embedded in agency operations: call transcripts become validated onboarding, leads are captured and qualified, and client-health signals turn into assigned customer-success tasks.",
    metric: "Call → form", metricLabel: "validated onboarding from the transcript, no manual back-and-forth",
    tags: ["LLM agents", "Anthropic", "Google Places", "Monday.com", "HubSpot", "Automation"],
    sections: [
      { heading: "Problem", body: ["Onboarding, lead qualification and client-health follow-up were manual, slow and dependent on who happened to notice. The operational knowledge was in calls and in people's heads, not in systems."] },
      { heading: "Domain", body: ["Agency customer operations in Canada and the US: new-client onboarding, prospecting and customer success, working directly with the teams who run them."] },
      { heading: "System", body: [
        "An LLM onboarding system transcribes the client call and produces a complete, validated onboarding form, replacing a days-long manual back-and-forth.",
        "A lead capture and qualification pipeline (OpenClaw) combines Google Maps/Places and Google Business Profile data with end-to-end SEO analysis using Anthropic models.",
        "Client-health monitoring agents watch account signals and create and assign Monday.com tasks for customer success, so follow-up is a system, not a memory.",
      ]},
      { heading: "Production", body: ["Running in the agency's daily operation, integrated with its CRM and task systems, with humans approving what reaches clients."] },
      { heading: "Result", body: ["Onboarding dropped from days to minutes.", "Lead qualification and client follow-up run as repeatable pipelines instead of ad-hoc manual work."] },
    ],
  },
  {
    slug: "martech-measurement-stack",
    kicker: "Marketing services · Measurement",
    title: "A MarTech measurement stack: server-side tracking and attribution that holds up",
    summary: "End-to-end measurement for US agencies: server-side GTM, Meta Ads CAPI, HubSpot CRM and cross-domain attribution, tied to marketing decisions instead of vanity dashboards.",
    metric: "End to end", metricLabel: "from ad click to CRM, across domains and platforms",
    tags: ["GTM server-side", "Meta Ads CAPI", "HubSpot", "GA4", "Attribution", "WordPress"],
    sections: [
      { heading: "Problem", body: ["Browser-only tracking loses events, breaks across domains and cannot be trusted for budget decisions. Agencies needed attribution they could defend to clients."] },
      { heading: "Domain", body: ["Performance marketing for US and Canadian agencies: paid media, lead generation and SEO, with marketing and customer-success teams consuming the numbers."] },
      { heading: "System", body: [
        "Server-side Google Tag Manager and Meta Ads Conversions API move event collection off the browser, with custom REST APIs for accurate, cross-domain attribution.",
        "HubSpot CRM integration closes the loop from click to lead, and PPC attribution (Google/Meta) is modeled the same way across accounts.",
        "An AI ROI calculator for lead generation combines geocoding with structured GPT output, turning measurement into a client-facing product.",
      ]},
      { heading: "Production", body: ["Deployed across client sites with high-performance WordPress, Gutenberg blocks and Playwright E2E validation."] },
      { heading: "Result", body: ["Attribution and tracking that survive ad blockers, domain hops and platform changes.", "Marketing decisions tied to measured pipeline, not platform-reported numbers alone."] },
    ],
  },
  {
    slug: "high-traffic-publishing",
    kicker: "Publishing · High traffic",
    title: "High-traffic publishing platforms: performance, delivery and editorial alignment",
    summary: "Tech Lead for a high-traffic news portal and FDE for a financial publisher: Core Web Vitals, continuous delivery, and engineering aligned with SEO and editorial teams.",
    metric: "High traffic", metricLabel: "news portal operated with continuous delivery",
    tags: ["Tech Lead", "Core Web Vitals", "WordPress", "SEO", "Continuous delivery"],
    sections: [
      { heading: "Problem", body: ["Publishing lives on speed and search visibility, but engineering, SEO and editorial often optimize against each other. Performance work has to ship without breaking the newsroom's day."] },
      { heading: "Domain", body: ["Brazilian financial publishing: high-traffic portals, editorial campaigns and reader-facing financial tools."] },
      { heading: "System", body: [
        "As a tech lead in high-traffic publishing, I led portal engineering across Core Web Vitals, performance and continuous delivery, aligning engineering, SEO and editorial priorities in one backlog.",
        "The same discipline carries into data products for editorial teams: campaign attribution for the commercial operation and agent tooling for reader-facing financial tools.",
      ]},
      { heading: "Production", body: ["Continuous delivery on a portal where downtime and slow pages are immediately visible to readers and advertisers. The financial-media WordPress platform runs on Bedrock/Composer with Gutenberg/ACF blocks."] },
      { heading: "Result", body: ["A publishing platform operated as a product: performance, delivery cadence and editorial needs in the same backlog.", "The bridge from front-end performance work to today's data and AI products."] },
    ],
  },
];

const ptCases: CaseStudy[] = [
  {
    slug: "osot-agent-platform",
    kicker: "Operação de agência · Plataforma canônica de dados",
    title: "OSOT: agentes de IA que não podem inventar dado de cliente",
    summary: "Plataforma canônica de dados de clientes para uma agência de marketing, onde todo fato carrega proveniência, a saída da IA entra como menção a confirmar e só uma pessoa pode fechar. Um único registro de operações serve a UI, os jobs e os assistentes de IA via REST e MCP.",
    metric: "0 fatos inventados", metricLabel: "agentes propõem, pessoas confirmam e fecham; conflito bloqueia",
    tags: ["Plataforma canônica de dados", "Proveniência", "Human-in-the-loop", "MCP", "OAuth 2.1", "TypeScript", "Fastify", "React", "PostgreSQL"],
    sections: [
      { heading: "Problema", body: ["A informação dos clientes ficava espalhada entre calls de onboarding, planilhas e ferramentas individuais. O onboarding de um cliente novo era um processo manual de dias, assistentes e construção de sites não tinham um lugar confiável para ler, e deixar a IA escrever dado de cliente direto significaria aceitar fato inventado no registro."] },
      { heading: "Domínio", body: ["Operação de agência de marketing: vendas, onboarding de clientes, customer success, tracking e produção de sites, com times customer-facing como usuários diários. O julgamento central: fato (o que é verdade sobre um cliente, e quem disse) é uma coisa; processo (onde está o nosso trabalho para esse cliente) é outra — e o sistema mantém os dois separados."] },
      { heading: "Sistema", body: [
        "O OSOT (One Source of Truth) é um log append-only de fatos de clientes com proveniência. Os fatos vivem no log; cada frente (onboarding, tracking, crawler, dashboard) guarda só as suas tabelas de processo e nunca copia um fato para uma segunda base.",
        "Toda ação de UI, job do servidor e chamada de IA é a mesma coisa: uma operação de registro com contrato tipado, handler e checagem de escopo, exposta via REST e MCP. Humanos, jobs e agentes compartilham uma única superfície de API auditada, em vez de três jeitos de escrever dado.",
        "O ciclo roda venda → call de onboarding → o assistente de IA da própria pessoa estrutura a transcrição via MCP (sem LLM no servidor) → os fatos entram como menções a confirmar → a pessoa confirma ou contesta, conflito bloqueia o fechamento e o assistente nunca fecha → o cliente fica ativo e as frentes destravam.",
        "A identidade é sempre de uma pessoa, ou de uma conta de serviço confiável agindo por ela — nunca uma identidade de IA solta. Toda escrita é atribuída, e o conhecimento da empresa (SOPs) é versionado separado dos fatos de clientes.",
      ]},
      { heading: "Produção", body: [
        "API Fastify e front-ends React sobre Postgres, atrás de SSO com escopos OAuth 2.1 para acesso MCP. Várias frentes rodam ao vivo sobre a mesma base de fatos, com sync de conversas do CRM, alertas para o time e tracking semanal.",
        "Provisionar um site é uma operação: a partir dos fatos confirmados, um worker cria o repositório privado no GitHub a partir de um template, conecta o Worker e os Builds da Cloudflare, concede acesso ao time e dispara o primeiro deploy — idempotente e retomável, então retry continua em vez de duplicar. Fatos confirmados são exportados para o repo; dados de acesso e cobrança, nunca.",
      ]},
      { heading: "Resultado", body: [
        "O onboarding de clientes passou de dias para minutos, com uma pessoa validando o que o assistente estruturou.",
        "Agentes trabalham sobre dado de cliente sem poder inventá-lo: o não confirmado fica visivelmente não confirmado, e fechar é um ato humano.",
        "Uma venda vira pipeline de site no ar por comando, lendo da mesma fonte governada que todo o resto.",
      ]},
    ],
  },
  {
    slug: "e2e-health-platform",
    kicker: "Publishing · Plataforma de qualidade",
    title: "Uma plataforma autônoma de saúde E2E para um publisher de alto tráfego",
    summary: "Desenhada e operada de ponta a ponta: suíte Playwright com evidência visual, dashboard multi-ambiente e um monitor de links que checa tanto se as páginas estão no ar quanto se as URLs bloqueadas por segurança continuam bloqueadas. 41 checks catalogados + 11 calculadoras, rodando em jobs agendados no Cloud Run.",
    metric: "41 + 11", metricLabel: "checks catalogados + calculadoras protegidos, com evidência visual por execução",
    tags: ["Playwright", "E2E", "Next.js", "TypeScript", "Cloud Run", "Firestore", "GCS", "Observabilidade", "GCP"],
    sections: [
      { heading: "Problema", body: ["Regressões silenciosas em templates, SEO, ads e calculadoras; nenhuma resposta clara para saber se o site caiu ou se o WAF barrou o bot; e uma superfície de ataque WordPress que ninguém observava de forma contínua."] },
      { heading: "Domínio", body: ["Um publisher de mídia financeira de alto tráfego: templates de leitura, ads, AMP, cookies, newsletter e calculadoras financeiras, onde uma página quebrada é visível na hora para leitores e anunciantes."] },
      { heading: "Sistema", body: [
        "Uma suíte Playwright com 41 checks catalogados mais 11 calculadoras/simuladores, cada execução gerando evidência: screenshot, snapshot de SEO e captura de console. As calculadoras são verificadas por um contrato de teste de bloco com juiz de IA.",
        "Um dashboard Next.js em produção, staging e homologação: execuções, cobertura, biblioteca, admin, monitor e links compartilháveis de execução, atrás de auth Google com papéis viewer, tester e super-admin.",
        "Um monitor HTTP de links dedicado, com probe duplo (visão do leitor/cache vs. origem) e estados ok/unstable/error, mais expectativas de segurança: URLs que não podem responder 200, testadas sem nenhum bypass.",
      ]},
      { heading: "Produção", body: ["GCP Cloud Run: um serviço para o dashboard e dois jobs agendados (suíte diária, monitor de hora em hora), Firestore e GCS para artefatos com URLs assinadas, Secret Manager, builds Docker multi-stage e alertas no Slack só quando o estado muda."] },
      { heading: "Resultado", body: ["A qualidade roda de forma autônoma, agendada, com evidência que o time abre, em vez de depender de alguém lembrar de testar.", "Regressão no perímetro de segurança aparece como erro do monitor, não como surpresa. Os números aqui são só de catálogo: nada de uptime ou economia inventados."] },
    ],
  },
  {
    slug: "orbit-campaign-attribution",
    kicker: "Mídia · Plataforma de dados",
    title: "Orbit: atribuir conteúdo a campanhas sem inventar dado",
    summary: "Plataforma interna construída com um time comercial para comparar campanhas editoriais previsto vs. realizado entre YouTube, Instagram, TikTok, LinkedIn, e-mail e ads. Co-construída com outro engenheiro.",
    metric: "Dezenas de ms", metricLabel: "latência do scorecard em produção, antes segundos",
    tags: ["Python", "FastAPI", "TypeScript", "React", "PostgreSQL", "BigQuery", "GCP Cloud Run"],
    sections: [
      { heading: "Problema", body: ["Um time comercial vendia campanhas editoriais, mas não conseguia comparar com facilidade o que foi combinado com o que foi entregue em vários canais e plataformas de ads."] },
      { heading: "Domínio", body: ["Campanhas editoriais: acordos, peças de conteúdo, metas, scorecards e investimento em ads, com dados chegando de várias plataformas."] },
      { heading: "Sistema", body: [
        "Um pipeline híbrido: a descoberta automática propõe qual conteúdo pertence a qual peça de campanha e uma pessoa aprova. Quando a taxonomia falha, o sistema deixa o item pendente em vez de chutar.",
        "O engajamento é materializado no ingest para que as requests leiam só do Postgres. O investimento em ads é atribuído por destino (YouTube, Site ou pendência explícita).",
      ]},
      { heading: "Produção", body: ["Roda no GCP Cloud Run com Cloud SQL. Mudanças de schema saem como migrations com jobs, rollback e backup, e os releases de segurança cobrem escopos, OAuth grants, CSRF e CSP."] },
      { heading: "Resultado", body: ["A latência do scorecard caiu de segundos para dezenas de milissegundos.", "A atribuição nunca inventa um vínculo: o que não resolve fica visível como pendente."] },
    ],
  },
  {
    slug: "mcp-financial-calculators",
    kicker: "Mídia financeira · MCP + agentes",
    title: "Um servidor MCP para agentes LLM construírem calculadoras financeiras como dado",
    summary: "Um servidor Model Context Protocol customizado, com OAuth 2.1 e uma DSL de expressões segura, mais a reconstrução de cerca de dez calculadoras legadas conforme a Lei 15.270/2025.",
    metric: "116 testes", metricLabel: "suíte de caracterização protegendo a matemática, mais paridade PHP↔JS",
    tags: ["MCP", "OAuth 2.1", "Python", "TypeScript", "WordPress", "Vitest"],
    sections: [
      { heading: "Problema", body: ["Um publisher precisava de calculadoras financeiras (IRPF, IRRF, INSS, 13º, renda fixa, financiamento) corretas conforme a lei muda, e queria que agentes LLM ajudassem a mantê-las sem poder executar código arbitrário."] },
      { heading: "Domínio", body: ["Finanças pessoais e regras tributárias brasileiras. Número errado aqui tem consequência direta para o leitor."] },
      { heading: "Sistema", body: [
        "Um servidor MCP com OAuth 2.1 permite que agentes criem, atualizem e verifiquem calculadoras como dado, com tokens com escopo e uma role dedicada no WordPress, com faixas de valor por chave nos parâmetros fiscais.",
        "As fórmulas são árvores de dados avaliadas por uma DSL de expressões segura: whitelist de 12 operadores, sem eval nem new Function e limites de profundidade checados no cliente e no servidor.",
        "Cerca de dez calculadoras legadas foram reconstruídas como blocos ACF Gutenberg, com engines puras no cliente, implementando a Lei 15.270/2025.",
      ]},
      { heading: "Produção", body: ["Rodando no CMS do publisher. Uma suíte de caracterização com 116 testes Vitest e uma suíte de paridade PHP-JS protegem a matemática nos dois runtimes."] },
      { heading: "Resultado", body: [
        "Um cálculo de ajuste anual que cobrava a mais de usuários que deveriam ser isentos foi encontrado e corrigido.",
        "Agentes mantêm as calculadoras por uma interface estreita e auditável em vez de código livre.",
      ]},
    ],
  },
  {
    slug: "llm-client-operations",
    kicker: "Operação de agência · Clientes",
    title: "Agentes LLM para onboarding, qualificação de leads e customer success",
    summary: "Agentes embutidos na operação da agência: transcrições de call viram onboarding validado, leads são captados e qualificados, e sinais de saúde do cliente viram tarefas de customer success atribuídas.",
    metric: "Call → formulário", metricLabel: "onboarding validado a partir da transcrição, sem vai-e-vem manual",
    tags: ["Agentes LLM", "Anthropic", "Google Places", "Monday.com", "HubSpot", "Automação"],
    sections: [
      { heading: "Problema", body: ["Onboarding, qualificação de leads e acompanhamento da saúde do cliente eram manuais, lentos e dependentes de quem percebesse. O conhecimento operacional estava nas calls e na cabeça das pessoas, não em sistemas."] },
      { heading: "Domínio", body: ["Operação com clientes de agência no Canadá e nos EUA: onboarding de clientes novos, prospecção e customer success, trabalhando direto com os times que executam."] },
      { heading: "Sistema", body: [
        "Um sistema de onboarding com LLM transcreve a call com o cliente e produz um formulário de onboarding completo e validado, substituindo um vai-e-vem manual de dias.",
        "Um pipeline de captação e qualificação de leads (OpenClaw) combina dados do Google Maps/Places e do Google Business Profile com análise de SEO ponta a ponta usando modelos Anthropic.",
        "Agentes de monitoramento de saúde do cliente observam sinais das contas e criam e atribuem tarefas no Monday.com para customer success, para que o acompanhamento seja sistema, não memória.",
      ]},
      { heading: "Produção", body: ["Rodando na operação diária da agência, integrado ao CRM e aos sistemas de tarefas, com humanos aprovando o que chega ao cliente."] },
      { heading: "Resultado", body: ["O onboarding caiu de dias para minutos.", "Qualificação de leads e acompanhamento de clientes rodam como pipelines repetíveis em vez de trabalho manual ad-hoc."] },
    ],
  },
  {
    slug: "martech-measurement-stack",
    kicker: "Serviços de marketing · Mensuração",
    title: "Stack de mensuração MarTech: tracking server-side e atribuição que se sustenta",
    summary: "Mensuração ponta a ponta para agências americanas: GTM server-side, Meta Ads CAPI, HubSpot CRM e atribuição cross-domain, ligada a decisões de marketing em vez de dashboards de vaidade.",
    metric: "Ponta a ponta", metricLabel: "do clique no anúncio ao CRM, entre domínios e plataformas",
    tags: ["GTM server-side", "Meta Ads CAPI", "HubSpot", "GA4", "Atribuição", "WordPress"],
    sections: [
      { heading: "Problema", body: ["Tracking só no navegador perde eventos, quebra entre domínios e não sustenta decisão de orçamento. As agências precisavam de atribuição defensável perante o cliente."] },
      { heading: "Domínio", body: ["Marketing de performance para agências nos EUA e Canadá: mídia paga, geração de leads e SEO, com times de marketing e customer success consumindo os números."] },
      { heading: "Sistema", body: [
        "Google Tag Manager server-side e Meta Ads Conversions API tiram a coleta de eventos do navegador, com APIs REST customizadas para atribuição precisa e cross-domain.",
        "A integração com HubSpot CRM fecha o ciclo do clique ao lead, e a atribuição PPC (Google/Meta) é modelada do mesmo jeito entre contas.",
        "Uma calculadora de ROI com IA para geração de leads combina geocodificação com output estruturado GPT, transformando mensuração em produto para o cliente.",
      ]},
      { heading: "Produção", body: ["Deployado nos sites dos clientes com WordPress de alta performance, blocos Gutenberg e validação E2E com Playwright."] },
      { heading: "Resultado", body: ["Atribuição e tracking que sobrevivem a ad blockers, troca de domínio e mudanças de plataforma.", "Decisões de marketing ligadas a pipeline medido, não só aos números reportados pela plataforma."] },
    ],
  },
  {
    slug: "high-traffic-publishing",
    kicker: "Publishing · Alto tráfego",
    title: "Plataformas de publishing de alto tráfego: performance, entrega e alinhamento editorial",
    summary: "Tech Lead de um portal de notícias de alto tráfego e FDE de um publisher financeiro: Core Web Vitals, entrega contínua e engenharia alinhada com SEO e redação.",
    metric: "Alto tráfego", metricLabel: "portal de notícias operado com entrega contínua",
    tags: ["Tech Lead", "Core Web Vitals", "WordPress", "SEO", "Entrega contínua"],
    sections: [
      { heading: "Problema", body: ["Publishing vive de velocidade e visibilidade em busca, mas engenharia, SEO e redação frequentemente otimizam um contra o outro. O trabalho de performance precisa sair sem quebrar o dia da redação."] },
      { heading: "Domínio", body: ["Publishing financeiro brasileiro: portais de alto tráfego, campanhas editoriais e ferramentas financeiras para o leitor."] },
      { heading: "Sistema", body: [
        "Como tech lead em publishing de alto tráfego, liderei a engenharia do portal em Core Web Vitals, performance e entrega contínua, alinhando prioridades de engenharia, SEO e redação no mesmo backlog.",
        "A mesma disciplina continua nos produtos de dados para times editoriais: atribuição de campanhas para a operação comercial e ferramentas de agentes para os produtos financeiros do leitor.",
      ]},
      { heading: "Produção", body: ["Entrega contínua em um portal onde downtime e página lenta são visíveis na hora para leitores e anunciantes. A plataforma WordPress de mídia financeira roda sobre Bedrock/Composer com blocos Gutenberg/ACF."] },
      { heading: "Resultado", body: ["Uma plataforma de publishing operada como produto: performance, cadência de entrega e necessidades editoriais no mesmo backlog.", "A ponte do trabalho de performance front-end até os produtos de dados e IA de hoje."] },
    ],
  },
];

export const copy: Record<Lang, SiteCopy> = {
  en: {
    htmlLang: "en",
    name: "Tales Henrique",
    jobTitle: "Forward Deployed Engineer",
    metaTitle: "Tales Henrique — Forward Deployed Engineer | Full-Stack + Data + Applied AI",
    metaDescription:
      "Tales Henrique, Forward Deployed Engineer with 13 years shipping data + AI products in production: canonical data platforms, human-in-the-loop LLM agents, MCP, Python/FastAPI, TypeScript/React, BigQuery, Postgres, GCP. São Paulo / remote. English C1, Portuguese native.",
    nav: { cases: "Cases", stack: "Stack", experience: "Experience", contact: "Contact", switchLabel: "Português" },
    hero: {
      eyebrow: "Forward Deployed Engineer · São Paulo / Remote",
      headline: "I build and operate data + AI products where teams actually work.",
      lead:
        "From the messy operational problem to production: canonical data platforms, human-in-the-loop LLM agents, and MCP servers. Python/FastAPI, TypeScript/React, BigQuery, Postgres, GCP Cloud Run. Customer-facing by default: I embed with non-technical teams, learn the domain fast, and own the outcome — not just the ticket.",
      cta: "See the cases",
      ctaSecondary: "LinkedIn",
      diagramCaption: "How I work: operational problem → domain + data model → production system → daily use, with guardrails and human approval where it matters.",
    },
    metrics: [
      { value: "13", label: "years of experience" },
      { value: "50+", label: "projects delivered" },
      { value: "9", label: "companies, from startups to financial media" },
      { value: "2013 → today", label: "from front-end to applied AI" },
    ],
    competenciesTitle: "What I do",
    competencies: [
      { name: "Forward Deployed Engineering", text: "I embed with commercial, customer-success and editorial teams, learn their domain and ship the system they use every day: attribution pipelines, a canonical client data platform, onboarding automation. I own the path from the operational problem to production, including cutovers, rollback and security releases." },
      { name: "Python / FastAPI + TypeScript / React", text: "Full-stack in both: Python/FastAPI services and data pipelines, TypeScript/Node APIs with Postgres, React front ends. The pragmatic stack for the problem, operated in production — not a demo stack." },
      { name: "LLM Agents with guardrails", text: "Agents in production, human-in-the-loop by design: assistants that structure onboarding but can never close it, provenance on every fact, conflicts that block, idempotent provisioning, and agents that qualify leads and open customer-success tasks." },
      { name: "MCP servers", text: "MCP servers in production with OAuth 2.1 and scoped tokens: one lets LLM agents create and verify financial calculators as data through a safe expression DSL; the other exposes a canonical client-data platform where agents propose facts and people confirm them." },
      { name: "Data platforms", text: "BigQuery and Postgres/pgvector, multi-source data modeling and multi-channel attribution that never fabricates a link: when taxonomy fails, the item stays pending and visible." },
      { name: "Cloud & operations", text: "GCP Cloud Run with Cloud SQL, Scheduler and Workload Identity Federation; AWS ECS and Cloudflare. Schema cutovers with rollback and backup, scheduled data jobs, security releases (OAuth scopes, CSRF, CSP), Playwright E2E and runbooks." },
    ],
    casesTitle: "Cases",
    casesIntro: "Each case follows the same path: the problem, the domain, the system built for it, how it runs in production, and what changed.",
    readCase: "Read the case",
    backToCases: "All cases",
    cases: enCases,
    stackTitle: "Stack",
    stackIntro: "First item in each group is the daily core; the rest is working depth behind it.",
    stack: [
      { name: "Languages", items: ["Python", "TypeScript/JavaScript", "PHP", "SQL", "Bash"] },
      { name: "Backend / APIs", items: ["FastAPI", "SQLAlchemy", "Alembic", "Node/Hono", "WordPress (Bedrock, REST, Gutenberg/ACF)"] },
      { name: "Frontend", items: ["React", "Vite", "Next.js", "Astro", "Design systems"] },
      { name: "Data", items: ["BigQuery", "Postgres/pgvector", "Data modeling", "Multi-channel attribution"] },
      { name: "AI / Agents", items: ["Vertex AI (Gemini)", "MCP servers (OAuth 2.1)", "Multi-agent orchestration", "Anthropic / OpenAI APIs"] },
      { name: "Cloud / Ops", items: ["GCP Cloud Run", "Cloud SQL", "AWS ECS", "Cloudflare", "Playwright E2E", "pytest / Vitest"] },
      { name: "MarTech", items: ["GA4", "GTM server-side", "Meta Ads CAPI", "HubSpot", "Beehiiv/Mailchimp"] },
    ],
    experienceTitle: "Experience",
    jobs: [
      { role: "Forward Deployed Engineer, AI Applications", org: "InvestNews", period: "Apr 2025 – Present · São Paulo / Remote", text: "Data and AI products for editorial and reader-facing finance: multi-channel attribution, agent tooling with guardrails, production cutovers and security releases." , bullets: ["Editorial campaign attribution, planned vs. actual: a hybrid pipeline across YouTube, Instagram, TikTok, LinkedIn, email and ads that never fabricates a link when taxonomy fails — unmatched items stay pending and visible. Scorecards served in tens of milliseconds in production (Postgres + BigQuery + Cloud Run).", "MCP server with OAuth 2.1 and scoped tokens letting LLM agents create, update and verify financial calculators as data, through a safe expression DSL (operator whitelist, no eval, depth limits on client and server).", "Rebuilt ~10 legacy calculators and simulators (income tax, payroll, retirement, financing, fixed income) as Gutenberg blocks with pure client-side engines under Brazil's Law 15.270/2025; found annual-adjustment math that overcharged users who should be exempt. 116-test characterization suite plus PHP↔JS parity checks.", "Autonomous E2E quality platform for a high-traffic publishing operation: ~43 Playwright specs, 41 catalogued checks and 11 calculator contracts with visual evidence, dual-probe link monitoring (cache vs. origin) and security blocklist alerts on Google Cloud.", "Owns production cutovers (migrations, jobs, rollback, backups) and security releases (OAuth scopes, CSRF, CSP) on a Bedrock/WordPress publishing stack."] },
      { role: "Tech Lead, AI Application Engineering (Freelance, in parallel)", org: "Blue Crocus Solutions", period: "Jan 2026 – Present · Canada / Remote", text: "LLM systems for client operations, agent pipelines, end-to-end MarTech measurement and high-performance WordPress." , bullets: ["Canonical client-data platform for agency operations: append-only fact log with provenance, fact/process/SOP separation, and one registry surface exposed as REST and MCP with its own OAuth 2.1 server — agents propose, people confirm, conflicts block. TypeScript, Fastify, Postgres, React, Cloudflare.", "LLM onboarding system: sales call transcription structured by the person's own assistant into a validated onboarding form, cutting a days-long process to minutes; the assistant never closes onboarding — a person validates.", "Site provisioning by command: confirmed-facts snapshot into a GitHub template repo, Cloudflare Worker + Workers Builds, idempotent and resume-safe; push to main is publish.", "Lead capture and qualification pipeline with Google Maps/Places and Google Business Profile data, plus end-to-end SEO analysis with Anthropic models.", "Client-health monitoring with agents that create and assign Monday.com tasks for customer success; end-to-end MarTech tracking (server-side GTM, Meta CAPI, HubSpot, PPC attribution) and high-performance WordPress focused on Core Web Vitals and conversion."] },
      { role: "Senior WordPress Developer", org: "Olly Olly", period: "Dec 2024 – Jan 2026 · Austin, USA / Remote", text: "Built the agency's WordPress theme platform, used across 250+ client sites. Server-side measurement and attribution, CRM integrations, Gutenberg rebuilds with E2E validation." , bullets: ["Created the agency-level WordPress theme platform used across 250+ client sites — one codebase, consistent performance and measurement defaults at agency scale.", "Server-side measurement and attribution: Meta Ads CAPI, HubSpot, GTM and custom REST APIs for accurate cross-domain tracking.", "Rebuilt the institutional site with Gutenberg blocks and Playwright E2E validation; AI ROI calculator for lead generation (geocoding + structured LLM output)."] },
      { role: "Full Stack Developer (SEO Focus)", org: "Boulder SEO Marketing", period: "Sep 2023 – Dec 2024 · Colorado, USA / Remote", text: "Custom WordPress optimized for Core Web Vitals and technical SEO; measurement integrations tied to marketing decisions." , bullets: ["Custom WordPress builds optimized for Core Web Vitals, schema.org and technical SEO for US clients.", "HubSpot, GA4 and GTM integrations tied directly to marketing decisions, not vanity dashboards."] },
      { role: "Tech Lead", org: "Grupo Suno", period: "Oct 2022 – May 2023 · São Paulo / Hybrid", text: "High-traffic digital publishing: Core Web Vitals, performance, continuous delivery; engineering, SEO and editorial alignment." , bullets: ["Tech Lead for a high-traffic news portal: Core Web Vitals, performance budgets and continuous delivery.", "Aligned engineering, SEO and editorial teams on one roadmap; Google Web Stories and publishing workflows."] },
      { role: "Full-Stack Developer", org: "Bydrec, Inc.", period: "Mar 2022 – Aug 2022 · San Francisco, USA / Remote", text: "React, Vue, Node, PHP and GraphQL product work." , bullets: ["Product work across React, Vue, Node, PHP and GraphQL for US clients, remote from Brazil."] },
      { role: "Full Stack Developer", org: "Agência 2B Digital", period: "Oct 2021 – May 2022 · São Paulo / Hybrid", text: "React + VTEX B2B/B2C e-commerce." , bullets: ["B2B/B2C e-commerce in React + VTEX: storefront features, checkout flows and integrations."] },
      { role: "Full Stack Developer", org: "DOC", period: "Feb 2021 – Jan 2022 · Rio de Janeiro / Remote", text: "WordPress + WooCommerce builds." , bullets: ["WordPress + WooCommerce builds end to end: theme, store setup, payments and performance."] },
      { role: "Scrum Master / PM → Frontend Developer", org: "OKN Group", period: "Jun 2013 – Jun 2019 · São Paulo", text: "From front-end development to delivery leadership with Scrum/Kanban." , bullets: ["Started as a front-end developer in 2013 and grew into delivery leadership: Scrum/Kanban, planning and stakeholder management across client projects.", "Six years shipping websites and digital products — the base for everything after: how teams, clients and deadlines actually work."] },
    ],
    moreTitle: "More work",
    moreWork: [
      { title: "AI ROI calculator", text: "Lead-generation calculator with geocoding and structured GPT output for a US agency.", tags: ["GPT", "Geocoding", "Lead gen"] },
      { title: "Idempotent site provisioning", text: "One operation from confirmed client facts to repo, Cloudflare Worker and Builds — resume-safe retries, never a duplicate.", tags: ["Provisioning", "GitHub", "Cloudflare"] },
      { title: "High-performance WordPress", text: "Bedrock/Composer builds for a financial-media publisher, plus landing pages focused on Core Web Vitals and conversion.", tags: ["WordPress", "Bedrock", "CWV"] },
      { title: "E-commerce & product front ends", text: "VTEX B2B/B2C, WooCommerce, and React/Vue/GraphQL product interfaces.", tags: ["React", "VTEX", "GraphQL"] },
    ],
    contactTitle: "Contact",
    contactText: "Based in São Paulo, working remote with teams in Brazil, Canada and the US. English C1 Advanced (EF SET 69/100), Portuguese native, Spanish working knowledge. The fastest way to reach me is LinkedIn.",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    footer: "Tales Henrique · São Paulo, Brazil · Remote · Forward Deployed Engineer",
  },
  pt: {
    htmlLang: "pt-BR",
    name: "Tales Henrique",
    jobTitle: "Forward Deployed Engineer",
    metaTitle: "Tales Henrique — Forward Deployed Engineer | Full-Stack + Dados + IA Aplicada",
    metaDescription:
      "Tales Henrique, Forward Deployed Engineer com 13 anos entregando produtos de dados + IA em produção: plataformas canônicas de dados, agentes LLM human-in-the-loop, MCP, Python/FastAPI, TypeScript/React, BigQuery, Postgres, GCP. São Paulo / remoto. Inglês C1, português nativo.",
    nav: { cases: "Casos", stack: "Tecnologias", experience: "Experiência", contact: "Contato", switchLabel: "English" },
    hero: {
      eyebrow: "Forward Deployed Engineer · São Paulo / Remoto",
      headline: "Construo e opero produtos de dados + IA onde os times realmente trabalham.",
      lead:
        "Do problema operacional bagunçado até produção: plataformas canônicas de dados, agentes LLM human-in-the-loop e servidores MCP. Python/FastAPI, TypeScript/React, BigQuery, Postgres, GCP Cloud Run. Customer-facing por padrão: trabalho embutido em times não-técnicos, aprendo o domínio rápido e assumo o resultado — não só o ticket.",
      cta: "Ver os casos",
      ctaSecondary: "LinkedIn",
      diagramCaption: "Como eu trabalho: problema operacional → domínio + modelo de dados → sistema em produção → uso diário, com guardrails e aprovação humana onde importa.",
    },
    metrics: [
      { value: "13", label: "anos de experiência" },
      { value: "50+", label: "projetos entregues" },
      { value: "9", label: "empresas, de startups a mídia financeira" },
      { value: "2013 → hoje", label: "do front-end à IA aplicada" },
    ],
    competenciesTitle: "O que eu faço",
    competencies: [
      { name: "Forward Deployed Engineering", text: "Trabalho embutido em times comerciais, de customer success e editoriais, aprendo o domínio e entrego o sistema que eles usam todo dia: pipelines de atribuição, plataforma canônica de dados de clientes, automação de onboarding. Assumo o caminho do problema operacional até produção, incluindo cutovers, rollback e releases de segurança." },
      { name: "Python / FastAPI + TypeScript / React", text: "Full-stack nos dois: serviços Python/FastAPI e pipelines de dados, APIs TypeScript/Node com Postgres, front-ends React. A stack pragmática para o problema, operada em produção — não stack de demo." },
      { name: "Agentes LLM com guardrails", text: "Agentes em produção, human-in-the-loop por design: assistentes que estruturam o onboarding mas nunca podem fechá-lo, proveniência em todo fato, conflito que bloqueia, provisionamento idempotente e agentes que qualificam leads e abrem tarefas de customer success." },
      { name: "Servidores MCP", text: "Servidores MCP em produção com OAuth 2.1 e tokens com escopo: um permite que agentes LLM criem e verifiquem calculadoras financeiras como dado, por uma DSL de expressões segura; o outro expõe uma plataforma canônica de dados de clientes onde agentes propõem fatos e pessoas confirmam." },
      { name: "Plataformas de dados", text: "BigQuery e Postgres/pgvector, modelagem de dados de múltiplas fontes e atribuição multi-canal que nunca inventa um vínculo: quando a taxonomia falha, o item fica pendente e visível." },
      { name: "Cloud e operação", text: "GCP Cloud Run com Cloud SQL, Scheduler e Workload Identity Federation; AWS ECS e Cloudflare. Cutovers de schema com rollback e backup, jobs agendados de dados, releases de segurança (escopos OAuth, CSRF, CSP), E2E com Playwright e runbooks." },
    ],
    casesTitle: "Casos",
    casesIntro: "Cada caso segue o mesmo caminho: o problema, o domínio, o sistema construído para ele, como roda em produção e o que mudou.",
    readCase: "Ler o caso",
    backToCases: "Todos os casos",
    cases: ptCases,
    stackTitle: "Tecnologias",
    stackIntro: "O primeiro item de cada grupo é o núcleo diário; o resto é profundidade de trabalho atrás dele.",
    stack: [
      { name: "Linguagens", items: ["Python", "TypeScript/JavaScript", "PHP", "SQL", "Bash"] },
      { name: "Backend / APIs", items: ["FastAPI", "SQLAlchemy", "Alembic", "Node/Hono", "WordPress (Bedrock, REST, Gutenberg/ACF)"] },
      { name: "Frontend", items: ["React", "Vite", "Next.js", "Astro", "Design systems"] },
      { name: "Dados", items: ["BigQuery", "Postgres/pgvector", "Modelagem de dados", "Atribuição multi-canal"] },
      { name: "IA / Agentes", items: ["Vertex AI (Gemini)", "Servidores MCP (OAuth 2.1)", "Orquestração multi-agente", "APIs Anthropic / OpenAI"] },
      { name: "Cloud / Ops", items: ["GCP Cloud Run", "Cloud SQL", "AWS ECS", "Cloudflare", "E2E Playwright", "pytest / Vitest"] },
      { name: "MarTech", items: ["GA4", "GTM server-side", "Meta Ads CAPI", "HubSpot", "Beehiiv/Mailchimp"] },
    ],
    experienceTitle: "Experiência",
    jobs: [
      { role: "Forward Deployed Engineer, AI Applications", org: "InvestNews", period: "abr 2025 – presente · São Paulo / Remoto", text: "Produtos de dados e IA para editorial e finanças do leitor: atribuição multi-canal, ferramentas de agentes com guardrails, cutovers em produção e releases de segurança." , bullets: ["Atribuição de campanhas editoriais, planejado vs. realizado: pipeline híbrido entre YouTube, Instagram, TikTok, LinkedIn, e-mail e mídia paga que nunca inventa um vínculo quando a taxonomia falha — o item fica pendente e visível. Scorecards servidos em dezenas de milissegundos em produção (Postgres + BigQuery + Cloud Run).", "Servidor MCP com OAuth 2.1 e tokens com escopo para agentes LLM criarem, atualizarem e verificarem calculadoras financeiras como dados, com DSL de expressões segura (whitelist de operadores, sem eval, limites de profundidade no cliente e no servidor).", "Reconstruiu ~10 calculadoras e simuladores legados (IRPF, folha, aposentadoria, financiamento, renda fixa) como blocos Gutenberg com engines puras no cliente, sob a Lei 15.270/2025; encontrou erro no ajuste anual que cobrava a mais de quem deveria ser isento. Suíte de caracterização com 116 testes e paridade PHP↔JS.", "Plataforma autônoma de qualidade E2E para uma operação editorial de alto tráfego: ~43 specs Playwright, 41 checks catalogados e 11 contratos de calculadora com evidência visual, monitoramento de links com sonda dupla (cache vs. origem) e alertas de blocklist de segurança no Google Cloud.", "Responsável por cutovers em produção (migrações, jobs, rollback, backups) e releases de segurança (escopos OAuth, CSRF, CSP) numa stack editorial Bedrock/WordPress."] },
      { role: "Tech Lead, AI Application Engineering (Freelance, em paralelo)", org: "Blue Crocus Solutions", period: "jan 2026 – presente · Canadá / Remoto", text: "Sistemas LLM para operação com clientes, pipelines de agentes, mensuração MarTech ponta a ponta e WordPress de alta performance." , bullets: ["Plataforma canônica de dados de clientes para operação de agência: log append-only de fatos com proveniência, separação fato/processo/SOP e uma única superfície de operações exposta como REST e MCP, com servidor OAuth 2.1 próprio — agentes propõem, pessoas confirmam, conflitos bloqueiam. TypeScript, Fastify, Postgres, React, Cloudflare.", "Sistema de onboarding com LLM: transcrição da call de venda estruturada pelo assistente da própria pessoa num formulário validado, reduzindo um processo de dias para minutos; o assistente nunca fecha o onboarding — quem valida é uma pessoa.", "Provisionamento de site por comando: snapshot de fatos confirmados num repo template do GitHub, Cloudflare Worker + Workers Builds, idempotente e retomável; push na main é publicar.", "Pipeline de captação e qualificação de leads com dados do Google Maps/Places e Google Business Profile, e análise de SEO ponta a ponta com modelos Anthropic.", "Monitoramento de saúde de clientes com agentes que criam e atribuem tarefas no Monday.com para customer success; tracking MarTech ponta a ponta (GTM server-side, Meta CAPI, HubSpot, atribuição PPC) e WordPress de alta performance focado em Core Web Vitals e conversão."] },
      { role: "Senior WordPress Developer", org: "Olly Olly", period: "dez 2024 – jan 2026 · Austin, EUA / Remoto", text: "Criou o tema WordPress em nível de agência, usado em mais de 250 sites de clientes. Mensuração server-side e atribuição, integrações com CRM, reconstruções em Gutenberg com validação E2E." , bullets: ["Criou o tema WordPress em nível de agência usado em mais de 250 sites de clientes — um codebase só, com performance e mensuração consistentes em escala de agência.", "Mensuração e atribuição server-side: Meta Ads CAPI, HubSpot, GTM e APIs REST customizadas para tracking cross-domain preciso.", "Reconstruiu o site institucional com blocos Gutenberg e validação E2E em Playwright; calculadora de ROI com IA para geração de leads (geocoding + saída estruturada de LLM)."] },
      { role: "Full Stack Developer (foco em SEO)", org: "Boulder SEO Marketing", period: "set 2023 – dez 2024 · Colorado, EUA / Remoto", text: "WordPress customizado otimizado para Core Web Vitals e SEO técnico; integrações de mensuração ligadas a decisões de marketing." , bullets: ["Sites WordPress customizados otimizados para Core Web Vitals, schema.org e SEO técnico para clientes nos EUA.", "Integrações HubSpot, GA4 e GTM ligadas diretamente a decisões de marketing, não a dashboards de vaidade."] },
      { role: "Tech Lead", org: "Grupo Suno", period: "out 2022 – mai 2023 · São Paulo / Híbrido", text: "Publishing digital de alto tráfego: Core Web Vitals, performance, entrega contínua; alinhamento de engenharia, SEO e redação." , bullets: ["Tech Lead de um portal de notícias de alto tráfego: Core Web Vitals, orçamentos de performance e entrega contínua.", "Alinhou engenharia, SEO e redação num roadmap só; Google Web Stories e fluxos de publicação."] },
      { role: "Full-Stack Developer", org: "Bydrec, Inc.", period: "mar 2022 – ago 2022 · São Francisco, EUA / Remoto", text: "Produto em React, Vue, Node, PHP e GraphQL." , bullets: ["Produto em React, Vue, Node, PHP e GraphQL para clientes nos EUA, remoto do Brasil."] },
      { role: "Full Stack Developer", org: "Agência 2B Digital", period: "out 2021 – mai 2022 · São Paulo / Híbrido", text: "E-commerce B2B/B2C em React + VTEX." , bullets: ["E-commerce B2B/B2C em React + VTEX: funcionalidades de loja, checkout e integrações."] },
      { role: "Full Stack Developer", org: "DOC", period: "fev 2021 – jan 2022 · Rio de Janeiro / Remoto", text: "Sites WordPress + WooCommerce." , bullets: ["Sites WordPress + WooCommerce ponta a ponta: tema, loja, pagamentos e performance."] },
      { role: "Scrum Master / PM → Frontend Developer", org: "OKN Group", period: "jun 2013 – jun 2019 · São Paulo", text: "Do desenvolvimento front-end à liderança de entrega com Scrum/Kanban." , bullets: ["Começou como desenvolvedor front-end em 2013 e cresceu até liderança de entrega: Scrum/Kanban, planejamento e gestão de stakeholders em projetos de clientes.", "Seis anos entregando sites e produtos digitais — a base de tudo depois: como times, clientes e prazos funcionam de verdade."] },
    ],
    moreTitle: "Mais trabalho",
    moreWork: [
      { title: "Calculadora de ROI com IA", text: "Calculadora de geração de leads com geocodificação e output estruturado GPT para uma agência americana.", tags: ["GPT", "Geocodificação", "Geração de leads"] },
      { title: "Provisionamento idempotente de sites", text: "Uma operação dos fatos confirmados do cliente até repo, Worker e Builds na Cloudflare — retry retomável, nunca duplicado.", tags: ["Provisionamento", "GitHub", "Cloudflare"] },
      { title: "WordPress de alta performance", text: "Builds Bedrock/Composer para uma publisher de mídia financeira, além de landing pages focadas em Core Web Vitals e conversão.", tags: ["WordPress", "Bedrock", "CWV"] },
      { title: "E-commerce e front-ends de produto", text: "VTEX B2B/B2C, WooCommerce e interfaces React/Vue/GraphQL.", tags: ["React", "VTEX", "GraphQL"] },
    ],
    contactTitle: "Contato",
    contactText: "Base em São Paulo, trabalhando remoto com times no Brasil, Canadá e EUA. Inglês C1 Advanced (EF SET 69/100), português nativo, espanhol de trabalho. A forma mais rápida de falar comigo é pelo LinkedIn.",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    footer: "Tales Henrique · São Paulo, Brasil · Remoto · Forward Deployed Engineer",
  },
};

export function prefix(lang: Lang): string {
  return lang === "pt" ? "/pt" : "";
}
