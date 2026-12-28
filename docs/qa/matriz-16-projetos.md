# Matriz de qualidade dos 16 projetos

Atualizada em: 2026-12-28

Registra o resultado das verificações exigidas por `standards/testing.md`. Situação, autorização e pendências de cada projeto ficam em `docs/projetos.md`. A aprovação de um projeto não vale para outro.

| Projeto | Testes de infraestrutura | Funcional | Visual | Responsivo | Navegadores | Acessibilidade | Performance | SEO | Segurança | Integrações | Regressão | Conteúdo | Commit publicado | Data do deploy | Aprovação final |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Medassina | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CONEM | Aprovado | Não testado | Pendente de validação manual | Pendente de validação manual | Não testado | Pendente de validação manual | Pendente de validação manual | Não testado | Não testado | Não testado | Não testado | Testado com problemas | Nenhum | Não publicado | Não aprovado |
| CMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CPMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CGMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CAMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CAPMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CBAMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CBRMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CCEMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CCMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| COGMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CPAMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CPRMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CSCMED | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |
| CTEM | Aprovado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Não testado | Nenhum | Não publicado | Não aprovado |

## Valores permitidos

- Testado e aprovado. A forma curta "Aprovado" vale somente para a coluna de infraestrutura.
- Testado com problemas.
- Não testado.
- Pendente de validação manual.

Todo resultado diferente de "Não testado" exige uma linha de evidência abaixo.

## Evidências

| Data | Projeto | Verificação | Resultado | Evidência |
|---|---|---|---|---|
| 2026-12-28 | Todos | Infraestrutura | Aprovado | `npm run test:shared` e `npm run test:all` |
| 2026-12-28 | CONEM | Responsivo | Pendente de validação manual | `npm run screenshots:conem`: sem rolagem horizontal na landing e em Anais, em 10 larguras. Falta inspeção visual |
| Sem data registrada | CONEM | Visual, acessibilidade e performance | Pendente de validação manual | Capturas e relatórios Lighthouse em `docs/qa/conem-piloto/`, anteriores às últimas mudanças |
| 2026-12-28 | CONEM | Conteúdo | Testado com problemas | Dados fictícios da edição ainda visíveis |

## Navegadores

Ao testar, registrar navegador, versão, sistema operacional e dispositivo, conforme `standards/browser-compatibility.md`.
