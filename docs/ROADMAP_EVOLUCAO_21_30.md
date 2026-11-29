# EncontreUm.online — checkpoint R21–R30 (29/11/2026)

Registro operacional local; as regras permanentes permanecem em [CONTRATO_SEO_CONHECIMENTO_IA.md](CONTRATO_SEO_CONHECIMENTO_IA.md). Não duplicar contratos, não substituir decisões de outras frentes. Canonical: https://www.encontreum.online. Projeto independente dos demais portais.

| Rodada | Estado e evidência | Pendência |
|---|---|---|
| 21 | Implementado, integrado e publicado: #43, [evidência de metadados sociais](R21_SOCIAL_CONTEXTUAL_2026-11-29.md); imagem própria 1200×630 e OG/Twitter das páginas estratégicas. | Validar novos conteúdos e imagens públicas à medida que forem publicados; não declarar indexação. |
| 22 | #44 integrada: LocalBusiness somente em perfil ativo, escaping e gate existente. A micro-rodada R22.3 adiciona BreadcrumbList e navegação semântica a /como-funciona, /para-profissionais e perfis ativos, preservando links existentes. | Nesta candidata, build/CI, review e deployment ainda pendentes; validar HTML inicial e 404 sem schema. FAQ apenas quando perguntas reais visíveis forem publicadas. |
| 23 | #45: sitemap sem lastmod fictício; #46: metadados do perfil inexistente, release a5656fa0, Vercel Production READY dpl_DfyGJXJErRzN6531gXmF15uQ228u. | Medir indexação e consultas reais; decidir controles de crawlers conforme política autorizada. |
| 24 | Catálogo, categorias e painel administrativo existentes (não criar outro). | Inventariar conteúdo público/editorial autorizado e evoluir gestão onde houver necessidade; revisão autenticada. |
| 25 | Sem comprovação de referências regionais suficientes. | Não inventar preço; distinguir indicação de contratação e oferta real. |
| 26 | Busca e captação de demanda existentes; contrato economy-first. | Avaliar aproveitamento da busca determinística, dados autorizados e recomendações úteis antes de modelo/consumo. |
| 27 | Não homologado. | Só quando houver referências reais e aderência comercial. |
| 28 | analytics_events, search_events, painel de oportunidades e métricas existentes; evidência de código não equivale a conversão comprovada. | Medir eventos existentes, distinguir contato clicado de mensagem/contratação confirmada e homologar painel autenticado. |
| 29 | Sinais de demanda e oportunidades existentes. | Usar dados reais de Search Console/Bing/analytics disponíveis, evitar expansão programática vazia. |
| 30 | Validação incremental por PR. | Consolidar apenas o que estiver homologado e publicado, incluindo 390/768/1440 e rollback quando aplicável. |

## R22.3 — escopo e gate

- Base main e65a506de15c49ff17038ab167512ffc51875421, Production anterior seletiva READY a5656fa0. 
- Antes da mudança: sitemap oficial HTTP 200, três URLs públicas (Home e duas institucionais), nenhum perfil ativo listado; não criar perfil fictício para smoke.
- Reaproveitar lib/json-ld.ts/serializeJsonLd e check-public-listing-jsonld.mjs; não criar novo CI, dependência, tabela nem rota.
- Hierarquia real Início → página atual. Não inventar categoria, cidade ou caminho indexável de busca; ausência de schema em página inexistente/privada. Navegação compacta e semanticamente acessível.
- Gates existentes: TypeScript, marca, links internos, social metadata, JSON-LD, sitemap, build, revisão exata, preview e deployment/alias do SHA aprovado. Teste do JSON-LD sem dependências externas, fixtures sintéticas.
- Resultado, HEAD, PR, merge, deployment e smoke deverão ser registrados no encerramento da PR. Nenhum Lovable, Max, serviço pago ou mudança de banco, funil ou regra comercial.
