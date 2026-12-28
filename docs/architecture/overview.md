# ARCHITECTURE OVERVIEW
## Visão Geral da Arquitetura da Plataforma Medassina

**Versão:** 1.10  
**Status:** Aprovado  
**Escopo:** Site institucional Medassina + 15 sites de congressos  
**Revisão:** 2026-12-27 — landing page única, Anais e Área do Congressista como botão

---

## 1. Objetivo

Este documento detalha e explica a arquitetura estabelecida em `ENGINEERING.md`.

Ele apresenta a organização dos projetos, suas relações, responsabilidades e princípios técnicos da plataforma digital Medassina.

A plataforma será composta por 16 experiências digitais independentes, organizadas em um único repositório GitHub (monorepo).

A arquitetura deverá permitir:

- Desenvolvimento independente dos projetos.
- Compartilhamento de recursos técnicos.
- Identidades visuais independentes.
- Publicação individual.
- Manutenção centralizada de padrões.
- Evolução contínua da infraestrutura.
- Escalabilidade sem complexidade desnecessária.

## 2. Autoridade documental

`ENGINEERING.md` é a autoridade central sobre arquitetura, tecnologias, estrutura e decisões técnicas fundamentais.

`docs/architecture/overview.md` detalha e explica essa arquitetura. Este overview não cria decisões arquiteturais independentes e não pode contrariar documentos superiores.

Os documentos em `standards/` estabelecem os requisitos específicos de seus respectivos domínios.

`AGENTS.md` e `.cursor/rules/` orientam a execução e a governança dos agentes. As Cursor Rules não substituem, flexibilizam nem contradizem `ENGINEERING.md` ou `standards/`.

A hierarquia oficialmente aprovada é:

1. Decisões explícitas do usuário.
2. `ENGINEERING.md`.
3. `standards/`.
4. `AGENTS.md`.
5. `.cursor/rules/`.
6. Documentação específica do projeto.
7. Documentação oficial das ferramentas e tecnologias utilizadas.

Em caso de divergência, prevalece o documento de maior autoridade. Este overview deverá ser corrigido quando estiver em desacordo com `ENGINEERING.md` ou com `standards/`.

## 3. Visão geral da plataforma

A plataforma possui dois grupos de experiências.

O domínio principal é `https://medassina.com.br/`.

### 3.1. Site institucional Medassina

Localização no repositório:

`site/medassina/`

Endereço público:

`https://medassina.com.br/`

O site institucional ocupa a raiz do domínio.

Responsabilidades:

- Apresentar a Medassina.
- Comunicar posicionamento e atuação institucional.
- Apresentar os 15 congressos.
- Funcionar como portal central da plataforma.
- Direcionar visitantes para os sites dos congressos.

O site institucional possui identidade visual própria e não herda automaticamente a identidade ou os módulos visuais dos congressos.

### 3.2. Sites dos congressos

Localização no repositório:

`congressos/<slug>/`

O diretório deverá permanecer nomeado `congressos/`. Não utilizar `congresses/`.

Cada congresso possui uma experiência digital independente, com identidade visual, conteúdo, direção de arte e funcionalidades próprias.

Cada congresso possui um caminho permanente. Os endereços públicos canônicos utilizam barra final:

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

Não serão criados diretórios, páginas principais ou URLs por ano ou edição. Cada projeto representa permanentemente um congresso.

A versão sem barra final deverá redirecionar permanentemente para a versão com barra.

Canonical, sitemap e links internos deverão respeitar a forma canônica absoluta, com HTTPS e barra final.

Cada congresso é uma landing page na URL permanente. Visão, Local, Minicursos, Científico, Hotel e Ingresso são seções dessa landing. Área do Congressista é somente um botão para o backend externo. A única página adicional utiliza URL absoluta com HTTPS e barra final:

- `https://medassina.com.br/conem/anais/`

Todos os 15 congressos deverão possuir os seguintes módulos estruturais obrigatórios:

