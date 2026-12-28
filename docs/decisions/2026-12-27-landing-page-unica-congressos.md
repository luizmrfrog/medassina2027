# Landing page única dos congressos

Data: 2026-12-27  
Status: Aprovado pelo usuário

## Contexto

A documentação e o piloto do CONEM haviam tratado Visão, Local, Minicursos, Científico, Área do Congressista e Ingresso como páginas permanentes separadas. O usuário determinou que cada congresso é uma landing page e que somente Anais precisa de página própria.

## Decisão

1. Cada congresso possui uma landing page em um único `index.html`, na URL permanente com HTTPS e barra final.
2. Visão, Local, Minicursos, Científico, Hotel e Ingresso são seções dessa landing page.
3. A navegação desses itens aponta para âncoras da própria landing, por exemplo `https://medassina.com.br/conem/#local`.
4. A única página HTML adicional de cada congresso é Anais, com `anais/index.html` e URL permanente, por exemplo `https://medassina.com.br/conem/anais/`.
5. Não criar páginas, pastas ou URLs separadas para Local, Hotel, Minicursos, Científico, Visão, Área do Congressista ou Ingresso.
6. Anais continua sem URL por ano e preserva o histórico de publicações para download.
7. Decisão posterior do mesmo dia: Área do Congressista é backend e permanece somente como botão. Ver `docs/decisions/2026-12-27-area-do-congressista-botao.md`.

## Documentos atualizados

A decisão foi registrada em `ENGINEERING.md`, `AGENTS.md`, `standards/`, `.cursor/rules/`, skills, agentes e documentos de arquitetura.

## Limite

Esta decisão corrige a arquitetura. A autorização posterior de 2026-12-27 permitiu alinhar o CONEM à landing única. Ela não autoriza a alteração dos outros 14 congressos, publicação ou deploy.
