---
name: implement-legal-modal
description: Implements or integrates the shared Medassina LegalModal using the official legal source shared/content/legal/politicas.md without rewriting legal text. Use when adding the footer policies trigger, wiring the modal on a congress or institutional page, or reviewing dialog accessibility for privacy, cancellation, and data-protection content.
---

# Implement Legal Modal

## Objetivo

Integrar o `LegalModal` compartilhado para apresentar o documento jurídico oficial, com comportamento acessível e aparência adaptável ao projeto.

## Situações de utilização

- Inclusão do modal no rodapé de um congresso.
- Uso institucional, quando aplicável.
- Correção de abertura, foco, fechamento ou renderização do texto.
- Revisão após mudança visual do projeto.

## Pré-requisitos

1. Ler `shared/components/legal-modal/legal-modal.js`, `shared/components/dialog/dialog.js` e `docs/architecture/shared-resources.md`.
2. Confirmar que a fonte continua sendo `shared/content/legal/politicas.md`.
3. Não editar o documento jurídico. Qualquer alteração de texto exige aprovação humana explícita.
4. Ler `standards/frontend-standards.md` seção 10.4 e `standards/accessibility.md`.

## Procedimento

1. Reutilizar o componente existente. Não criar um segundo modal jurídico.
2. No rodapé, usar um `button` ou controle equivalente com o texto visível: `Políticas, privacidade, proteção de dados e cancelamento`.
3. Marcar o acionamento com `data-legal-modal-trigger`, ou chamar `createLegalModal({ trigger })`.
4. Importar `mountLegalModal` de `@shared/components/legal-modal/legal-modal.js`.
5. Garantir que o build incorpore o markdown via `?raw`. A página publicada não pode buscar `shared/` em tempo de execução.
6. Preservar o conteúdo integral. Não resumir, corrigir estilo jurídico nem traduzir.
7. Manter a hierarquia: o `h1` da página permanece único; o modal desloca títulos do markdown.
8. Verificar diálogo nativo, `showModal()`, Escape, botão Fechar, clique no backdrop, prisão de foco, bloqueio de rolagem e retorno de foco ao acionador.
9. Adaptar apenas a aparência por tokens do projeto.
10. Testar teclado, mobile e leitura do documento, inclusive tabelas.

Implementação atual de referência:

- Trigger label e título: `Políticas, privacidade, proteção de dados e cancelamento`
- Fonte: `politicas.md?raw`
- API: `mountLegalModal()`, `createLegalModal()`, `getLegalMarkdown()`

## Padrões técnicos aplicáveis

- `standards/design-system.md` seção 11.
- `standards/frontend-standards.md` seção 10.4.
- `docs/architecture/shared-resources.md` seção LegalModal.
- `shared/content/legal/politicas.md` como única fonte.

## Critérios de validação

- O texto renderizado corresponde ao documento oficial.
- O rodapé usa o texto de acionamento aprovado.
- Abre sem recarregar a página.
- Fecha por Escape e pelo controle visível.
- Foco entra no diálogo e volta ao acionador.
- Funciona em viewport estreita.
- O congresso publicado não depende do caminho `shared/`.

## Restrições e erros a evitar

- Reescrever, resumir ou “melhorar” o texto jurídico.
- Duplicar `politicas.md` em cada congresso.
- Usar `innerHTML` com conteúdo externo não sanitizado; o markdown oficial já é a fonte controlada.
- Impedir fechamento por teclado.
- Tratar o modal como página substituta da política, sem o conteúdo completo.
