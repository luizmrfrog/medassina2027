# Área do Congressista como botão

Data: 2026-12-27  
Status: Aprovado pelo usuário

## Contexto

A Área do Congressista é um serviço externo de backend. O usuário determinou que o site do congresso deve apresentar somente o botão e que os links oficiais ainda serão enviados.

## Decisão

1. Área do Congressista não é seção da landing page e não é página HTML.
2. Na navegação e no rodapé, ela permanece somente como botão.
3. Não criar pasta, URL própria ou âncora `#area-do-congressista`.
4. Enquanto o link oficial não for enviado, o botão permanece visível e sem destino.
5. Não inventar URL.
6. Quando o link oficial for enviado, o botão passa a direcionar ao serviço externo correspondente.

## Documentos atualizados

A decisão foi registrada em `ENGINEERING.md`, `AGENTS.md`, `standards/`, `.cursor/rules/`, skills, agentes e documentos de arquitetura.

## Limite

Esta decisão não autoriza inventar links, implementar autenticação própria, alterar os outros 14 congressos, publicar ou fazer deploy.