- Contador regressivo no Hero, abaixo da navegação, com dias, horas, minutos e segundos.
- Seção ou módulo de hotel parceiro, mesmo quando as informações estiverem pendentes. Nesse caso, apresentar: "Informações sobre hospedagem em breve". Não inventar informações.
- `LegalModal` compartilhado no rodapé.
- Página permanente de Anais.
- Componente compartilhado `PublicationCard` para publicações e downloads.

O site institucional não deverá receber automaticamente o contador regressivo nem o módulo de hotel parceiro.

## 4. Página permanente de Anais

Anais é a única página adicional do congresso e é independente da seção Científico da landing page.

Cada congresso deverá possuir uma página permanente de Anais.

O menu deverá conter o item ANAIS. A ordem oficial da navegação principal é:

1. VISÃO
2. LOCAL
3. MINICURSOS
4. CIENTÍFICO
5. ANAIS
6. ÁREA DO CONGRESSISTA
7. INGRESSO

Exemplo de endereço:

`https://medassina.com.br/conem/anais/`

A edição atual deverá receber destaque.

A página deverá apresentar capa, dados bibliográficos e opção de download.

Edições anteriores deverão permanecer disponíveis por meio de um histórico de publicações e downloads. Os congressistas precisam baixar documentos de edições anteriores.

Não criar páginas anuais independentes como padrão. A página de Anais não autoriza URL, diretório ou página principal por ano.

Utilizar o componente compartilhado `PublicationCard`, respeitando a identidade visual de cada congresso.

Dados e arquivos deverão ser organizados por congresso. Os arquivos de um evento não deverão ser misturados com os de outro.

Não inventar capas, títulos, dados bibliográficos ou links de download. Enquanto os materiais oficiais não forem fornecidos, a página deverá tratar a ausência de conteúdo sem apresentar arquivos fictícios.

## 5. Composição da arquitetura

A arquitetura é dividida em quatro grandes camadas.

### 5.1. Camada de projetos

Contém as 16 experiências digitais.

```text
site/
└── medassina/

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

Cada projeto deverá concentrar seus próprios arquivos, conteúdos, configurações, identidade visual e recursos específicos.

### 5.2. Camada de recursos compartilhados

Localização:

`shared/`

`shared/` contém somente recursos efetivamente reutilizáveis.

```text
shared/
├── components/
├── styles/
├── scripts/
├── assets/
├── utilities/
└── content/
    └── legal/
        └── politicas.md
