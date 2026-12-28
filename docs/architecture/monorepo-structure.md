# MONOREPO STRUCTURE
## Estrutura e Organização do Repositório Medassina

**Versão:** 1.7  
**Status:** Aprovado  
**Localização:** `docs/architecture/monorepo-structure.md`  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento define a estrutura de diretórios, a organização dos arquivos e as responsabilidades de cada camada do monorepo da plataforma Medassina.

O objetivo é garantir:

- Organização consistente.
- Independência dos projetos.
- Reutilização de recursos.
- Facilidade de manutenção.
- Clareza para desenvolvedores e agentes de IA.
- Escalabilidade.
- Publicação independente.
- Redução de duplicações desnecessárias.

A estrutura definida deverá ser seguida durante a criação, evolução e manutenção dos 16 projetos.

Este documento detalha a organização física do repositório. Ele não cria decisões arquiteturais independentes e deverá respeitar `ENGINEERING.md` e os documentos em `standards/`.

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

`docs/architecture/overview.md` detalha a arquitetura geral. Este documento detalha a organização física do monorepo. `docs/architecture/shared-resources.md` detalha o compartilhamento de recursos técnicos. `docs/architecture/project-isolation.md` detalha a independência e o isolamento dos projetos. `docs/architecture/static-architecture.md` detalha a arquitetura estática e a automação de desenvolvimento, build e testes. Nenhum deles pode contrariar `ENGINEERING.md` ou `standards/`.

## 3. Estrutura geral do repositório

O repositório será organizado da seguinte maneira:

```text
medassina-congressos/
│
├── ENGINEERING.md
├── AGENTS.md
├── README.md
├── package.json
├── package-lock.json
├── scripts/
├── .gitignore
│
├── .cursor/
│   ├── rules/
│   ├── agents/
│   └── skills/
│
├── shared/
│   ├── components/
│   ├── styles/
│   ├── scripts/
│   ├── assets/
│   │   └── logos/
│   ├── utilities/
│   └── content/
│       └── legal/
│           └── politicas.md
│
├── standards/
│
├── site/
│   └── medassina/
│
├── congressos/
│   ├── conem/
│   ├── cmed/
│   ├── cpmed/
│   ├── cgmed/
│   ├── camed/
│   ├── capmed/
│   ├── cbamed/
│   ├── cbrmed/
│   ├── ccemed/
│   ├── ccmed/
│   ├── cogmed/
│   ├── cpamed/
│   ├── cprmed/
│   ├── cscmed/
│   └── ctem/
│
└── docs/
    ├── architecture/
    └── decisions/
```

Essa estrutura representa a organização arquitetural de referência. Os diretórios poderão ser criados progressivamente conforme cada etapa de implementação.

O nome `medassina-congressos/` é o nome de referência utilizado em `ENGINEERING.md`. A pasta de trabalho atual do repositório pode ter outro nome local, sem alterar essa organização interna.

O diretório `congressos/` deverá permanecer nomeado em português. Não utilizar `congresses/`.

Não criar arquivos vazios apenas para reproduzir a árvore.

## 4. Diretórios da raiz

### 4.1. ENGINEERING.md

Documento central de arquitetura.

Define:

- Estrutura geral.
- Tecnologias.
- Decisões arquiteturais.
- Limites técnicos.
- Organização dos projetos.
- Restrições fundamentais.

### 4.2. AGENTS.md

Documento de governança dos agentes.

Define:

- Comportamento esperado.
- Procedimentos de trabalho.
- Hierarquia documental.
- Limites de autonomia.
- Aprovações obrigatórias.
- Regras de execução.

### 4.3. README.md

Documento de apresentação do repositório.

Deverá permitir que qualquer desenvolvedor compreenda rapidamente a plataforma, sua estrutura e os procedimentos de desenvolvimento.

### 4.4. .gitignore

Define arquivos e diretórios que não deverão ser versionados.

Deverá considerar dependências, builds locais, arquivos temporários, logs, credenciais e configurações locais.

