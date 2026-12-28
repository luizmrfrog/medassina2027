# Vite como ferramenta oficial de desenvolvimento e build

Data: 2026-12-27  
Status: Aprovado pelo responsável do projeto

## Contexto

A arquitetura estática já havia aprovado Node.js e npm como ferramentas de desenvolvimento. Faltava escolher a ferramenta de build e implementar a toolchain do monorepo.

## Decisão

1. O Vite é a ferramenta oficial de desenvolvimento e build do monorepo Medassina.
2. Não adotar React, Vue, Next.js ou outros frameworks de interface.
3. A stack publicada permanece HTML5, CSS3 e JavaScript moderno.
4. O Vite é dependência centralizada na raiz. Não há instalação duplicada em cada congresso.
5. Cada projeto possui `vite.config.js` próprio, com caminho permanente de publicação.
6. O site institucional usa `base: '/'`. Cada congresso usa `base: '/<slug>/'`.
7. Os recursos de `shared/` podem ser importados no desenvolvimento e devem ser incorporados ao resultado publicado.
8. Cada build gera saída independente em `dist/<projeto>/`.

## Versões validadas nesta implementação

- Node.js: v24.20.0
- npm: 11.19.0
- Vite: 8.4.6

## Limite

Esta decisão autoriza a implementação da toolchain. Não autoriza o desenvolvimento das páginas completas, a identidade visual dos congressos, conteúdo fictício, backend, deploy automático ou publicação na Hostinger.