```

Cada projeto mantém seus próprios conteúdos e configurações.

`shared/content/legal/politicas.md` contém o documento jurídico compartilhado pelos congressos.

O componente compartilhado `LegalModal` deverá apresentar esse conteúdo no rodapé de todos os 15 congressos, adaptando sua aparência à identidade visual de cada projeto. A utilização no site institucional dependerá da necessidade institucional.

Compartilhamento técnico não significa uniformidade visual.

Essa camada deverá reduzir duplicações e facilitar manutenção. O compartilhamento não poderá obrigar os projetos a adotar a mesma apresentação visual ou estrutura de página.

A logomarca institucional oficial é `shared/assets/logos/LOGO_MEDASSINA.webp`. As demais logomarcas institucionais da Medassina também ficam em `shared/assets/logos/`. Cada congresso mantém suas próprias logomarcas em `congressos/<slug>/assets/logos/`.

### 5.3. Camada de padrões

Localização:

`standards/`

Contém os padrões técnicos, visuais e funcionais da plataforma.

Define como os projetos devem ser desenvolvidos, testados e mantidos.

Os documentos existentes nessa camada são:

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

### 5.4. Camada de documentação

Localização:

`docs/`

Contém documentos de arquitetura, decisões técnicas e procedimentos operacionais.

```text
docs/
├── architecture/
│   ├── overview.md
│   ├── monorepo-structure.md
│   ├── shared-resources.md
│   ├── project-isolation.md
│   └── static-architecture.md
└── decisions/
```

`docs/architecture/overview.md` apresenta a visão geral da arquitetura.

`docs/architecture/monorepo-structure.md` detalha a organização física do repositório, os diretórios e as responsabilidades de cada camada do monorepo.

`docs/architecture/shared-resources.md` detalha os princípios, critérios e regras para o compartilhamento de recursos técnicos entre os 16 projetos.

`docs/architecture/project-isolation.md` detalha os princípios e mecanismos de independência e isolamento entre os 16 projetos.

`docs/architecture/static-architecture.md` detalha a arquitetura estática, o desenvolvimento, o build, os testes e a publicação dos 16 projetos.

Deverá registrar as decisões que orientam a evolução da plataforma.

As regras operacionais ficam em `.cursor/rules/`:

- `.cursor/rules/project-governance.mdc`
- `.cursor/rules/frontend-architecture.mdc`
- `.cursor/rules/visual-excellence.mdc`
- `.cursor/rules/design-system.mdc`
- `.cursor/rules/responsive-design.mdc`
- `.cursor/rules/animation-design.mdc`
- `.cursor/rules/accessibility.mdc`
- `.cursor/rules/performance.mdc`
- `.cursor/rules/seo.mdc`
- `.cursor/rules/quality-assurance.mdc`

## 6. Relação entre os projetos

Os 16 projetos compartilham uma infraestrutura técnica, mas mantêm autonomia de implementação e apresentação.

A relação deverá seguir estes princípios:

- Cada projeto possui seu próprio ponto de entrada.
- Cada projeto possui seus próprios arquivos de conteúdo.
- Cada projeto possui sua própria identidade visual.
- Cada projeto possui suas próprias configurações de integrações.
- Cada projeto pode evoluir independentemente.
- Recursos compartilhados são utilizados quando tecnicamente apropriado.
- Alterações compartilhadas devem considerar todos os projetos afetados.

Nenhum congresso deverá depender da estrutura interna de outro congresso.

O site institucional também não deverá depender de componentes específicos de um congresso.

## 7. Arquitetura tecnológica

A stack dos sites publicados utilizará:

- HTML5.
- CSS3.
- JavaScript moderno.
- ES Modules.
- Recursos nativos dos navegadores.

A arquitetura será estática.

Para desenvolvimento, testes e automação do monorepo, a plataforma utilizará Node.js, npm e Vite. Essas ferramentas existirão apenas no ambiente de desenvolvimento e preparação. Elas não farão parte do resultado publicado.

A automação será centralizada, com comandos npm independentes para desenvolvimento, build e testes de cada projeto. O detalhamento dessa arquitetura está em `docs/architecture/static-architecture.md`.

O processo de desenvolvimento utilizará ferramentas leves de compilação, otimização e automação, mas o resultado publicado deverá consistir em arquivos estáticos.

A ferramenta oficial de desenvolvimento e build é o Vite, sem framework de interface.

Não fazem parte da arquitetura:

- Backend próprio.
- Banco de dados próprio.
- Supabase.
- Sistema próprio de autenticação.
- API própria para processamento de inscrições.
- Processamento próprio de pagamentos.
- Recebimento próprio de submissões científicas.

A plataforma não utilizará Supabase, backend próprio, banco de dados próprio ou sistema próprio de autenticação.

Pagamentos, inscrições, autenticação e submissões científicas serão realizados por plataformas especializadas externas.

A hospedagem inicial será na Hostinger, com publicação de arquivos estáticos.

O repositório será mantido no GitHub, em formato monorepo.

## 8. Fluxo de funcionamento

A arquitetura deverá seguir o seguinte fluxo:

1. O visitante acessa o domínio Medassina.
2. O servidor entrega os arquivos estáticos correspondentes ao caminho solicitado.
3. O navegador interpreta HTML, CSS e JavaScript.
4. O conteúdo e os recursos do projeto são apresentados.
5. Quando necessário, o projeto utiliza integrações externas.
6. O usuário é direcionado para a plataforma responsável pela operação externa.

A experiência principal deverá permanecer funcional sem depender de integrações externas para apresentar seu conteúdo institucional.

Os caminhos dos congressos deverão funcionar diretamente, inclusive a landing page e a página de Anais. A configuração de publicação deverá respeitar a forma canônica com barra final e o redirecionamento permanente da versão sem barra.

## 9. Independência e publicação

Cada projeto deverá possuir condições de desenvolvimento, validação e publicação independentes.

Será possível:

- Atualizar somente o site institucional.
- Atualizar somente o CONEM.
- Atualizar somente outro congresso.
- Publicar vários projetos em uma mesma operação, quando necessário.

A publicação de um projeto não deverá modificar os arquivos ou o comportamento dos demais.

Alterações em recursos compartilhados exigem análise dos projetos dependentes e testes de regressão correspondentes.

O deploy em produção sempre dependerá de aprovação humana explícita.

Cada um dos 16 projetos deverá ser validado e aprovado individualmente.

## 10. Estratégia de identidade visual

A arquitetura deverá separar a infraestrutura técnica da apresentação visual.

Existirão duas categorias de identidade:

**Identidade institucional:** utilizada exclusivamente pelo site institucional Medassina.

**Identidades dos congressos:** os 15 congressos possuem identidades visuais independentes, com paleta, tipografia, composição, linguagem visual e direção de arte próprias.

Os recursos compartilhados deverão permitir personalização por projeto.

Não será permitido utilizar o CONEM como template visual obrigatório para os demais congressos.

### 10.1. Identidade institucional aprovada

Definições já aprovadas:

- Logomarca: `shared/assets/logos/LOGO_MEDASSINA.webp`.
- Cor primária: `#4E5A62`.
- Cor secundária: `#48887B`.
- Cor terciária: `#EC504A`.
- Cor quaternária: `#FFCC29`.

