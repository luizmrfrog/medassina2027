# Medassina — Plataforma Digital

Este repositório contém a plataforma digital da Medassina: um site institucional e 15 sites de congressos médicos.

A toolchain de desenvolvimento com Node.js, npm e Vite já está implementada, assim como a infraestrutura compartilhada de estilos, componentes e utilitários. O CONEM possui landing page única, Anais à parte e identidade visual escura aprovada em 2026-12-28. Os outros 14 congressos e o site institucional ainda são stubs técnicos. Nenhum projeto está aprovado para publicação. Os dados da edição exibidos no CONEM são fictícios. A situação de cada projeto está em `docs/projetos.md`.

## Composição

A plataforma possui 16 experiências digitais:

- 1 site institucional da Medassina, em `site/medassina/`, publicado na raiz de `https://medassina.com.br/`.
- 15 sites de congressos, em `congressos/<slug>/`, publicados em rotas permanentes do mesmo domínio.

Os congressos são:

| Sigla | Nome oficial | Diretório | URL canônica |
|---|---|---|---|
| CONEM | Congresso Nordestino de Estudantes de Medicina | `congressos/conem/` | `https://medassina.com.br/conem/` |
| CMED | Congresso Mineiro de Estudantes de Medicina | `congressos/cmed/` | `https://medassina.com.br/cmed/` |
| CPMED | Congresso Paulista de Estudantes de Medicina | `congressos/cpmed/` | `https://medassina.com.br/cpmed/` |
| CGMED | Congresso Gaúcho de Estudantes de Medicina | `congressos/cgmed/` | `https://medassina.com.br/cgmed/` |
| CAMED | Congresso Amazonense de Estudantes de Medicina | `congressos/camed/` | `https://medassina.com.br/camed/` |
| CAPMED | Congresso Capixaba de Estudantes de Medicina | `congressos/capmed/` | `https://medassina.com.br/capmed/` |
| CBAMED | Congresso Baiano de Estudantes de Medicina | `congressos/cbamed/` | `https://medassina.com.br/cbamed/` |
| CBRMED | Congresso Brasiliense de Estudantes de Medicina | `congressos/cbrmed/` | `https://medassina.com.br/cbrmed/` |
| CCEMED | Congresso Cearense de Estudantes de Medicina | `congressos/ccemed/` | `https://medassina.com.br/ccemed/` |
| CCMED | Congresso Carioca de Estudantes de Medicina | `congressos/ccmed/` | `https://medassina.com.br/ccmed/` |
| COGMED | Congresso Goiano de Estudantes de Medicina | `congressos/cogmed/` | `https://medassina.com.br/cogmed/` |
| CPAMED | Congresso Paraense de Estudantes de Medicina | `congressos/cpamed/` | `https://medassina.com.br/cpamed/` |
| CPRMED | Congresso Paranaense de Estudantes de Medicina | `congressos/cprmed/` | `https://medassina.com.br/cprmed/` |
| CSCMED | Congresso Catarinense de Estudantes de Medicina | `congressos/cscmed/` | `https://medassina.com.br/cscmed/` |
| CTEM | Congresso Tocantinense das Escolas Médicas | `congressos/ctem/` | `https://medassina.com.br/ctem/` |

A forma canônica das páginas dos congressos usa HTTPS e barra final. A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

Não criar diretórios, páginas principais ou URLs por ano ou edição. Cada congresso é uma landing page na URL permanente. A única página adicional é Anais, por exemplo `https://medassina.com.br/conem/anais/`, que preserva o arquivo histórico para download das edições anteriores. Área do Congressista é somente um botão para o backend externo.

## Estrutura do monorepo

```text
MEDASSINA2027/
├── ENGINEERING.md
├── AGENTS.md
├── README.md
├── package.json
├── package-lock.json
├── scripts/
├── .gitignore
├── .cursor/
│   ├── rules/
│   ├── agents/
│   └── skills/
├── shared/
│   ├── components/
│   ├── styles/
│   ├── assets/
│   ├── content/
│   └── utilities/
├── standards/
├── site/
│   └── medassina/
├── congressos/
└── docs/
    ├── architecture/
    ├── archive/
    ├── decisions/
    ├── operations/
    ├── qa/
    ├── references/
    └── projetos.md
```

