# Registro dos 16 projetos

Atualizado em: 2026-12-28

Fonte única de nome oficial, situação, autorização e pendências de cada projeto. Os outros documentos devem apontar para cá em vez de repetir esses dados. Os nomes também estão em `scripts/projects.mjs`, e os testes conferem se cada site usa o nome oficial.

| Sigla | Nome oficial | Diretório | URL canônica | Situação | Desenvolvimento autorizado | Pendências |
|---|---|---|---|---|---|---|
| Medassina | Medassina | `site/medassina/` | `https://medassina.com.br/` | Stub técnico | Não | Página institucional, tipografia e direção de arte |
| CONEM | Congresso Nordestino de Estudantes de Medicina | `congressos/conem/` | `https://medassina.com.br/conem/` | Piloto em desenvolvimento | Sim | Dados oficiais da edição, link da Área do Congressista, link de inscrição, contraste AA |
| CMED | Congresso Mineiro de Estudantes de Medicina | `congressos/cmed/` | `https://medassina.com.br/cmed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CPMED | Congresso Paulista de Estudantes de Medicina | `congressos/cpmed/` | `https://medassina.com.br/cpmed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CGMED | Congresso Gaúcho de Estudantes de Medicina | `congressos/cgmed/` | `https://medassina.com.br/cgmed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CAMED | Congresso Amazonense de Estudantes de Medicina | `congressos/camed/` | `https://medassina.com.br/camed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CAPMED | Congresso Capixaba de Estudantes de Medicina | `congressos/capmed/` | `https://medassina.com.br/capmed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CBAMED | Congresso Baiano de Estudantes de Medicina | `congressos/cbamed/` | `https://medassina.com.br/cbamed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CBRMED | Congresso Brasiliense de Estudantes de Medicina | `congressos/cbrmed/` | `https://medassina.com.br/cbrmed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CCEMED | Congresso Cearense de Estudantes de Medicina | `congressos/ccemed/` | `https://medassina.com.br/ccemed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CCMED | Congresso Carioca de Estudantes de Medicina | `congressos/ccmed/` | `https://medassina.com.br/ccmed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| COGMED | Congresso Goiano de Estudantes de Medicina | `congressos/cogmed/` | `https://medassina.com.br/cogmed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CPAMED | Congresso Paraense de Estudantes de Medicina | `congressos/cpamed/` | `https://medassina.com.br/cpamed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CPRMED | Congresso Paranaense de Estudantes de Medicina | `congressos/cprmed/` | `https://medassina.com.br/cprmed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CSCMED | Congresso Catarinense de Estudantes de Medicina | `congressos/cscmed/` | `https://medassina.com.br/cscmed/` | Stub técnico | Não | Landing, Anais e dados oficiais |
| CTEM | Congresso Tocantinense das Escolas Médicas | `congressos/ctem/` | `https://medassina.com.br/ctem/` | Stub técnico | Não | Landing, Anais e dados oficiais |

Nenhum projeto está publicado nem aprovado para publicação.

## Significado das colunas

- **Situação:** stub técnico, piloto em desenvolvimento, em homologação, publicado ou evento encerrado.
- **Desenvolvimento autorizado:** é a "etapa vigente" citada por agentes e skills. "Não" significa que o projeto permanece como stub até autorização explícita do usuário.

## Dados fictícios

Data, local, preço, lote, percentual vendido, hotel e cupom exibidos no CONEM são fictícios. O usuário enviará os dados reais de cada congresso. Enquanto `prototype: true` estiver em `congressos/conem/config/congress.js`, o CONEM não pode ser publicado.

## Atualização

Altere este registro na mesma tarefa que mudar a situação de um projeto. Resultados de teste ficam em `docs/qa/matriz-16-projetos.md`.
