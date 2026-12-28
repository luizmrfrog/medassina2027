---
name: performance-audit
description: Analyzes Medassina page performance, including Core Web Vitals, images, fonts, CSS, JavaScript, loading, and third-party resources. Use when diagnosing slow pages, Hero LCP, Anais covers, shared scripts, or Lighthouse results. Lighthouse 90+ is an excellence goal, not an automatic publication blocker.
---

# Performance Audit

## Objetivo

Medir e diagnosticar o desempenho de uma página estática da Medassina, com foco em Core Web Vitals, peso de recursos e estabilidade visual.

## Situações de utilização

- Auditoria da landing page, do Hero ou da página de Anais.
- Investigação de LCP, INP ou CLS.
- Revisão após inclusão de imagem, fonte, vídeo ou script.

## Pré-requisitos

1. Ler `standards/performance.md` e `.cursor/rules/performance.mdc`.
2. Identificar o projeto e gerar o build com o comando oficial, quando a análise for do resultado publicável.
3. Não inventar números. Se a ferramenta não estiver disponível, registrar a limitação.

## Procedimento

1. Executar `npm run build:<projeto>` se a auditoria for do artefato de produção local.
2. Identificar o elemento LCP provável, em geral a imagem ou o título do Hero.
3. Listar imagens, fontes, CSS, JS e terceiros, com peso aproximado.
4. Verificar lazy loading: imagens abaixo da dobra podem usar; a imagem LCP não deve ser atrasada.
5. Verificar `width`/`height` ou proporção reservada para evitar CLS.
6. Conferir se o projeto importa só o JavaScript necessário.
7. Medir Lighthouse mobile e desktop quando a ferramenta existir.
8. Registrar LCP, INP/TBT, CLS e nota, sem maquiar o teste.
9. Se Performance Mobile ficar abaixo de 90, analisar causas, corrigir problemas graves e documentar limitação. Isso não bloqueia publicação automaticamente.
10. Reavaliar depois de otimizar.
11. Se `shared/` mudou, considerar impacto nos outros projetos.

Metas de referência: LCP até 2,5 s, INP até 200 ms, CLS até 0,1.

## Padrões técnicos aplicáveis

- `standards/performance.md`
- `docs/architecture/static-architecture.md`
- `.cursor/rules/performance.mdc`

## Critérios de validação

- Medições reais ou limitação explícita.
- Gargalos identificados.
- Sem otimização que remova conteúdo essencial ou acessibilidade.
- Capas de Anais otimizadas sem atrasar o download.

## Restrições e erros a evitar

- Declarar CWV aprovado sem medição.
- Tratar Lighthouse 90 como exigência absoluta de publicação.
- Adicionar biblioteca pesada para efeito simples.
- Pré-carregar tudo.
- Comparar páginas diferentes como se fossem a mesma medição.