- `package.json`, `package-lock.json` e `scripts/` concentram a automação centralizada do monorepo.
- `shared/` concentra recursos reutilizáveis.
- `shared/content/legal/politicas.md` é a fonte oficial dos textos jurídicos apresentados pelo `LegalModal`.
- `shared/assets/logos/` guarda as logomarcas institucionais da Medassina.
- Cada congresso mantém suas logomarcas em `congressos/<slug>/assets/logos/`.
- `standards/` é a fonte oficial dos requisitos de cada domínio.
- `standards/design-system.md` é a fonte oficial das paletas institucionais e dos 15 congressos.
- `.cursor/rules/` contém instruções operacionais de execução.
- `.cursor/agents/` contém os sete agentes especializados.
- `.cursor/skills/` contém as onze skills de procedimento.

## Stack tecnológica

Os sites publicados utilizam:

- HTML5.
- CSS3.
- JavaScript moderno.

A arquitetura é estática. Não há backend próprio, banco de dados, Supabase ou sistema próprio de autenticação.

O desenvolvimento, os testes e a automação do monorepo utilizam Node.js, npm e Vite. Essas ferramentas não farão parte dos sites publicados. Não utilizar React, Vue, Next.js ou outros frameworks de interface.

A arquitetura de build, comandos e publicação está definida em `docs/architecture/static-architecture.md`.

A toolchain foi validada com Node.js v24.20.0, npm 11.19.0 e Vite 8.4.6. O Vite exige Node.js `^20.19.0 || >=22.12.0`.

## Desenvolvimento local

Pré-requisitos:

- Node.js `^20.19.0 || >=22.12.0`.
- npm.

A instalação das dependências deve ser feita na raiz do monorepo:

```bash
npm ci
```

Comandos de desenvolvimento:

```bash
npm run dev:medassina
npm run dev:conem
npm run dev:cmed
npm run dev:cpmed
npm run dev:cgmed
npm run dev:camed
npm run dev:capmed
npm run dev:cbamed
npm run dev:cbrmed
npm run dev:ccemed
npm run dev:ccmed
npm run dev:cogmed
npm run dev:cpamed
npm run dev:cprmed
npm run dev:cscmed
npm run dev:ctem
```

Comandos de build:

```bash
npm run build:medassina
npm run build:conem
npm run build:cmed
npm run build:cpmed
npm run build:cgmed
npm run build:camed
npm run build:capmed
npm run build:cbamed
npm run build:cbrmed
npm run build:ccemed
npm run build:ccmed
npm run build:cogmed
npm run build:cpamed
npm run build:cprmed
npm run build:cscmed
npm run build:ctem
npm run build:all
```

Comandos de teste de infraestrutura:

```bash
npm run test:medassina
npm run test:conem
npm run test:cmed
npm run test:cpmed
npm run test:cgmed
npm run test:camed
npm run test:capmed
npm run test:cbamed
npm run test:cbrmed
npm run test:ccemed
npm run test:ccmed
npm run test:cogmed
npm run test:cpamed
npm run test:cprmed
npm run test:cscmed
npm run test:ctem
npm run test:all
npm run test:shared
```

Capturas do piloto em dez larguras, com `npm run dev:conem` ativo e o Google Chrome instalado:

```bash
npm run screenshots:conem
```

O comando de desenvolvimento abre somente o projeto solicitado. O site institucional usa a porta `5173` e a raiz `/`. Os congressos usam as portas `5174` a `5188` e o caminho permanente `/<slug>/`.

Cada build gera somente a saída do projeto solicitado, em `dist/<projeto>/`. `build:all` processa os 16 projetos individualmente, sem misturar os diretórios de saída.

Os testes atuais validam a infraestrutura de build e os recursos compartilhados: estrutura do projeto, nome oficial, HTML gerado, arquivos citados nas páginas, incorporação de `shared/`, isolamento da saída, `LegalModal` e `PublicationCard`. Um build ou teste de infraestrutura bem-sucedido não aprova o site para publicação.

Não inventar comandos diferentes da configuração real do projeto.

Antes de alterar qualquer arquivo:

1. Identificar se a tarefa envolve o site institucional ou um congresso.
2. Consultar a hierarquia documental.
3. Verificar os padrões oficiais do domínio afetado.
4. Preservar identidades visuais e informações oficiais.

## Referências documentais

Hierarquia de autoridade:

1. Decisões explícitas do usuário.
2. `ENGINEERING.md`.
3. `standards/`.
4. `AGENTS.md`.
5. `.cursor/rules/`.
6. Documentação do projeto e `docs/architecture/`.
7. Documentação oficial das ferramentas.

Documentos principais:

- `ENGINEERING.md`: arquitetura geral.
- `docs/architecture/overview.md`: visão geral da arquitetura.
- `docs/architecture/monorepo-structure.md`: estrutura e organização do repositório.
- `docs/architecture/shared-resources.md`: arquitetura de recursos compartilhados.
- `docs/architecture/project-isolation.md`: independência e isolamento dos projetos.
- `docs/architecture/static-architecture.md`: arquitetura estática, build, testes e publicação.
- `AGENTS.md`: governança e procedimentos dos agentes.
- `standards/design-system.md`
- `standards/visual-identity.md`
- `standards/frontend-standards.md`
- `standards/accessibility.md`
- `standards/performance.md`
- `standards/seo.md`
- `standards/content-management.md`
- `standards/security.md`
- `standards/integrations.md`
- `standards/deployment.md`
- `standards/testing.md`
- `standards/browser-compatibility.md`
- `standards/responsive-design.md`
- `standards/animation-design.md`
- `docs/projetos.md`: nomes, situação e pendências.
- `docs/decisions/README.md`: índice de decisões.
- `docs/operations/README.md`: publicação, virada de edição e Anais.

As Cursor Rules estão em `.cursor/rules/` e orientam a aplicação desses padrões. Elas não substituem nem contradizem os documentos oficiais.

## Agentes e skills

Rules, Agents e Skills têm funções diferentes:

- Rules, em `.cursor/rules/`, são instruções curtas. Só `project-governance.mdc` é carregada sempre.
- Agents, em `.cursor/agents/`, são especialistas que o agente principal pode delegar.
- Skills, em `.cursor/skills/`, são procedimentos para tarefas específicas.

O Cursor identifica cada skill pelo `SKILL.md`, pelo `name` igual ao da pasta e pela `description`. A skill pode ser aplicada automaticamente quando a tarefa for pertinente, ou invocada pelo nome.

Agentes de implementação podem alterar arquivos no escopo autorizado. Agentes de auditoria trabalham em modo somente leitura: inspecionam, testam, recomendam e não modificam arquivos. O `architecture-reviewer` não altera decisões arquiteturais.

Nenhum agente publica em produção, executa deploy sem aprovação humana, inventa informação oficial, altera logomarca ou fotografia oficial sem autorização, substitui o documento jurídico oficial ou apaga arquivo importante sem autorização.

A tipografia institucional e a direção de arte institucional permanecem em aberto.

A lista dos agentes, das skills e dos limites de autoridade está em `AGENTS.md`. As instruções internas de cada arquivo em `.cursor/` não são duplicadas aqui.

## Testes e validação

Os critérios de teste estão em `standards/testing.md` e `standards/browser-compatibility.md`.

A matriz de navegadores deverá registrar navegador, versão, sistema operacional e dispositivo, e incluir:

- Chrome desktop.
- Edge desktop.
- Firefox desktop.
- Safari desktop.
- Safari iOS.
- Chrome iOS.
- Chrome Android.
- Samsung Internet Android.

Problemas críticos e altos impedem a publicação. Pendências médias exigem plano documentado e aceitação humana explícita.

A nota Lighthouse Mobile 90+ é meta de excelência. Os Core Web Vitals e a experiência real têm prioridade sobre uma pontuação isolada de laboratório.

Cada um dos 16 projetos deverá ser validado e aprovado individualmente.

## Publicação e hospedagem

A hospedagem inicial prevista é a Hostinger, com publicação de arquivos estáticos.

- O site institucional ocupa a raiz de `https://medassina.com.br/`.
- Cada congresso ocupa sua rota permanente canônica, com HTTPS e barra final.

Os requisitos estão em `standards/deployment.md` e o passo a passo em `docs/operations/publicacao-hostinger.md`. Nunca limpe a pasta raiz da hospedagem: ela contém os 15 congressos. A publicação em produção depende de aprovação humana explícita.

## Governança essencial

- Não inventar datas, locais, palestrantes, preços, hotéis, links ou informações institucionais.
- Não alterar logomarcas oficiais.
- Não substituir ou alterar fotografias oficiais ou fornecidas pelo usuário sem autorização.
- Imagens conceituais geradas por IA são permitidas apenas como apoio visual. Elas não podem ser apresentadas como registros reais de pessoas, palestrantes, locais ou acontecimentos.
- A logomarca institucional aprovada é `shared/assets/logos/LOGO_MEDASSINA.webp`.
- As quatro cores institucionais aprovadas são `#4E5A62`, `#48887B`, `#EC504A` e `#FFCC29`.
- A tipografia institucional permanece em aberto.
- A direção de arte institucional permanece em aberto.
- Não publicar informações não confirmadas.
- Aguardar aprovação humana antes de avançar etapas que a documentação reserva a essa aprovação.
