# Revisão documental, publicação e nomes oficiais

Data: 2026-12-28  
Status: Aprovado pelo usuário

## Problema

A auditoria dos documentos encontrou contradições, textos desatualizados, falta de procedimento de publicação e carga excessiva de regras no Cursor.

## Decisão

1. Os nomes oficiais dos 15 congressos são os de `docs/projetos.md`.
2. Existe um único `robots.txt` e um único `.htaccess`, ambos na raiz do domínio e mantidos em `site/medassina/`.
3. O endereço oficial usa HTTPS, sem `www` e com barra final.
4. O e-mail de privacidade com domínio de terceiro foi removido. O contato é `adm@medassina.com.br`.
5. O usuário autorizou a correção de todo o conteúdo de `politicas.md`. A autorização vale para esta revisão.
6. O botão da Área do Congressista é exceção à regra que proíbe botão sem destino. Ele fica visível, com `aria-disabled="true"` e nome acessível que informa a pendência.
7. São cinco os estados de ingresso: `coming-soon`, `available`, `last-batch`, `sold-out` e `closed`.
8. Menu principal quebrado é problema crítico.
9. O processo do Design System é o de sete etapas da seção 20 do padrão.
10. Responsividade e animação passam a ter padrão próprio em `standards/`.
11. A proposta do site-base foi arquivada.
12. Somente a regra `project-governance.mdc` é carregada sempre. As demais dependem do arquivo ou da tarefa.
13. O GitHub Actions executa os testes em pull requests e na `main`. Ele não publica.

## Alternativas consideradas

- Um `robots.txt` por congresso: descartado, porque buscadores só leem o da raiz do domínio.
- Manter duas versões do processo do Design System: descartado, por criar instruções conflitantes.

## Consequências

- Mudança de situação ou autorização de um projeto é registrada em `docs/projetos.md`.
- O build copia somente arquivos citados nas páginas.
- Dados fictícios continuam no CONEM até o usuário enviar os oficiais.

## Em aberto

- Isolamento entre os sites no navegador, incluindo Content-Security-Policy.
- Cores do CONEM e nomes das variáveis de cor.
