# Design System CONEM — adaptado ao monorepo Medassina

Este arquivo registra o design system enviado para o CONEM e as adaptações obrigatórias aos documentos do projeto.

O visual de marca (navy, petróleo, dourado, flame, Montserrat, Inter, vidro, brilhos) é a identidade oficial do site CONEM, aprovada pelo usuário em 2026-12-28. A arquitetura, a navegação, os componentes compartilhados e as regras de conteúdo seguem `ENGINEERING.md`, `standards/` e `AGENTS.md`.

## Onde está

- Estilos: `congressos/conem/design-system/styles/`
- Scripts locais: `congressos/conem/design-system/js/`
- Fontes: `congressos/conem/assets/fonts/`
- Logos do protótipo: `congressos/conem/assets/img/`

O site institucional e os outros 14 congressos não herdam este visual.

## Adaptações feitas

1. Não há um segundo projeto Vite. O CONEM continua no monorepo, com `npm run dev:conem`.
2. Lucide e `@fontsource` não foram adicionados como dependências. Os ícones são SVG locais e as fontes estão em WOFF2.
3. A navegação oficial permanece: Visão, Local, Minicursos, Científico, Anais, Área do Congressista, Ingresso.
4. Cada congresso continua sendo uma landing page. A única página adicional é Anais.
5. O contador fica no Hero, imediatamente abaixo da navegação.
6. A seção de hotel permanece obrigatória.
7. A Área do Congressista é somente um botão, sem URL inventada.
8. Os documentos legais usam o `LegalModal` compartilhado e `shared/content/legal/politicas.md`.
9. Contraste, tamanho mínimo de texto, foco visível e `prefers-reduced-motion` foram ajustados para WCAG 2.2 AA.
10. A paleta oficial da interface CONEM está em `standards/design-system.md` §6.1.1 e implementada em `tokens.css`.

## Componentes compartilhados preservados

- Contador: `shared/components/countdown/`
- LegalModal: `shared/components/legal-modal/`
- PublicationCard: `shared/components/publication-card/`
- Ticket status: `shared/components/ticket-status/`
- Botão da Área do Congressista: `mountCongressistaCta`

## Conteúdo ainda pendente

Datas, local, hotel, lote e valores visíveis no CONEM continuam de validação até o usuário enviar os dados oficiais. Não devem ser publicados como informações oficiais.

WhatsApp vigente: `+55 (62) 98190-1910`.  
MEDGRUPO está confirmado como Patrocinador Master.
