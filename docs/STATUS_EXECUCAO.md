# Status de execução — Encontre Um

Atualizado: 30/11/2026 (BRT)

## Identidade e fonte de verdade
- Projeto: Encontre Um.
- Domínio público: https://www.encontreum.online
- Repositório canônico: hrq16000-a11y/encontre_um-online.
- Branch de implementação R1: feat/encontreum-home-motion-r1-20261130
- Base main: bd0fd97ccc76d56f89a5b5e9e8913b2259a83974
- Produção confirmada: Vercel deployment READY dpl_AzPUNfQnJcnwzdXaaxDELLjkRkhr, commit 981d34f3e587baf7273adcf8032b9c6de26ee789, branch release/r223-public-breadcrumb-20261129.
- Política de release: não publicar diretamente de main ou feat; usar branch release e marcador de commit release: conforme Ignored Build Step existente. Não alterar configuração Vercel.

## R1 — Home motion
- Implementado: entrada coreografada do texto e card de busca; scroll motion para Categorias, Cidades, Como Funciona e CTA para negócios.
- Movimento usa transform apenas, sem ocultar conteúdo ou CTA; IntersectionObserver dispara uma vez por seção.
- Respeita prefers-reduced-motion; se JS/IntersectionObserver não estiver disponível, o conteúdo permanece visível e sem deslocamento.
- Microinterações existentes do formulário e CTA foram preservadas; não alterados query params, destino /buscar, exemplos, cadastro, SEO, JSON-LD, links, dados, Supabase ou regras comerciais.
- Sem dependências novas, sem Framer Motion, GSAP, Reanimate, 3D, Canvas ou WebGL nesta micro-rodada.
- Recursos Emil aplicados: animate, choreograph, animation-performance e review-animations. Reanimate foi avaliado e não instalado porque esta tarefa é coberta por CSS/IntersectionObserver sem necessidade de ambiente Bun/Claude Code.
- Branches antigas R4 (release/encontreum-premium-home-r4-20261127 e feat/premium-search-r4-20261127) foram revisadas como históricas; não foram cherry-picked nem usadas como base.
- PR #34 permanece documental e Draft; não duplicar seu conteúdo.

## Limites
- Sem alterações em regras de negócio, captura de demanda, query params, URL de busca, formulário de cadastro, leads, Supabase/RLS, privacidade, SEO/JSON-LD, sitemap, metadados, domínio, Vercel config ou produção.
- Nenhum deployment iniciado nesta etapa. A Production READY R22.3 permanece como referência.
- Nenhum teste manual adicional executado; a PR acionará CI existente.

## Próximo checkpoint
1. Conferir CI da PR e preview Vercel do branch.
2. Validar Home em 390/768/1440, teclado/foco, reduced-motion e busca.
3. Com gates verdes, integrar e criar release branch SPA/Next aprovada com marcador explícito; confirmar deployment READY.
4. Depois R2: header/navegação e transições de páginas, sem reabrir o R1.