A logomarca e as quatro cores institucionais estão aprovadas.

A tipografia institucional permanece em aberto.

A direção de arte institucional permanece em aberto.

O site institucional possui identidade própria e não herda automaticamente a identidade dos congressos.

Não inventar cores, logotipos, tipografias ou elementos oficiais. Não preencher as lacunas de tipografia e direção de arte por inferência.

As paletas oficiais e completas dos 15 congressos deverão seguir `standards/design-system.md`, fonte oficial desses valores. As diretrizes de identidade visual deverão seguir também `standards/visual-identity.md`. Este overview não reproduz as tabelas de paletas.

### 10.2. Imagens e inteligência artificial

A política aprovada é:

- Imagens conceituais, abstratas, artísticas e ilustrativas geradas por IA são permitidas.
- Imagens geradas por IA não podem ser apresentadas como registros fotográficos reais de pessoas, palestrantes, locais ou acontecimentos.
- Fotografias oficiais fornecidas pelo usuário não podem ser alteradas sem autorização.
- A substituição de fotografias oficiais também exige autorização.
- A liberdade criativa deverá respeitar autenticidade e identidade visual.

## 11. Organização das informações

Cada projeto deverá manter seus próprios conteúdos e configurações.

Informações específicas de um congresso não poderão ser utilizadas automaticamente por outro.

Recursos compartilhados deverão conter apenas informações e materiais que realmente sejam comuns à plataforma.

Conteúdos oficiais deverão respeitar o processo de aprovação humana definido em `standards/content-management.md`.

O conteúdo de uma edição deverá ser atualizado dentro do projeto permanente correspondente, sem criar diretórios por ano.

A página permanente de Anais é a exceção que preserva downloads de edições anteriores. Ela não autoriza apresentar uma edição encerrada como se fosse a vigente, nem criar URL por ano.

Não inventar datas, locais, palestrantes, preços, hotéis, links ou demais informações oficiais. Quando uma informação não estiver confirmada, ela deverá ser identificada como pendente.

## 12. Segurança e integrações

A arquitetura deverá minimizar exposição de dados e dependência de serviços externos.

Cada congresso e o site institucional terão configurações independentes de integrações.

As integrações deverão ser isoladas, documentadas e substituíveis.

Pagamentos, inscrições, autenticação e submissões científicas serão realizados por plataformas especializadas externas.

Os sites Medassina serão responsáveis pela apresentação das informações e pelo direcionamento dos usuários.

Credenciais privadas nunca poderão ser inseridas no frontend ou armazenadas no repositório.

## 13. Estratégia de desenvolvimento

O desenvolvimento seguirá uma abordagem incremental.

O CONEM será utilizado como primeiro projeto piloto para validar:

