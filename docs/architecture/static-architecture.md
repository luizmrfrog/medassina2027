# STATIC ARCHITECTURE
## Arquitetura Estática da Plataforma Medassina

**Versão:** 1.4  
**Status:** Aprovado  
**Localização:** `docs/architecture/static-architecture.md`  
**Escopo:** Site institucional Medassina + 15 sites de congressos  
**Revisão:** 2026-12-27 — implementação da toolchain com Node.js, npm e Vite

---

## 1. Objetivo

Este documento define a arquitetura técnica do ecossistema digital da Medassina, estabelecendo os princípios de desenvolvimento, preparação, testes e publicação dos 16 projetos independentes do monorepo.

A arquitetura deverá oferecer:

- Sites estáticos, rápidos e seguros.
- Independência entre os 16 projetos.
- Reutilização controlada de recursos compartilhados.
- Identidades visuais e experiências independentes.
- Processos padronizados de desenvolvimento e publicação.
- Capacidade de atualizar e publicar cada projeto individualmente.
- Infraestrutura simples, sustentável e compatível com a hospedagem Hostinger.

Este documento detalha a arquitetura estática, o desenvolvimento, o build, os testes e a publicação. Ele não cria decisões arquiteturais independentes e deverá respeitar `ENGINEERING.md`, `standards/`, `docs/architecture/overview.md`, `docs/architecture/monorepo-structure.md`, `docs/architecture/shared-resources.md` e `docs/architecture/project-isolation.md`.

Em caso de divergência, prevalece o documento de maior autoridade.

## 2. Autoridade documental

A hierarquia oficialmente aprovada é:

1. Decisões explícitas do usuário.
2. `ENGINEERING.md`.
3. `standards/`.
4. `AGENTS.md`.
5. `.cursor/rules/`.
6. Documentação específica do projeto.
7. Documentação oficial das ferramentas e tecnologias utilizadas.

`docs/architecture/overview.md` detalha a arquitetura geral. `docs/architecture/monorepo-structure.md` detalha a organização física do repositório. `docs/architecture/shared-resources.md` detalha o compartilhamento de recursos técnicos. `docs/architecture/project-isolation.md` detalha a independência e o isolamento dos projetos. Este documento detalha a arquitetura estática e os processos de desenvolvimento, build, testes e publicação. Nenhum deles pode contrariar `ENGINEERING.md` ou `standards/`.

## 3. Princípios da arquitetura

A arquitetura deverá seguir estes princípios:

1. Cada projeto é uma experiência digital independente.
2. O site institucional e os 15 congressos possuem seus próprios arquivos, configurações e identidade visual.
3. Recursos compartilhados devem reduzir duplicação sem impor uniformidade visual.
4. Nenhum congresso poderá depender diretamente dos arquivos internos de outro congresso.
5. Recursos de `shared/` serão incorporados ao projeto durante o processo de preparação para publicação.
6. Os sites publicados não poderão depender de um diretório externo `shared/` para funcionar.
7. A publicação de um projeto não deverá exigir a publicação dos demais.
8. Toda publicação em produção exige aprovação humana explícita.

## 4. Stack tecnológica

A stack publicada será:

- HTML5.
- CSS3.
- JavaScript moderno.
- ES Modules.
- Recursos nativos dos navegadores.

A arquitetura publicada deverá permanecer estática.

Para desenvolvimento, testes e automação, a plataforma utilizará:

- Node.js, como ambiente de ferramentas e automações de desenvolvimento.
- npm, para gerenciamento de dependências e execução de comandos.
- Vite, como ferramenta oficial de desenvolvimento e build, sem framework de interface.

Node.js e npm existirão apenas no ambiente de desenvolvimento e preparação. Eles não farão parte do resultado publicado e não transformarão a hospedagem em servidor de aplicação.

A utilização de ferramentas adicionais deverá ser justificada pela necessidade técnica e não poderá comprometer a simplicidade da arquitetura.

Não utilizar React, Vue, Next.js ou outros frameworks de interface.

A versão final publicada deverá consistir em arquivos estáticos compatíveis com a hospedagem Hostinger.

A toolchain atual foi validada com Node.js v24.20.0, npm 11.19.0 e Vite 8.4.6. O Vite exige Node.js `^20.19.0 || >=22.12.0`.

Os comandos descritos neste documento estão implementados no `package.json` da raiz. Não inventar comandos diferentes dos que existem e foram testados.

## 5. Arquitetura estática

Os sites deverão funcionar sem backend próprio.

Não serão implementados:

- Supabase.
- Banco de dados próprio.
- Sistema próprio de autenticação.
- Servidor de aplicação.
- Armazenamento próprio de dados financeiros.
- Processamento próprio de pagamentos.
- Banco de inscritos ou submissões científicas.
- API própria para processamento de inscrições.
- Recebimento próprio de submissões científicas.

