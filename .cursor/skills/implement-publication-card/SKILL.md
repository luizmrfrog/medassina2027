---
name: implement-publication-card
description: Implements or integrates the shared Medassina PublicationCard for congress Anais, using official bibliographic data and files under congressos/slug/assets/publications. Use when building the Anais page, listing current or historical proceedings, or handling missing covers and downloads. Never invents titles, years, covers, or file links.
---

# Implement Publication Card

## Objetivo

Integrar o `PublicationCard` compartilhado na página permanente de Anais, com dados bibliográficos oficiais e downloads reais.

## Situações de utilização

- Montagem da edição vigente e do arquivo histórico.
- Estado pendente quando a publicação ainda não foi fornecida.
- Correção de capa, metadados ou link de download.
- Revisão de acessibilidade do card e do download.

## Pré-requisitos

1. Ler `shared/components/publication-card/publication-card.js` e `publication-data.js`.
2. Ler `standards/design-system.md` seção da página de Anais e `docs/architecture/monorepo-structure.md` seção de publicações.
3. Confirmar o congresso. Arquivos de um evento não se misturam com os de outro.
4. Localizar arquivos oficiais em `congressos/<slug>/assets/publications/covers/` e `congressos/<slug>/assets/publications/files/`.
5. Sem material oficial, usar o estado pendente. Não inventar dados.

## Procedimento

1. Reutilizar `createPublicationCard` ou `mountPublicationCard`. Não criar um card paralelo com dados fixos no componente compartilhado.
2. Manter dados editoriais fora do componente. `content/annals/` pode organizar esses dados no projeto, sem substituir `assets/publications/`.
3. Passar somente campos oficiais: `coverSrc`, `coverAlt`, `title`, `year`, `volume`, `issue`, `description`, `fileHref`, `fileFormat`, `isCurrent`.
4. Se não houver dado oficial, o card deve exibir `Publicação ainda não disponível.`
5. Se houver publicação sem arquivo, não criar botão de download funcional. Usar `Arquivo de download ainda não disponível.`
6. Destacar a edição vigente e listar o histórico na mesma página `/<slug>/anais/`. Não criar URL por ano.
7. Capa informativa precisa de texto alternativo fiel. Download precisa de nome acessível.
8. Resolver URLs com a base do projeto. No publicado, o arquivo deve existir dentro de `dist/<slug>/`.
9. Adaptar a aparência à identidade do congresso, sem gravar essa identidade no componente compartilhado.
10. Testar card pendente, card completo, arquivo ausente, teclado e viewport mobile.

API atual:

- `mountPublicationCard(container, publication)`
- `createPublicationCard(publication)`
- `hasOfficialPublicationData(publication)`
- Mensagens: `PUBLICATION_PENDING_MESSAGE`, `PUBLICATION_FILE_UNAVAILABLE_MESSAGE`

## Padrões técnicos aplicáveis

- `standards/design-system.md` página de Anais e `PublicationCard`.
- `standards/frontend-standards.md` seção 10.3.
- `standards/content-management.md`.
- `docs/architecture/shared-resources.md`.

## Critérios de validação

- Nenhum título, ano, capa ou link inventado.
- Download só aparece quando o arquivo existe.
- Histórico permanece na página permanente de Anais.
- Card utilizável por teclado.
- Projeto publicado contém os arquivos usados e não depende de `shared/`.

## Restrições e erros a evitar

- Copiar Anais de outro congresso.
- Apresentar edição encerrada como vigente.
- Criar `/conem/anais/2025/` ou pasta anual.
- Botão de download apontando para arquivo inexistente.
- Esconder o histórico para simplificar o layout mobile.