- Organização do projeto.
- Arquitetura técnica.
- Recursos compartilhados.
- Identidade visual independente.
- Integrações.
- Responsividade.
- Performance.
- Acessibilidade.
- SEO.
- Testes.
- Publicação.

O aprendizado técnico do piloto poderá aperfeiçoar a infraestrutura compartilhada.

Entretanto, suas decisões visuais não serão automaticamente replicadas nos demais congressos.

Após a validação do piloto, os outros projetos poderão ser desenvolvidos individualmente.

## 14. Estado atual do repositório

O repositório contém, neste momento:

- Documentação de arquitetura, governança e padrões, incluindo `docs/architecture/overview.md`, `docs/architecture/monorepo-structure.md`, `docs/architecture/shared-resources.md`, `docs/architecture/project-isolation.md` e `docs/architecture/static-architecture.md`.
- Cursor Rules em `.cursor/rules/`.
- Logomarcas institucionais em `shared/assets/logos/`.
- Logomarcas dos congressos em `congressos/<slug>/assets/logos/`.
- Texto jurídico compartilhado em `shared/content/legal/politicas.md`.
- Toolchain de desenvolvimento com `package.json`, `package-lock.json`, `scripts/` e Vite.
- HTML, CSS e JavaScript técnicos mínimos em cada um dos 16 projetos, suficientes para desenvolvimento e build.
- Utilitário compartilhado `shared/utilities/toolchain.js`, usado para validar a incorporação de `shared/` no build.
- Infraestrutura compartilhada com tokens técnicos, `LegalModal`, `PublicationCard`, diálogo acessível, skip link, cabeçalho de congresso, rodapé, contador, estado de ingresso e incorporação das logomarcas institucionais no build do site institucional.

O CONEM possui piloto técnico em landing page única, com Anais à parte. Os outros 14 congressos e o site institucional ainda são stubs técnicos. Nenhum projeto está aprovado para publicação.

A saída de build de cada projeto é gerada em `dist/<projeto>/`.

Os procedimentos de execução local estão no `README.md` e em `docs/architecture/static-architecture.md`. Não inventar comandos diferentes dos implementados e testados.

## 15. Princípios de evolução

A arquitetura deverá evoluir preservando:

- Simplicidade.
- Independência.
- Reutilização responsável.
- Baixo acoplamento.
- Manutenibilidade.
- Segurança.
- Performance.
- Acessibilidade.
- Liberdade criativa.

Novas tecnologias e dependências deverão ser avaliadas antes de sua adoção.

Não adicionar complexidade sem uma necessidade técnica ou funcional concreta.

## 16. Referências documentais

Este documento deverá ser interpretado em conjunto com:

- `ENGINEERING.md`
- `AGENTS.md`
- `README.md`
- `docs/architecture/monorepo-structure.md`
- `docs/architecture/shared-resources.md`
- `docs/architecture/project-isolation.md`
- `docs/architecture/static-architecture.md`
- `docs/decisions/2026-12-26-alinhamento-documental.md`
- `docs/decisions/2026-12-27-arquitetura-estatica-nodejs-npm.md`
- `docs/decisions/2026-12-27-vite-toolchain.md`
- `docs/decisions/2026-12-27-infraestrutura-compartilhada.md`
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
- `.cursor/rules/project-governance.mdc`
- `.cursor/rules/frontend-architecture.mdc`
- `.cursor/rules/visual-excellence.mdc`
- `.cursor/rules/design-system.mdc`
- `.cursor/rules/responsive-design.mdc`
- `.cursor/rules/animation-design.mdc`
- `.cursor/rules/accessibility.mdc`
- `.cursor/rules/performance.mdc`
- `.cursor/rules/seo.mdc`
- `.cursor/rules/quality-assurance.mdc`

Os documentos específicos detalham os requisitos que esta visão geral explica em nível arquitetural.

## 17. Princípio fundamental

A plataforma Medassina deverá funcionar como um ecossistema de 16 experiências digitais independentes, sustentadas por uma infraestrutura técnica compartilhada.

A arquitetura deverá permitir que a Medassina mantenha consistência técnica, eficiência operacional e facilidade de manutenção sem sacrificar a identidade, a liberdade criativa ou a autonomia de cada congresso.