Quando houver necessidade de funcionalidades externas, deverão ser utilizadas integrações apropriadas, respeitando os critérios definidos em `standards/integrations.md` e `standards/security.md`.

Pagamentos, inscrições, autenticação e submissões científicas serão realizados por plataformas especializadas externas.

Os sites deverão manter suas funcionalidades essenciais sem depender de serviços externos desnecessários.

## 6. Organização dos projetos

O monorepo deverá conter 16 experiências:

- 1 site institucional em `site/medassina/`.
- 15 sites de congressos em `congressos/`.

O diretório deverá permanecer nomeado `congressos/`. Não utilizar `congresses/`.

Cada projeto deverá possuir seus próprios arquivos de entrada, estilos, scripts, conteúdo e configurações.

A estrutura detalhada será definida em `docs/architecture/monorepo-structure.md`.

Os projetos poderão utilizar recursos de `shared/`, desde que respeitem as regras de isolamento e incorporação definidas em `docs/architecture/shared-resources.md` e `docs/architecture/project-isolation.md`.

O site institucional ocupa `https://medassina.com.br/`. Cada congresso ocupa um caminho permanente, por exemplo `https://medassina.com.br/conem/`.

## 7. Processo centralizado de automação

O monorepo deverá possuir uma infraestrutura centralizada para executar tarefas de desenvolvimento, build e testes.

A interface de execução é baseada em comandos npm registrados no `package.json` da raiz.

A centralização da infraestrutura não significa que todos os projetos serão executados ou preparados simultaneamente.

Cada projeto deverá possuir comandos independentes.

### 7.1. Comandos de desenvolvimento

Os comandos `dev` deverão iniciar o ambiente de desenvolvimento do projeto solicitado.

Exemplos:

```bash
npm run dev:medassina
npm run dev:conem
npm run dev:cmed
```

O ambiente deverá permitir visualizar e testar as alterações sem precisar publicar os arquivos na Hostinger.

O comando de desenvolvimento inicia somente o projeto solicitado.

### 7.2. Comandos de build

O comando `build` será responsável por preparar a versão final estática do projeto.

Durante esse processo, o sistema deverá:

1. Identificar o projeto solicitado.
2. Validar sua configuração.
3. Resolver os recursos compartilhados utilizados.
4. Incorporar os recursos necessários ao projeto.
5. Preparar os arquivos HTML, CSS, JavaScript, imagens, fontes e demais ativos.
6. Verificar referências e caminhos dos arquivos.
7. Gerar a versão final em um diretório de saída próprio.
8. Informar eventuais erros ou avisos.

Exemplos:

```bash
npm run build:medassina
npm run build:conem
npm run build:cmed
```

Para preparar todos os projetos:

```bash
npm run build:all
```

O build de um projeto individual não deverá exigir a preparação dos outros projetos.

O build de todos os projetos deverá respeitar o isolamento de cada experiência e apresentar os resultados individualmente.

O build geral será opcional e não substituirá a independência operacional dos 16 sites.

### 7.3. Comandos de testes

Os testes também deverão ser executáveis individualmente.

Exemplos:

```bash
npm run test:medassina
npm run test:conem
npm run test:cmed
```

Para testar todos os projetos:

```bash
npm run test:all
```

A estrutura deverá permitir executar testes específicos e testes gerais, conforme os critérios definidos em `standards/testing.md`.

Os comandos `test:` atuais validam a infraestrutura de build: estrutura do projeto, HTML gerado, incorporação de recursos de `shared/` e isolamento da saída. Um build ou teste de infraestrutura bem-sucedido não aprova o site para publicação. As demais categorias de `standards/testing.md` continuam obrigatórias quando as páginas forem desenvolvidas.

### 7.4. Padrão de nomenclatura

Os comandos deverão utilizar nomes previsíveis:

| Ação | Padrão |
|---|---|
| Desenvolvimento | `dev:nome-do-projeto` |
| Build | `build:nome-do-projeto` |
| Testes | `test:nome-do-projeto` |
| Build geral | `build:all` |
| Testes gerais | `test:all` |
| Testes compartilhados | `test:shared` |
| Capturas do piloto | `screenshots:conem` |

Os nomes deverão utilizar os identificadores permanentes dos projetos:

- `medassina`
- `conem`
- `cmed`
- `cpmed`
- `cgmed`
- `camed`
- `capmed`
- `cbamed`
- `cbrmed`
- `ccemed`
- `ccmed`
- `cogmed`
- `cpamed`
- `cprmed`
- `cscmed`
- `ctem`

A lista completa deverá contemplar o site institucional e os 15 congressos.

### 7.5. Implementação dos comandos

