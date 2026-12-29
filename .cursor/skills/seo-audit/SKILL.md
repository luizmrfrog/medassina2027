---
name: seo-audit
description: Audits Medassina technical and content SEO, including titles, canonical HTTPS trailing-slash URLs, headings, Open Graph, structured data, sitemap, robots, and permanent congress architecture. Use when reviewing discoverability of the institutional site or a congress page, including Anais. Forbids year-based congress URLs and invented structured data.
---

# SEO Audit

## Objetivo

Auditar SEO técnico e de conteúdo de um projeto, respeitando URLs permanentes e a independência dos 16 sites.

## Situações de utilização

- Revisão de home institucional ou de congresso.
- Revisão da landing page do congresso ou da página de Anais `/<slug>/anais/`.
- Checagem de canonical, metadados, headings e dados estruturados.

## Pré-requisitos

1. Ler `standards/seo.md`.
2. Identificar a URL canônica do projeto.
3. Confrontar metadados com o conteúdo visível e confirmado.

## Procedimento

1. Confirmar HTTPS e barra final na landing page e na página de Anais. Confirmar que Visão, Local, Hotel, Científico, Minicursos, Ingresso e Área do Congressista não possuem URL própria. Área do Congressista deve existir somente como botão.
2. Confirmar ausência de URL, pasta ou página principal por ano.
3. Verificar title e meta description únicos e fiéis.
4. Verificar um `h1` e headings coerentes.
5. Verificar canonical absoluto apontando para a própria página preferencial.
6. Verificar Open Graph e, quando aplicável, Twitter card, com URLs absolutas.
7. Verificar links internos, inclusive institucional ↔ congressos quando existirem.
8. Verificar dados estruturados somente com informação real e visível. Sem dado oficial, não preencher Event com invenção.
9. Verificar o sitemap do projeto e sua presença no `robots.txt` único de `site/medassina/`. Congresso não possui `robots.txt` próprio.
10. Verificar textos alternativos e conteúdo duplicado entre congressos.
11. Confirmar que homologação, se existir, não compete com a URL oficial.
12. Registrar o que não pôde ser verificado, como indexação real no Search Console.

## Padrões técnicos aplicáveis

- `standards/seo.md`
- `ENGINEERING.md` seções de URLs e Anais
- `standards/content-management.md`

## Critérios de validação

- URL canônica correta.
- Metadados próprios.
- Sem conteúdo inventado em snippet ou Schema.org.
- Anais na URL permanente, com histórico na mesma página.
- Relatório separa verificação local de indexação real.

## Restrições e erros a evitar

- Canonical da home em todas as páginas.
- `/conem/2026/` ou equivalente.
- Keyword stuffing.
- Afirmar indexação só porque o HTML existe.
- Copiar title e description de um congresso para outro.
