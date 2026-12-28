---
name: build-hero-section
description: Builds a high-impact Hero section for a Medassina congress or, when applicable, the institutional site, covering hierarchy, composition, responsiveness, and performance. Use when creating or refining a Hero, first viewport, headline, key visual, or primary call to action. Congress Heroes must reserve space for the countdown below navigation.
---

# Build Hero Section

## Objetivo

Criar uma seção Hero com hierarquia clara, composição intencional, adaptação responsiva e carregamento eficiente, respeitando a identidade do projeto.

## Situações de utilização

- Hero da página principal de um congresso.
- Primeira dobra da página de Anais quando ela exigir abertura visual própria.
- Refino de título, imagem principal, chamadas para ação ou integração do contador.

O Hero institucional não recebe automaticamente o contador nem o módulo de hotel.

## Pré-requisitos

1. Identificar o projeto e se a etapa autoriza direção de arte.
2. Ler `standards/design-system.md`, `standards/visual-identity.md`, `standards/performance.md` e `.cursor/rules/visual-excellence.mdc`.
3. Reunir somente conteúdo confirmado: nome, edição, data, local e chamadas reais.
4. Identificar a imagem LCP, se houver.
5. Para congressos, confirmar data e fuso oficiais antes de ligar o contador. Sem data oficial, não inventar contagem.

## Procedimento

1. Definir a mensagem principal e a ação prioritária antes de escolher efeitos visuais.
2. Compor o Hero com identidade do projeto. Não existe um modelo visual único obrigatório.
3. Em congressos, posicionar a navegação e, imediatamente abaixo, o contador no Hero expandido. Não colocar o contador dentro da barra de navegação como padrão.
4. Seguir `implement-countdown` para o comportamento do contador.
5. Garantir um `h1` visível e legível. Não esconder o conteúdo principal atrás de animação.
6. Tratar a imagem principal como LCP: dimensão adequada, sem lazy loading se for o LCP, `width` e `height` definidos.
7. Adaptar enquadramento e tipografia para mobile, tablet e desktop. Evitar título cortado.
8. Manter chamadas para ação acessíveis por teclado e com área de toque adequada.
9. Respeitar `prefers-reduced-motion`: o conteúdo permanece disponível sem movimento decorativo.
10. Validar contraste do texto sobre imagem ou fundo.
11. Inspecionar o Hero em 320, 375, 768, 1024 e 1440 px, no mínimo.

## Padrões técnicos aplicáveis

- `standards/design-system.md` seções de Hero e contador.
- `standards/performance.md` para LCP e imagens.
- `standards/accessibility.md` para contraste, foco e texto alternativo.
- `.cursor/rules/responsive-design.mdc` e `.cursor/rules/animation-design.mdc`.

## Critérios de validação

- Hierarquia imediata: onde estou, o que é o evento, qual ação tomar.
- Contador de congresso visível abaixo da navegação, com dados oficiais ou estado pendente honesto.
- Sem overflow horizontal.
- LCP identificado e imagem principal não atrasada por lazy loading indevido.
- Hero utilizável com teclado e com movimento reduzido.

## Restrições e erros a evitar

- Hero genérico de template, igual para todos os congressos.
- Data fictícia no contador.
- Texto essencial apenas dentro de imagem.
- Animação que atrase leitura ou provoque CLS.
- Usar fotografia oficial alterada sem autorização.
- Aplicar paleta institucional no Hero de um congresso, ou o inverso.
