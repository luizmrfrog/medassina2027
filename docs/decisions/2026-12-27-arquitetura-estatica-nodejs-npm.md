# Arquitetura estática, Node.js e npm

Data: 2026-12-27  
Status: Aprovado pelo responsável do projeto

## Contexto

A plataforma Medassina é um monorepo estático com 1 site institucional e 15 sites de congressos. A documentação anterior tratava o processo de build como possibilidade futura e não nomeava as ferramentas de desenvolvimento.

## Decisão

1. A stack dos sites publicados permanece HTML5, CSS3 e JavaScript moderno.
2. Node.js e npm passam a ser as ferramentas aprovadas de desenvolvimento, testes e automação do monorepo.
3. Node.js e npm não farão parte do resultado publicado e não transformarão a Hostinger em servidor de aplicação.
4. A automação será centralizada, com comandos npm independentes por projeto, conforme `docs/architecture/static-architecture.md`.
5. O `package.json` da raiz e o diretório `scripts/` ficam previstos na estrutura do monorepo.
6. `scripts/` concentra a automação. `shared/scripts/` permanece reservado a comportamentos frontend reutilizáveis.
7. A ferramenta oficial de desenvolvimento e build é o Vite, sem framework de interface.

## Limite

A atualização documental foi seguida da implementação técnica autorizada da toolchain. Essa implementação não autoriza o desenvolvimento das páginas completas, a publicação na Hostinger nem a adoção de frameworks de interface.