Os comandos estão registrados no `package.json` da raiz do monorepo.

A lógica de execução está centralizada em `scripts/`. Cada projeto possui um `vite.config.js` próprio, que reutiliza a configuração compartilhada de `scripts/vite.shared.mjs`.

Não duplicar a mesma lógica de build em 16 implementações independentes.

A infraestrutura central recebe o identificador do projeto e executa somente as operações necessárias para ele.

O Vite está instalado como dependência centralizada de desenvolvimento. Não há instalação duplicada do Vite em cada congresso.

Cada build gera a saída em `dist/<projeto>/`. O site institucional usa `base: '/'`. Cada congresso usa `base: '/<slug>/'`.

Os recursos de `shared/` podem ser importados com o alias `@shared`. O resultado publicado não depende de arquivos externos ao diretório de saída do projeto.

O build copia somente os assets citados no HTML, CSS ou JavaScript gerado. O build institucional incorpora as logomarcas utilizadas de `shared/assets/` em `dist/medassina/assets/shared/`. Os congressos incorporam no próprio bundle os componentes, estilos e o conteúdo jurídico que utilizam.

Não adotar dependências ou ferramentas adicionais sem justificativa técnica.

## 8. Separação entre desenvolvimento, build e deploy

Esses processos deverão ser tratados como etapas distintas.

**Desenvolvimento (`dev`)**

Ambiente local utilizado para criar, modificar e visualizar o projeto.

**Build (`build`)**

Processo que prepara os arquivos finais estáticos, prontos para publicação.

**Testes (`test`)**

Processo de verificação da integridade técnica, funcional, visual e responsiva do projeto.

**Deploy**

Processo de envio dos arquivos aprovados para o ambiente de hospedagem.

Um build concluído não significa que o projeto está aprovado para publicação.

Um teste concluído também não autoriza automaticamente o deploy.

O ambiente de homologação, quando existir, não deverá ser indexado como versão oficial.

## 9. Isolamento do build

Cada projeto deverá possuir:

- Identificação própria.
- Configuração própria.
- Dependências declaradas e controladas.
- Diretório de saída independente.
- Processo de validação próprio.
- Possibilidade de preparação e publicação individual.

O build de um congresso não poderá sobrescrever os arquivos de outro congresso.

O processo deverá impedir que arquivos de saída sejam misturados entre projetos.

A utilização de recursos compartilhados deverá ocorrer de maneira controlada, incorporando ao resultado final somente os arquivos necessários.

O resultado publicado deverá possuir todos os arquivos necessários ao funcionamento daquele projeto.

Não deverá existir dependência de carregamento de recursos de desenvolvimento a partir do repositório central em tempo de execução.

O diretório gerado deverá conter somente os arquivos necessários à publicação. Não enviar automaticamente todo o conteúdo do monorepo para a hospedagem.

O mesmo código e as mesmas configurações deverão produzir resultados equivalentes de build, conforme `standards/deployment.md`.

## 10. URLs e estrutura de publicação

O domínio principal será:

`https://medassina.com.br/`

O site institucional será publicado na raiz do domínio.

Os congressos terão caminhos permanentes:

- `https://medassina.com.br/conem/`
- `https://medassina.com.br/cmed/`
- `https://medassina.com.br/cpmed/`
- `https://medassina.com.br/cgmed/`
- `https://medassina.com.br/camed/`
- `https://medassina.com.br/capmed/`
- `https://medassina.com.br/cbamed/`
- `https://medassina.com.br/cbrmed/`
- `https://medassina.com.br/ccemed/`
- `https://medassina.com.br/ccmed/`
- `https://medassina.com.br/cogmed/`
- `https://medassina.com.br/cpamed/`
- `https://medassina.com.br/cprmed/`
- `https://medassina.com.br/cscmed/`
- `https://medassina.com.br/ctem/`

A forma canônica usa HTTPS e barra final. A versão sem barra deverá redirecionar permanentemente para a versão com barra.

Cada congresso é uma landing page na URL permanente. Visão, Local, Minicursos, Científico, Hotel e Ingresso são seções dessa landing, acessadas por âncoras como `https://medassina.com.br/conem/#local`. Área do Congressista é somente um botão para o backend externo.

A única página adicional utiliza HTTPS e barra final:

- `https://medassina.com.br/conem/anais/`

Não criar páginas, pastas ou URLs separadas para Local, Hotel, Minicursos, Científico, Visão, Área do Congressista ou Ingresso.

Não criar diretórios, páginas principais ou URLs por ano ou edição.

A página permanente de Anais preserva o histórico de publicações do próprio congresso e não autoriza URL por ano.

## 11. Hospedagem

A hospedagem inicial será realizada na Hostinger.

Os arquivos finais deverão ser compatíveis com hospedagem de sites estáticos.

