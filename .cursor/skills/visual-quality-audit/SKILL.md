---
name: visual-quality-audit
description: Audits Medassina visual quality, including identity consistency, composition, hierarchy, reference comparison, and inspection across widths. Use when reviewing a page, Hero, component appearance, or art direction before considering visual work complete. Does not approve publication and does not invent missing brand elements.
---

# Visual Quality Audit

## Objetivo

Auditar a qualidade visual de uma página ou componente, confrontando identidade, composição, hierarquia e acabamento em diferentes larguras.

## Situações de utilização

- Revisão de Hero, home, Anais ou componente visual.
- Comparação com identidade oficial e referências aprovadas.
- Verificação de regressão visual após mudança em `shared/` ou no tema do projeto.

## Pré-requisitos

1. Identificar o projeto e a identidade aplicável.
2. Ler `standards/visual-identity.md`, `standards/design-system.md` e `.cursor/rules/visual-excellence.mdc`.
3. Reunir logomarca, paleta oficial e conteúdo confirmado.
4. Abrir a página renderizada. Auditoria só por código não basta.

## Procedimento

1. Confirmar que a página usa a identidade do projeto certo.
2. Conferir logomarca íntegra, sem distorção.
3. Conferir paleta em `standards/design-system.md`. Cores complementares não podem ser apresentadas como originais.
4. Avaliar hierarquia: assunto principal, informação prioritária e ação.
5. Avaliar composição, alinhamento, ritmo, tipografia e imagens.
6. Verificar se a página parece projetada para aquele congresso, sem template genérico.
7. Inspecionar 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px.
8. Procurar overflow, corte, sobreposição, imagem deformada e perda de hierarquia.
9. Conferir estados de hover, foco, pendente e vazio.
10. Registrar capturas ou observações objetivas. Não declarar validação visual sem inspeção.
11. Classificar problemas e separar o que depende de aprovação de identidade.

## Padrões técnicos aplicáveis

- `standards/visual-identity.md`
- `standards/design-system.md`
- `.cursor/rules/visual-excellence.mdc`
- `.cursor/rules/responsive-design.mdc`
- `.cursor/rules/quality-assurance.mdc`

## Critérios de validação

- Identidade correta e consistente na página.
- Hierarquia compreensível.
- Sem aparência de template único da plataforma.
- Layout íntegro nas larguras inspecionadas.
- Conteúdo pendente visível como pendência, sem preenchimento fictício.

## Restrições e erros a evitar

- Aprovar visual sem abrir a página.
- Tratar o CONEM como padrão estético dos demais.
- Inventar tipografia ou direção de arte institucional.
- Ignorar mobile.
- Corrigir marca oficial durante a auditoria sem autorização.