### 4.5. package.json

Arquivo da raiz do monorepo.

Registra os comandos npm padronizados de desenvolvimento, build e testes. O `package-lock.json` correspondente também permanece na raiz.

### 4.6. scripts/

Diretório centralizado dos scripts de automação do monorepo.

A lógica de desenvolvimento, build e testes deverá ser centralizada nesse diretório, recebendo o identificador do projeto e executando somente as operações necessárias para ele.

Esse diretório não substitui `shared/scripts/`, reservado a comportamentos frontend reutilizáveis.

Não duplicar a mesma lógica de automação em 16 implementações independentes.

A centralização da automação não elimina a independência dos 16 projetos. Cada projeto deverá continuar podendo ser desenvolvido, testado, preparado e publicado individualmente.

Os arquivos atuais de automação são:

- `scripts/projects.mjs`
- `scripts/vite.shared.mjs`
- `scripts/run-dev.mjs`
- `scripts/run-build.mjs`
- `scripts/run-test.mjs`

## 5. Diretório .cursor/

Contém configurações e recursos específicos do ambiente Cursor.

### 5.1. rules/

Armazena as regras operacionais do Cursor.

Arquivos atuais:

- `project-governance.mdc`
- `frontend-architecture.mdc`
- `visual-excellence.mdc`
- `design-system.mdc`
- `responsive-design.mdc`
- `animation-design.mdc`
- `accessibility.mdc`
- `performance.mdc`
- `seo.mdc`
- `quality-assurance.mdc`

As regras deverão orientar a execução dos padrões oficiais sem substituí-los.

### 5.2. agents/

Armazena definições de agentes especializados, quando houver necessidade real de separar responsabilidades.

Exemplos de especializações futuras:

- Arquitetura.
- Frontend.
- Direção de arte.
- SEO.
- Acessibilidade.
- QA.

Não criar agentes especializados sem uma necessidade concreta.

### 5.3. skills/

Armazena instruções e procedimentos reutilizáveis para tarefas recorrentes do desenvolvimento.

As skills deverão ter escopo claro e não poderão contradizer a governança ou os padrões oficiais.

## 6. Diretório shared/

Contém recursos técnicos compartilhados entre os projetos.

Seu objetivo é reduzir duplicações e facilitar manutenção, sem impor uniformidade visual ou funcional desnecessária.

### 6.1. components/

Armazena componentes reutilizáveis.

Exemplos:

- `LegalModal`
- `PublicationCard`
- Componentes de navegação.
- Elementos de interface reutilizáveis.
- Componentes funcionais comuns.

Os componentes compartilhados já implementados são `LegalModal`, `PublicationCard`, o diálogo acessível, o skip link, o cabeçalho de congresso, o rodapé, o contador e o estado de ingresso.

Um componente deverá ser compartilhado quando houver benefício real de manutenção ou consistência.

Não compartilhar componentes apenas porque apresentam aparência semelhante.

Componentes compartilhados deverão permitir personalização visual por projeto.

### 6.2. styles/

Armazena recursos CSS compartilhados.

Exemplos:

- Normalizações.
- Recursos estruturais.
- Tokens técnicos comuns.
- Utilitários CSS.
- Estilos necessários ao funcionamento de componentes compartilhados.

As identidades visuais dos projetos deverão permanecer independentes.

Não centralizar todas as regras visuais dos congressos em um único arquivo obrigatório.

As paletas oficiais institucionais e dos 15 congressos deverão seguir `standards/design-system.md`.

### 6.3. scripts/

Armazena scripts JavaScript reutilizáveis.

Exemplos:

- Comportamentos de componentes compartilhados.
- Funções de interface.
- Inicialização de recursos comuns.
- Comportamentos funcionais reutilizáveis.

Os scripts deverão evitar dependências desnecessárias entre projetos.

### 6.4. assets/

Armazena arquivos de recursos compartilhados.

Exemplos:

- Logomarcas institucionais.
- Ícones comuns.
- Recursos gráficos efetivamente compartilhados.
- Imagens de uso institucional.

