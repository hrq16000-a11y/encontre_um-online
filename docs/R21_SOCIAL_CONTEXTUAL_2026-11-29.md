# R21 — metadados sociais contextuais (29/11/2026)

## Evidência anterior
Consulta HTTP pública sem hidratação, com User-Agent Twitterbot/1.0: Home, /como-funciona e /para-profissionais retornaram 200; OG e Twitter apontaram para social-preview.png (200, image/png), arquivo próprio 1200×630. Nas duas páginas internas o canonical era específico, mas og:url e og:title eram da Home (herança do layout).

## Candidata
- Reusar a imagem social própria, sem duplicar assets.
- Gerar canonical e Open Graph/Twitter coerentes com o título/descrição de cada uma das duas páginas estratégicas via lib/social-image.ts.
- Não tocar busca, perfis, conteúdo, banco, dados ou funis. Não alterar indexabilidade.
- Gate persistente no workflow Build validation: dimensões do PNG, título, descrição, URL e imagem OG/Twitter em ambas as páginas. A execução estática não substitui build/CI nem inspeção do HTML publicado.

## Aceite
Após CI verde, validar no domínio canônico e no HTML inicial de ambas as rotas: HTTP 200, canonical = og:url, OG/Twitter título contextual e imagem HTTPS pública 200. Confirmar deployment Production do SHA aprovado e preservar rollback. Registrar eventual falha sem desativar gate. A disponibilidade dos metadados não comprova indexação nem recomendação por IA.
