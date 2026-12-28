---
name: create-responsive-component
description: Develops a reusable, responsive, and accessible Medassina UI component with semantic HTML, project-level theming, and no hardcoded congress identity. Use when creating or changing buttons, cards, navigation, dialogs, forms, accordions, or shared modules in shared/ or a single project.
---

# Create Responsive Component

## Objetivo

Desenvolver um componente responsivo, acessível e reutilizável, com comportamento estável e aparência configurável pelo projeto consumidor.

## Situações de utilização

- Novo componente compartilhado em `shared/components/`.
- Componente local de um congresso ou do institucional.
- Adaptação de um componente existente a novas larguras ou estados.

Antes de criar, verificar se já existe solução em `shared/`.

## Pré-requisitos

1. Confirmar se o componente deve ser compartilhado ou local.
2. Ler `docs/architecture/shared-resources.md`, `standards/frontend-standards.md`, `standards/accessibility.md` e `standards/design-system.md`.
3. Identificar estados: padrão, hover, foco, ativo, desabilitado, vazio, pendente e erro.
4. Confirmar que o componente não precisa de dados oficiais ainda inexistentes.

## Procedimento

1. Definir responsabilidade única e API de uso.
2. Separar estrutura, estilo, comportamento e conteúdo.
3. Usar HTML nativo: `button` para ação, `a` para navegação, `dialog` para modal quando couber.
4. Consumir tokens semânticos. Não gravar hex de um congresso no componente compartilhado.
5. Implementar mobile-first com Flexbox, Grid, `clamp()` e media queries só quando o conteúdo exigir.
6. Garantir foco visível, nome acessível e operação por teclado.
7. Respeitar `prefers-reduced-motion` sem zerar todo feedback funcional.
8. Evitar overflow horizontal da página. Tabelas complexas podem rolar localmente.
9. Se o componente for compartilhado, não incluir conteúdo de um congresso.
10. Testar o componente isolado e nas páginas consumidoras.
11. Se alterar `shared/`, executar `npm run test:shared` e os testes dos projetos afetados.

## Padrões técnicos aplicáveis

- `standards/frontend-standards.md`
- `standards/accessibility.md`
- `standards/design-system.md`
- `.cursor/rules/frontend-architecture.mdc`
- `.cursor/rules/responsive-design.mdc`
- Larguras de inspeção: 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 px.

## Critérios de validação

- Funciona em mobile e desktop sem perda de informação essencial.
- Teclado e foco visível.
- Sem dependência de hover exclusivo.
- Aparência adaptável por tokens do projeto.
- Sem regressão nos consumidores, quando compartilhado.

## Restrições e erros a evitar

- Duplicar um componente já existente em `shared/`.
- Impor a mesma aparência a todos os congressos.
- Usar `div` clicável no lugar de botão ou link.
- Remover outline de foco sem substituto.
- Inventar conteúdo para demonstrar o componente.
- Introduzir framework de interface ou biblioteca pesada sem aprovação.