A logomarca institucional oficial deverá ficar em:

`shared/assets/logos/LOGO_MEDASSINA.webp`

As demais logomarcas institucionais da Medassina também ficam em `shared/assets/logos/`.

Fotografias, logomarcas e recursos exclusivos de congressos deverão permanecer nos respectivos projetos, em `congressos/<slug>/assets/logos/` no caso das logomarcas.

### 6.5. utilities/

Armazena funções auxiliares independentes de interface.

Exemplos:

- Formatação.
- Manipulação de datas.
- Validações.
- Funções auxiliares.
- Operações reutilizáveis.

Evitar transformar esse diretório em um repositório genérico de código sem responsabilidade definida.

### 6.6. content/

Armazena exclusivamente conteúdos que sejam efetivamente compartilhados entre projetos.

Estrutura oficial:

```text
shared/content/
└── legal/
    └── politicas.md
```

O documento jurídico compartilhado deverá permanecer em:

`shared/content/legal/politicas.md`

Seu conteúdo oficial não poderá ser modificado sem aprovação humana explícita.

O componente `LegalModal` deverá apresentar esse conteúdo no rodapé dos 15 sites dos congressos, com adaptação visual à identidade de cada projeto.

O site institucional poderá utilizar o mesmo conteúdo quando aplicável.

Conteúdos específicos de congressos não deverão ser armazenados em `shared/content/`.

## 7. Diretório site/medassina/

Contém o site institucional da Medassina.

Endereço público canônico:

`https://medassina.com.br/`

Estrutura de referência:

```text
site/
└── medassina/
    ├── index.html
    ├── assets/
    │   ├── images/
    │   ├── icons/
    │   └── fonts/
    ├── styles/
    │   └── main.css
    ├── scripts/
    │   └── main.js
    ├── content/
    └── config/
```

Essa estrutura é uma referência organizacional. Neste momento, o site institucional possui `index.html`, `vite.config.js`, `styles/main.css` e `scripts/main.js` como estrutura técnica mínima. As páginas completas ainda não foram desenvolvidas.

### 7.1. Responsabilidades

O projeto deverá concentrar:

- Página institucional.
- Apresentação da Medassina.
- Posicionamento.
- Apresentação dos 15 congressos.
- Navegação para os sites dos congressos.
- Informações institucionais.
- Conteúdo próprio.
- Identidade visual institucional.

### 7.2. Identidade visual

O site deverá utilizar a identidade institucional Medassina.

A logomarca institucional aprovada é `shared/assets/logos/LOGO_MEDASSINA.webp`.

As quatro cores institucionais aprovadas são `#4E5A62`, `#48887B`, `#EC504A` e `#FFCC29`.

A logomarca e as cores aprovadas deverão ser utilizadas conforme `standards/design-system.md` e `standards/visual-identity.md`.

A tipografia institucional permanece em aberto.

A direção de arte institucional permanece em aberto.

Não inventar esses elementos como se já fossem diretrizes oficiais.

O site não deverá herdar automaticamente a identidade visual de nenhum congresso.

O site institucional não deverá receber automaticamente o contador regressivo nem o módulo de hotel parceiro.

### 7.3. Independência

O site institucional deverá possuir seu próprio HTML de entrada, CSS, JavaScript, conteúdo e configurações.

Poderá importar recursos de `shared/` quando necessário.

Não deverá depender da estrutura interna de nenhum congresso.

## 8. Diretório congressos/

Contém os 15 sites permanentes dos congressos.

Cada diretório representa um congresso específico, independentemente da edição vigente.

Estrutura:

```text
congressos/
├── conem/
├── cmed/
├── cpmed/
├── cgmed/
├── camed/
├── capmed/
├── cbamed/
├── cbrmed/
├── ccemed/
├── ccmed/
├── cogmed/
├── cpamed/
├── cprmed/
├── cscmed/
└── ctem/
```

As URLs públicas canônicas dos congressos são absolutas, com HTTPS e barra final. Exemplos:

