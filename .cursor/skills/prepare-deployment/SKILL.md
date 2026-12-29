---
name: prepare-deployment
description: Prepares a Medassina project for a future publication by checking build output, tests, homologation readiness, file integrity, isolation, and the need for explicit human approval. Use when assembling a pre-publication checklist for the institutional site or one congress. This skill does not authorize publication, Hostinger upload, or production deploy.
---

# Prepare Deployment

## Objetivo

Preparar e verificar os requisitos de uma futura publicação. Esta skill não autoriza publicação, upload na Hostinger nem deploy em produção.

## Situações de utilização

- Checklist antes de pedir aprovação humana de publicação.
- Conferência de `dist/<projeto>/` após build.
- Revisão de integridade, isolamento e pendências de um único projeto.

## Pré-requisitos

1. Ler `docs/operations/publicacao-hostinger.md`, `standards/deployment.md`, `standards/testing.md` e `docs/architecture/static-architecture.md`.
2. Identificar um único projeto. Publicação é individual.
3. Confirmar que existe pedido explícito apenas para preparação, não para publicar.
4. Reunir evidências de QA, acessibilidade, SEO, performance e conteúdo.

## Procedimento

1. Executar `npm run build:<projeto>` e `npm run test:<projeto>`. Se `shared/` mudou, executar também `npm run test:shared` e avaliar consumidores.
2. Inspecionar `dist/<projeto>/`: HTML, CSS, JS, imagens e downloads necessários.
3. Confirmar que o publicado não referencia `@shared/`, `../../shared/` nem depende do diretório `shared/` em tempo de execução.
4. Confirmar isolamento: o congresso não inclui logomarca institucional copiada, salvo decisão específica; o institucional pode copiar assets compartilhados previstos.
5. Interromper se `config/congress.js` tiver `prototype: true`. Remover ou impedir dados fictícios, stubs de desenvolvimento e conteúdo de teste na versão candidata.
6. Conferir URLs canônicas, barra final e ausência de ano. Confirmar landing page única e Anais como única página adicional.
7. Conferir `LegalModal`, e nos congressos também contador, hotel, Anais e `PublicationCard`, conforme o estágio real do projeto.
8. Executar as skills de auditoria pertinentes e anexar resultados.
9. Listar pendências críticas, altas, médias e baixas.
10. Verificar se homologação está prevista e se produção continua bloqueada sem aprovação humana.
11. Entregar o checklist. Parar. Não enviar arquivos à Hostinger. Não alterar DNS. Não publicar.

## Padrões técnicos aplicáveis

- `standards/deployment.md`
- `standards/testing.md`
- `standards/security.md`
- `docs/architecture/project-isolation.md`

## Critérios de validação

- Build e testes oficiais executados.
- Artefato independente e íntegro.
- Sem conteúdo inventado.
- Pendências classificadas.
- Aprovação humana ainda pendente, salvo se o usuário já a tiver dado para aquela publicação específica.

## Restrições e erros a evitar

- Publicar porque o build passou.
- Tratar esta skill como autorização de deploy.
- Publicar os 16 projetos de uma vez sem aprovação individual.
- Incluir sourcemaps, `.env` ou arquivos internos no pacote público.
- Limpar ou sincronizar com exclusão a raiz da hospedagem, que contém os 15 congressos.
- Apagar `dist/` de outro projeto sem necessidade e sem autorização.
- Declarar homologação ou produção validadas sem inspeção.
