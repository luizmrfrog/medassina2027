# Infraestrutura compartilhada do monorepo

Data: 2026-12-27  
Status: Implementado para validação  
Atualização: desde 2026-12-28, o build copia somente os assets citados nas páginas

## Contexto

A toolchain com Vite, Node.js e npm foi aprovada. A etapa seguinte autorizada foi a implementação dos recursos compartilhados, antes das páginas completas dos congressos.

## Decisões técnicas

1. Os assets institucionais permanecem em `shared/assets/logos/`. O build do site institucional copia esses arquivos para `dist/medassina/assets/shared/`. Os congressos não recebem automaticamente a logomarca institucional.
2. Os tokens em `shared/styles/tokens/core.css` são técnicos. Não definem tipografia oficial nem direção de arte.
3. As quatro cores institucionais aprovadas ficam em `shared/styles/tokens/medassina.css` e não são aplicadas aos congressos.
4. O `LegalModal` lê exclusivamente `shared/content/legal/politicas.md` e incorpora o conteúdo no JavaScript publicado.
5. O `PublicationCard` não inventa título, ano, capa ou link. Sem dados oficiais, apresenta o estado pendente.
6. Os stubs técnicos consomem os recursos compartilhados apenas para validação. Eles não representam páginas oficiais.

## Limite

Esta implementação não autoriza o desenvolvimento das páginas completas, a direção de arte do CONEM, conteúdo oficial, publicação na Hostinger ou deploy em produção.