- `https://medassina.com.br/conem/`
- `https://medassina.com.br/cmed/`
- `https://medassina.com.br/cpmed/`
- `https://medassina.com.br/cgmed/`

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

Cada congresso é uma landing page na URL permanente. A única página adicional é Anais, com HTTPS e barra final, por exemplo `https://medassina.com.br/conem/anais/`. Não criar páginas separadas para Local, Hotel, Minicursos, Científico, Visão, Área do Congressista ou Ingresso. Área do Congressista é somente um botão para o backend externo.

### 8.1. Independência dos congressos

Cada congresso deverá possuir:

- HTML próprio.
- CSS próprio.
- JavaScript próprio.
- Assets próprios.
- Conteúdo próprio.
- Configurações próprias.
- Identidade visual própria.
- Configurações independentes de integrações.

Cada projeto deverá funcionar sem depender da estrutura interna de outro congresso.

A ordem oficial da navegação principal dos congressos é:

1. VISÃO
2. LOCAL
3. MINICURSOS
4. CIENTÍFICO
5. ANAIS
6. ÁREA DO CONGRESSISTA
7. INGRESSO

Todos os 15 congressos deverão possuir os seguintes módulos estruturais obrigatórios:

- Contador regressivo no Hero, abaixo da navegação, com dias, horas, minutos e segundos.
- Seção ou módulo de hotel parceiro, mesmo quando as informações estiverem pendentes. Nesse caso, apresentar: "Informações sobre hospedagem em breve". Não inventar informações.
- `LegalModal` compartilhado no rodapé.
- Página permanente de Anais.
- Componente compartilhado `PublicationCard` para publicações e downloads.

### 8.2. Estrutura interna de referência

Cada congresso deverá seguir uma organização básica semelhante, preservando liberdade de implementação e direção de arte.

Exemplo:

```text
congressos/conem/
│
├── index.html
├── anais/
│   └── index.html
│
├── assets/
│   ├── images/
│   ├── icons/
│   ├── logos/
│   ├── fonts/
│   └── publications/
│       ├── covers/
│       └── files/
│
├── styles/
│   ├── main.css
│   ├── components.css
│   └── responsive.css
│
├── scripts/
│   ├── main.js
│   └── modules/
│
├── content/
│   ├── pages/
│   ├── speakers/
│   ├── schedule/
│   ├── courses/
│   ├── scientific/
│   ├── annals/
│   ├── hotel/
│   └── sponsors/
│
└── config/
    ├── project.js
    └── integrations.js
```

Essa estrutura é uma referência organizacional, não um template obrigatório de interface.

Os diretórios poderão ser adaptados conforme as necessidades reais do congresso.

O CONEM possui piloto técnico com landing page, `anais/index.html`, configuração, conteúdo pendente e assets próprios. Os outros 14 congressos ainda possuem logomarcas em `congressos/<slug>/assets/logos/` e uma estrutura técnica mínima com `index.html`, `vite.config.js`, `styles/main.css` e `scripts/main.js`.

### 8.3. HTML de entrada

Cada congresso deverá possuir seu próprio `index.html`. Esse arquivo é a landing page da experiência digital correspondente.

A única página HTML adicional é `anais/index.html`. Visão, Local, Minicursos, Científico, Hotel e Ingresso permanecem seções da landing page. Área do Congressista permanece somente como botão.

Não utilizar um único HTML centralizado para renderizar todos os congressos.

### 8.4. CSS

Cada congresso deverá possuir seu próprio conjunto de estilos.

A identidade visual, tipografia, cores, composição, animações e direção de arte deverão ser controladas localmente.

Poderá importar recursos de `shared/styles/` quando houver benefício técnico.

### 8.5. JavaScript

Cada congresso deverá possuir seu próprio ponto de entrada JavaScript e seus módulos locais.

Poderá importar funções e componentes compartilhados.

Não criar dependências entre os scripts de congressos diferentes.

### 8.6. Assets

Imagens, vídeos, logomarcas, fotografias e demais arquivos específicos deverão permanecer no próprio congresso.

