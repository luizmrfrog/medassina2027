# Página institucional

Roteiro para `site/medassina/`. O desenvolvimento só começa quando `docs/projetos.md` indicar autorização.

## Depende do usuário

- [ ] Tipografia e direção de arte.
- [ ] Textos sobre a empresa, atuação e serviços.
- [ ] Contatos e redes oficiais.
- [ ] Quais congressos aparecem e o que mostrar dos que ainda não têm site.

## Execução

1. Use a logomarca e as quatro cores de `standards/design-system.md`. Não use paleta de congresso.
2. Apresente a empresa antes do portfólio.
3. Liste os 15 congressos com o nome oficial de `docs/projetos.md`. Só crie link para os que estiverem publicados.
4. Não inclua contador, hotel ou outros módulos de congresso.
5. Mantenha `.htaccess`, `robots.txt`, `sitemap.xml` e `404.html`, que servem à plataforma inteira.
6. Teste com `npm run test:medassina` e publique conforme `publicacao-hostinger.md`.