Cada projeto deverá possuir um destino de publicação identificável, permitindo atualizar somente o site correspondente.

O processo de deploy deverá preservar os arquivos dos demais projetos.

A publicação deverá ser realizada somente após validação e aprovação humana.

## 12. Segurança

A arquitetura deverá minimizar a superfície de ataque.

Não armazenar informações sensíveis diretamente nos sites.

Chaves privadas, credenciais e segredos não poderão ser incluídos nos arquivos públicos nem no repositório.

Identificadores ou chaves públicas destinados ao frontend somente poderão ser utilizados quando o fornecedor documentar expressamente esse uso e houver controles de segurança apropriados.

Integrações deverão utilizar somente credenciais apropriadas ao ambiente público ou serviços externos que mantenham suas próprias proteções.

Os requisitos completos estão em `standards/security.md`.

## 13. Desempenho

Os projetos deverão priorizar:

- Carregamento rápido.
- Imagens otimizadas.
- CSS e JavaScript enxutos.
- Carregamento adequado de fontes.
- Redução de requisições desnecessárias.
- Estratégias de carregamento de imagens e recursos.
- Boas métricas de Core Web Vitals.

Os critérios e metas detalhados estão definidos em `standards/performance.md`.

A nota Lighthouse Mobile 90+ é meta de excelência. Uma pontuação inferior a 90 não impede, isoladamente, a publicação quando a experiência real estiver adequada, os requisitos fundamentais forem atendidos e a exceção for documentada e aprovada.

## 14. SEO

Cada projeto deverá possuir sua própria estratégia de SEO.

O site institucional deverá representar a marca Medassina.

Cada congresso deverá possuir metadados, conteúdo, sitemap e demais configurações próprias.

As URLs deverão ser permanentes, com HTTPS e barra final, e não incluir anos ou edições.

Os critérios detalhados estão em `standards/seo.md`.

## 15. Testes e homologação

Os projetos deverão passar por validações independentes.

A aprovação de um projeto não representa a aprovação dos demais.

Os testes deverão contemplar:

- Funcionalidade.
- Integridade dos arquivos.
- Responsividade.
- Acessibilidade.
- Compatibilidade entre navegadores.
- Performance.
- SEO.
- Integrações.
- Jornadas críticas.
- Inspeção visual.

A automação deverá ser utilizada sempre que possível, sem eliminar a inspeção humana.

Os critérios completos estão em `standards/testing.md`, `standards/accessibility.md` e `standards/browser-compatibility.md`.

A matriz de navegadores deverá registrar navegador, versão, sistema operacional e dispositivo, e incluir Chrome desktop, Edge desktop, Firefox desktop, Safari desktop, Safari iOS, Chrome iOS, Chrome Android e Samsung Internet Android.

## 16. Publicação e aprovação

A publicação em produção deverá seguir o fluxo:

1. Desenvolvimento.
2. Execução do build.
3. Execução dos testes.
4. Homologação.
5. Inspeção visual.
6. Aprovação humana explícita.
7. Deploy.
8. Verificação após publicação.

Não haverá deploy automático em produção sem autorização humana.

A publicação de um projeto deverá ser independente das demais experiências.

Cada um dos 16 projetos deverá ser validado e aprovado individualmente.

Problemas críticos ou altos impedem a publicação em produção. Problemas médios somente poderão permanecer com descrição, impacto, motivo do adiamento, responsável, prazo e aceitação humana explícita.

Os procedimentos detalhados estão em `standards/deployment.md`.

## 17. Documentos relacionados

Esta arquitetura deverá ser interpretada em conjunto com:

- `ENGINEERING.md`
- `AGENTS.md`
- `README.md`
- `docs/architecture/overview.md`
- `docs/architecture/monorepo-structure.md`
- `docs/architecture/shared-resources.md`
- `docs/architecture/project-isolation.md`
- `standards/frontend-standards.md`
- `standards/design-system.md`
- `standards/visual-identity.md`
- `standards/accessibility.md`
- `standards/performance.md`
- `standards/seo.md`
- `standards/content-management.md`
- `standards/security.md`
- `standards/integrations.md`
- `standards/deployment.md`
- `standards/testing.md`
- `standards/browser-compatibility.md`

Em caso de divergência, deverá ser respeitada a hierarquia documental aprovada, considerando sempre as decisões explícitas mais recentes do usuário.

## 18. Princípio fundamental

A arquitetura estática utiliza uma infraestrutura centralizada de automação com comandos independentes para desenvolvimento, build e testes de cada projeto.

O build geral será opcional e não substituirá a independência operacional dos 16 sites.

O resultado publicado deverá continuar sendo um conjunto de arquivos estáticos, simples de hospedar, seguros e independentes entre si.