Não armazenar em `shared/assets/` recursos que pertençam exclusivamente a um projeto.

### 8.7. Content

O diretório `content/` deverá organizar as informações específicas do congresso.

As categorias poderão incluir:

- Apresentação.
- Palestrantes.
- Programação.
- Minicursos.
- Conteúdo científico.
- Anais.
- Hospedagem.
- Patrocinadores.

A estrutura deverá acompanhar as necessidades reais de cada projeto.

Informações oficiais deverão respeitar o processo de aprovação definido em `standards/content-management.md`.

Não inventar datas, locais, palestrantes, preços, hotéis, capas, dados bibliográficos ou links de download.

### 8.8. Configurações

Cada congresso deverá possuir configuração própria.

O arquivo `project.js` poderá concentrar informações estruturais e configurações gerais do projeto.

O arquivo `integrations.js` deverá concentrar as configurações das integrações externas daquele congresso.

Cada congresso deverá manter suas próprias configurações, mesmo quando utilizar o mesmo fornecedor de serviços que outro projeto.

Não inserir credenciais privadas nesses arquivos.

## 9. Organização de conteúdos por edição

Os diretórios dos congressos representam projetos permanentes, não edições anuais.

A edição vigente deverá ser atualizada dentro do projeto correspondente.

Não criar:

- `conem-2027/`
- `conem-2028/`
- `cmed-2027/`
- Diretórios equivalentes por ano ou edição.

Quando necessário, informações históricas deverão ser organizadas dentro das seções correspondentes.

### 9.1. Anais

A página de Anais deverá possuir URL permanente.

Exemplo:

`https://medassina.com.br/conem/anais/`

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

A edição atual deverá receber destaque.

Edições anteriores deverão permanecer disponíveis no histórico de publicações e downloads.

Os arquivos deverão ser organizados por congresso, sem exigir páginas independentes para cada ano.

A página de Anais não autoriza URL, diretório ou página principal por ano.

### 9.2. Organização dos arquivos de publicação

Os arquivos de publicação deverão permanecer organizados dentro do projeto correspondente, conforme `standards/design-system.md`.

Exemplo:

```text
congressos/
└── conem/
    └── assets/
        └── publications/
            ├── covers/
            └── files/
```

Os dados das publicações deverão ficar separados da estrutura visual do componente `PublicationCard`.

O diretório `content/annals/` poderá organizar os dados editoriais das publicações, sem substituir a organização oficial dos arquivos em `assets/publications/`.

Os arquivos de cada congresso não deverão ser misturados com os de outros eventos.

Não inventar capas, títulos, dados bibliográficos, anos ou links de download. Enquanto os materiais oficiais não forem fornecidos, a página deverá tratar a ausência de conteúdo sem apresentar arquivos fictícios.

A organização deverá evitar duplicações desnecessárias e preservar o acesso aos materiais publicados.

## 10. Diretório standards/

Contém os padrões oficiais da plataforma.

Deverá concentrar documentos técnicos, visuais e funcionais.

Os projetos deverão respeitar os padrões aplicáveis ao seu escopo.

Os documentos atuais dessa camada são:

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

`standards/design-system.md` é a fonte oficial das paletas institucionais e dos 15 congressos.

A lista de documentos deverá ser mantida atualizada conforme a documentação oficial do repositório.

Os padrões não deverão ser duplicados em arquivos de projetos individuais.

## 11. Diretório docs/

Contém a documentação arquitetural, decisões e procedimentos da plataforma.

### 11.1. architecture/

Documenta a organização e o funcionamento da arquitetura.

Documentos atuais:

- `overview.md`
- `monorepo-structure.md`
- `shared-resources.md`
- `project-isolation.md`
- `static-architecture.md`

Não há, neste momento, documentos futuros de arquitetura já nomeados e ainda inexistentes.

### 11.2. decisions/

Armazena decisões arquiteturais e técnicas relevantes.

As decisões deverão registrar:

- Contexto.
- Problema.
- Alternativas consideradas.
- Decisão aprovada.
- Consequências.
- Data e versão.

Não duplicar integralmente documentos oficiais.

### 11.3. Procedimentos operacionais

Procedimentos recorrentes de desenvolvimento, validação, publicação e rollback ainda não possuem diretório próprio. Quando forem documentados, deverão respeitar `standards/` e as decisões registradas em `docs/decisions/`.

## 12. Regras de compartilhamento

Um recurso deverá ser movido para `shared/` somente quando houver justificativa técnica ou operacional.

Antes de compartilhar um recurso, avaliar:

1. Ele é realmente utilizado por mais de um projeto?
2. Seu comportamento pode ser mantido de forma independente da identidade visual?
3. É possível configurá-lo sem criar dependências entre projetos?
4. Sua atualização poderá afetar outros projetos?
5. O custo de compartilhamento é menor que o custo de manutenção individual?

Não compartilhar automaticamente:

- Seções inteiras de páginas.
- Direções de arte.
- Identidades visuais.
- Conteúdos específicos.
- Estruturas de navegação exclusivas.
- Componentes que dependam de regras particulares de um congresso.

## 13. Nomenclatura e organização dos arquivos

Adotar nomenclatura clara, consistente e descritiva.

Recomendações:

- Diretórios em letras minúsculas.
- Nomes de arquivos descritivos.
- Separação entre conteúdo, apresentação e comportamento.
- Evitar nomes genéricos sem significado.
- Evitar duplicações com nomes diferentes.
- Utilizar nomes coerentes com a responsabilidade do arquivo.

A nomenclatura de arquivos e componentes deverá respeitar as convenções definidas em `standards/frontend-standards.md`.

## 14. Publicação e independência

A estrutura deverá permitir publicação individual dos projetos.

Os comandos npm de desenvolvimento, build e testes estão organizados por projeto, conforme `docs/architecture/static-architecture.md`. Exemplos:

- `npm run dev:medassina`
- `npm run build:conem`
- `npm run test:cmed`
- `npm run build:all`
- `npm run test:all`

O build ou o teste de um projeto não deverá exigir a preparação dos demais.

O site institucional e cada congresso deverão possuir uma unidade de publicação identificável.

Recursos compartilhados utilizados por um projeto deverão estar disponíveis no resultado publicado correspondente.

Alterações em recursos compartilhados deverão considerar todos os projetos afetados.

A estrutura do repositório não deverá obrigar a publicação simultânea dos 16 projetos.

O processo de publicação deverá respeitar `standards/deployment.md`.

A publicação deverá respeitar as URLs canônicas com HTTPS e barra final.

## 15. Evolução da estrutura

A estrutura poderá evoluir quando surgirem necessidades reais.

Alterações deverão:

- Possuir justificativa.
- Preservar a independência dos projetos.
- Evitar complexidade desnecessária.
- Respeitar a arquitetura estática.
- Ser documentadas quando afetarem a organização geral.
- Ser validadas nos projetos afetados.

Não criar camadas, diretórios ou abstrações sem necessidade concreta.

## 16. Critérios de conformidade

Um projeto estará em conformidade com este documento quando:

- Estiver localizado no diretório correto.
- Possuir HTML de entrada próprio.
- Possuir CSS e JavaScript próprios.
- Manter assets e conteúdos específicos localmente.
- Possuir configurações independentes.
- Utilizar recursos compartilhados de maneira justificada.
- Não depender da estrutura interna de outro projeto.
- Respeitar a organização geral do monorepo.
- Permitir validação e publicação independentes.

## 17. Princípio fundamental

O monorepo Medassina deverá funcionar como uma estrutura única de desenvolvimento que abriga 16 experiências digitais independentes.

A organização dos diretórios deverá facilitar manutenção, reutilização e evolução técnica, sem impor uniformidade visual, funcional ou editorial aos projetos.

A estrutura deve servir aos projetos, e não obrigar os projetos a se adaptarem a uma arquitetura excessivamente rígida.
