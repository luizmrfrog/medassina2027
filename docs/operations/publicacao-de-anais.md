# Publicação de Anais

Aplica a seção 10 de `standards/content-management.md`. A URL é sempre `/<slug>/anais/`.

1. Receba do usuário o PDF final, a capa, o título, a edição, o ano e os dados bibliográficos. Não invente ISSN, ISBN ou DOI.
2. Abra o PDF e confira se é a edição correta, se está completo e se não expõe dados pessoais indevidos.
3. Salve em `congressos/<slug>/assets/publications/`, com nome descritivo e ano no nome do arquivo:
   - PDF em `files/`, por exemplo `anais-conem-2027.pdf`.
   - Capa em `covers/`, em WebP, por exemplo `anais-conem-2027.webp`.
4. Nunca sobrescreva um arquivo de outra edição. Uma correção recebe novo nome, por exemplo `anais-conem-2027-v2.pdf`.
5. Mova a edição anterior para o histórico e coloque a nova em destaque, usando `PublicationCard`.
6. Rode `npm run test:<slug>`. O build copia somente arquivos citados na página.
7. Teste o download por teclado e no celular.
8. Publique e confira também os downloads antigos.

O GitHub recusa arquivos acima de 100 MB. Se um PDF se aproximar disso, peça uma versão menor ou defina outro armazenamento com o usuário.
