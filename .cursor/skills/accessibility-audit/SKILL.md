---
name: accessibility-audit
description: Audits a Medassina page or component against WCAG 2.2 AA, covering semantics, keyboard, focus, contrast, names, forms, dialogs, motion, and screen-reader readiness. Use when reviewing accessibility, LegalModal, navigation, countdown, Anais downloads, or before claiming a page is accessible. Never marks an audit passed without executed checks.
---

# Accessibility Audit

## Objetivo

Auditar acessibilidade com referência WCAG 2.2 AA e registrar evidências, falhas e itens não testados.

## Situações de utilização

- Revisão de página, menu, Hero, contador, `LegalModal`, `PublicationCard` ou formulário.
- Verificação após mudança compartilhada.
- Preparação de checklist de qualidade, sem substituir aprovação humana.

## Pré-requisitos

1. Ler `standards/accessibility.md` e `.cursor/rules/accessibility.mdc`.
2. Identificar componentes interativos da página.
3. Ter a página renderizada. Análise só de código é insuficiente para concluir a auditoria.

## Procedimento

1. Conferir `lang`, landmarks, `h1` único e hierarquia de títulos.
2. Percorrer a página só com teclado: skip link, menu, links, botões, modal, downloads.
3. Verificar foco visível e se o foco não fica oculto por cabeçalho fixo.
4. Abrir e fechar `LegalModal` com teclado; Escape deve fechar e devolver o foco.
5. Conferir nomes acessíveis, `alt` e labels. Placeholder não substitui rótulo.
6. Medir contraste das combinações reais de texto e fundo.
7. Verificar que erro, estado e informação não dependem só de cor.
8. Ampliar a 200% e checar reflow.
9. Ativar redução de movimento e confirmar que o conteúdo continua utilizável.
10. Executar ferramenta automatizada disponível, como Lighthouse ou axe, se o ambiente permitir.
11. Testar leitor de tela quando houver VoiceOver, NVDA ou TalkBack. Se não houver, registrar como não testado.
12. Na página de Anais, verificar leitura, teclado e download da edição vigente e do histórico.
13. Classificar falhas. Crítico e alto bloqueiam publicação.

## Padrões técnicos aplicáveis

- `standards/accessibility.md`
- `standards/design-system.md` para contraste das paletas
- `.cursor/rules/accessibility.mdc`
- `.cursor/rules/animation-design.mdc`

## Critérios de validação

- Teclado completa os fluxos principais.
- Foco visível.
- Contraste AA nas combinações usadas.
- Modal e navegação com nomes e estados corretos.
- Relatório distingue teste executado de teste não executado.

## Restrições e erros a evitar

- Declarar WCAG AA só porque o Lighthouse passou.
- Remover foco visível.
- Ignorar Anais ou o modal jurídico.
- Inventar resultado de leitor de tela.
- Tratar paleta oficial como automaticamente acessível.
