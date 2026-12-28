# PROJECT ISOLATION
## Independência e Isolamento dos Projetos da Plataforma Medassina

**Versão:** 1.5  
**Status:** Aprovado  
**Localização:** `docs/architecture/project-isolation.md`  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os princípios e mecanismos de isolamento entre os 16 projetos da plataforma Medassina.

O objetivo é garantir que cada experiência digital possa ser desenvolvida, modificada, testada e publicada independentemente, sem provocar alterações inesperadas nos demais projetos.

A arquitetura deverá permitir:

- Desenvolvimento independente.
- Identidades visuais exclusivas.
- Estruturas de páginas independentes.
- Conteúdos isolados.
- Configurações próprias.
- Integrações independentes.
- Publicações seletivas.
- Controle de impactos de recursos compartilhados.
- Prevenção de regressões entre projetos.

O isolamento deverá existir tanto na organização do código quanto no comportamento final dos sites publicados.

Este documento detalha a independência e o isolamento dos projetos. Ele não cria decisões arquiteturais independentes e deverá respeitar `ENGINEERING.md`, `standards/`, `docs/architecture/overview.md`, `docs/architecture/monorepo-structure.md`, `docs/architecture/shared-resources.md` e `docs/architecture/static-architecture.md`.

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

`docs/architecture/overview.md` detalha a arquitetura geral. `docs/architecture/monorepo-structure.md` detalha a organização física do repositório. `docs/architecture/shared-resources.md` detalha o compartilhamento de recursos técnicos. `docs/architecture/static-architecture.md` detalha a arquitetura estática e a automação. Este documento detalha o isolamento entre os projetos. Nenhum deles pode contrariar `ENGINEERING.md` ou `standards/`.

## 3. Princípio fundamental

Os 16 projetos compartilham um repositório e uma infraestrutura técnica, mas não constituem uma única experiência digital.

Cada projeto deverá possuir autonomia suficiente para evoluir sem depender da estrutura interna dos demais.

O compartilhamento deverá ocorrer por meio de recursos técnicos explicitamente disponibilizados em `shared/`.

Não será permitido criar dependências diretas entre congressos ou entre um congresso e a estrutura interna do site institucional.

O site institucional também não deverá depender da estrutura interna de nenhum congresso.

## 4. Projetos abrangidos

A plataforma é composta por:

### 4.1. Site institucional

`site/medassina/`

Endereço público:

`https://medassina.com.br/`

Possui identidade visual, conteúdo, estrutura, configurações e ciclo de publicação próprios.

O site institucional não deverá receber automaticamente o contador regressivo nem o módulo de hotel parceiro dos congressos.

### 4.2. Sites dos congressos

`congressos/`

O diretório deverá permanecer nomeado `congressos/`. Não utilizar `congresses/`.

Contém os 15 projetos permanentes:

- CONEM — `congressos/conem/` — `https://medassina.com.br/conem/`
- CMED — `congressos/cmed/` — `https://medassina.com.br/cmed/`
- CPMED — `congressos/cpmed/` — `https://medassina.com.br/cpmed/`
- CGMED — `congressos/cgmed/` — `https://medassina.com.br/cgmed/`
- CAMED — `congressos/camed/` — `https://medassina.com.br/camed/`
- CAPMED — `congressos/capmed/` — `https://medassina.com.br/capmed/`
- CBAMED — `congressos/cbamed/` — `https://medassina.com.br/cbamed/`
- CBRMED — `congressos/cbrmed/` — `https://medassina.com.br/cbrmed/`
- CCEMED — `congressos/ccemed/` — `https://medassina.com.br/ccemed/`
- CCMED — `congressos/ccmed/` — `https://medassina.com.br/ccmed/`
- COGMED — `congressos/cogmed/` — `https://medassina.com.br/cogmed/`
- CPAMED — `congressos/cpamed/` — `https://medassina.com.br/cpamed/`
- CPRMED — `congressos/cprmed/` — `https://medassina.com.br/cprmed/`
- CSCMED — `congressos/cscmed/` — `https://medassina.com.br/cscmed/`
- CTEM — `congressos/ctem/` — `https://medassina.com.br/ctem/`

Cada congresso representa uma unidade independente de desenvolvimento e publicação.

Não serão criados diretórios, páginas principais ou URLs por ano ou edição.

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

## 5. Camadas de isolamento

O isolamento deverá considerar seis dimensões:

1. Código-fonte.
2. Identidade visual.
3. Conteúdo.
4. Configurações.
5. Integrações.
6. Publicação e execução.

Todas deverão ser tratadas como responsabilidades independentes.

Neste momento, o repositório já possui as logomarcas institucionais, as logomarcas dos congressos, o texto jurídico compartilhado, a toolchain de desenvolvimento com Node.js, npm e Vite e a infraestrutura compartilhada de estilos, componentes e utilitários. O CONEM possui piloto técnico em landing page única. Os demais projetos ainda são stubs. A publicação ainda não foi autorizada.

## 6. Isolamento do código-fonte

Cada projeto deverá possuir seus próprios arquivos de entrada e implementação.

### 6.1. Arquivos próprios

Cada projeto deverá manter:

- HTML de entrada.
- CSS.
- JavaScript.
- Assets.
- Conteúdos.
- Configurações.
- Arquivos de integração.

A estrutura interna poderá variar de acordo com as necessidades do projeto.

### 6.2. Proibição de dependências entre projetos

Não permitir:

- Importação de scripts de outro congresso.
- Importação de folhas de estilo de outro congresso.
- Referência a arquivos internos de outro projeto.
- Utilização de configurações privadas de outro congresso.
- Dependência de estruturas HTML pertencentes a outro projeto.
- Compartilhamento de variáveis globais entre projetos.

Quando houver necessidade de reutilização, o recurso deverá ser avaliado para inclusão em `shared/`, conforme `docs/architecture/shared-resources.md`.

### 6.3. Importações permitidas

As dependências deverão seguir preferencialmente esta direção:

```text
site/medassina/ ───────┐
                       │
congressos/conem/ ──────┤
                       │
congressos/cmed/ ───────┤
                       ├── shared/
congressos/cpmed/ ──────┤
                       │
congressos/.../ ────────┘
```

Os projetos poderão importar recursos compartilhados.

Os recursos compartilhados não poderão depender da estrutura interna dos projetos consumidores.

Nenhum congresso poderá importar arquivos internos de outro congresso.

O site institucional não poderá importar arquivos internos de um congresso.

## 7. Isolamento visual

Cada projeto deverá controlar integralmente sua própria identidade visual.

### 7.1. Estilos locais

Cada projeto deverá possuir seus próprios estilos para:

- Cores.
- Tipografia.
- Composição.
- Espaçamentos.
- Grid.
- Layout.
- Animações.
- Transições.
- Componentes específicos.
- Elementos de navegação.

### 7.2. CSS compartilhado

O CSS compartilhado deverá ser limitado a recursos técnicos ou estilos de componentes reutilizáveis.

Evitar seletores globais que provoquem alterações inesperadas em projetos consumidores.

Priorizar:

- Escopo de estilos.
- Classes específicas.
- Custom Properties.
- Prefixos ou convenções de nomenclatura.
- Componentes isolados.

Não permitir que a importação de um recurso compartilhado sobrescreva indiscriminadamente os estilos locais.

### 7.3. Identidades independentes

A identidade institucional Medassina e as identidades dos 15 congressos deverão permanecer independentes.

Uma alteração na paleta, tipografia ou direção de arte de um congresso não poderá alterar os demais.

As paletas oficiais institucionais e dos 15 congressos deverão seguir `standards/design-system.md`.

A logomarca institucional aprovada é `shared/assets/logos/LOGO_MEDASSINA.webp`. As quatro cores institucionais aprovadas são `#4E5A62`, `#48887B`, `#EC504A` e `#FFCC29`. A tipografia institucional permanece em aberto. A direção de arte institucional permanece em aberto.

As logomarcas de cada congresso permanecem em `congressos/<slug>/assets/logos/`.

Não utilizar o CONEM como template visual obrigatório para os demais congressos.

Não inventar cores, logotipos, tipografias ou elementos oficiais.

## 8. Isolamento de conteúdo

Cada projeto deverá manter seus próprios conteúdos oficiais.

Exemplos:

- Palestrantes.
- Programação.
- Minicursos.
- Editais.
- Datas.
- Valores.
- Patrocinadores.
- Hospedagem.
- Comunicados.
- Informações científicas.
- Dados da edição vigente.
- Publicações e arquivos de Anais.

### 8.1. Fonte única por projeto

Cada informação específica deverá possuir uma fonte de manutenção identificável.

Não duplicar informações oficiais em diferentes arquivos sem necessidade.

O conteúdo de uma edição deverá ser atualizado dentro do projeto permanente correspondente, sem criar diretórios por ano.

### 8.2. Proibição de compartilhamento indevido

Informações de um congresso não poderão ser utilizadas automaticamente por outro.

O conteúdo de uma edição anterior não deverá ser interpretado como informação atual de outro congresso.

A página permanente de Anais preserva downloads de edições anteriores do próprio congresso. Ela não autoriza apresentar uma edição encerrada como se fosse a vigente, nem criar URL por ano.

Os arquivos de publicação deverão permanecer em `congressos/<slug>/assets/publications/`. Os arquivos de um evento não deverão ser misturados com os de outro.

Não inventar datas, locais, palestrantes, preços, hotéis, links ou demais informações oficiais. Quando uma informação não estiver confirmada, ela deverá ser identificada como pendente.

### 8.3. Conteúdo jurídico compartilhado

O conteúdo localizado em:

`shared/content/legal/politicas.md`

constitui uma exceção de compartilhamento previamente aprovada.

O mesmo conteúdo jurídico será apresentado nos 15 congressos por meio do `LegalModal`.

O componente poderá ser utilizado pelo site institucional quando aplicável.

Alterações no documento exigem aprovação humana explícita.

O compartilhamento jurídico não autoriza o compartilhamento automático de outros conteúdos editoriais.

### 8.4. PublicationCard

O `PublicationCard` é um componente compartilhado de apresentação.

Os dados bibliográficos, capas e arquivos de cada publicação deverão permanecer no congresso correspondente.

O componente não poderá conter informações específicas de uma edição diretamente em seu código.

## 9. Isolamento de configurações

Cada projeto deverá possuir configurações independentes.

As configurações poderão abranger:

- Identificação do projeto.
- Edição vigente.
- URLs.
- Informações institucionais.
- Configurações visuais.
- Recursos habilitados.
- Integrações externas.
- Configurações de publicação.

### 9.1. Configuração de integrações

Cada congresso deverá manter seu próprio arquivo de configuração de integrações.

O site institucional também deverá possuir configuração independente.

Mesmo quando dois congressos utilizarem o mesmo fornecedor, suas configurações não deverão ser compartilhadas automaticamente.

### 9.2. Alterações

Uma alteração de configuração deverá afetar somente o projeto correspondente, exceto quando envolver um recurso compartilhado explicitamente identificado.

Credenciais privadas não poderão ser armazenadas no frontend ou no repositório.

Identificadores ou chaves públicas destinados ao frontend somente poderão ser utilizados quando o fornecedor documentar expressamente esse uso e houver controles de segurança apropriados, conforme `standards/security.md`.

## 10. Isolamento das integrações externas

As integrações deverão ser configuradas individualmente.

Exemplos:

- Plataformas de inscrição.
- Gateways de pagamento.
- Sistemas científicos.
- Plataformas externas de autenticação da área do congressista.
- WhatsApp.
- E-mail.
- Analytics.
- Pixels.
- Vídeos.
- Mapas.
- Formulários externos.

A plataforma não utilizará backend próprio, banco de dados próprio, Supabase ou sistema próprio de autenticação.

### 10.1. Responsabilidades

Cada projeto será responsável por seus próprios links, identificadores, configurações e comportamento de integração.

A indisponibilidade de uma integração não deverá comprometer o restante da experiência.

### 10.2. Falhas externas

Quando um serviço externo estiver indisponível:

- Apresentar mensagem adequada quando necessário.
- Preservar o restante do site.
- Evitar erros JavaScript que interrompam funcionalidades independentes.
- Não exibir informações falsas de disponibilidade.
- Não simular operações que não foram concluídas.

As integrações deverão respeitar `standards/integrations.md`.

## 11. Isolamento no processo de build

Os projetos deverão possuir processos de build ou preparação de publicação que permitam gerar seus arquivos estáticos individualmente.

Os comandos npm independentes de build por projeto estão implementados, conforme `docs/architecture/static-architecture.md`. Cada build gera `dist/<projeto>/`. Não inventar comandos diferentes dos implementados e testados.

O resultado publicado deverá continuar estático.

### 11.1. Build individual

Deverá ser possível gerar:

- Site institucional.
- CONEM.
- CMED.
- CPMED.
- Qualquer outro congresso.

Sem exigir a publicação simultânea dos 16 projetos.

### 11.2. Recursos compartilhados

Os recursos de `shared/` utilizados por um projeto deverão ser incorporados ao resultado final durante o build ou preparação da publicação.

O resultado publicado deverá possuir todos os arquivos necessários ao funcionamento daquele projeto.

Não deverá existir dependência de carregamento de recursos de desenvolvimento a partir do repositório central em tempo de execução.

### 11.3. Impactos

Quando um recurso compartilhado for modificado, todos os projetos consumidores deverão ser identificados e avaliados.

Um build individual não elimina a obrigação de testar os consumidores afetados por uma alteração compartilhada.

## 12. Isolamento de publicação

Cada projeto deverá possuir ciclo independente de publicação.

Será permitido:

- Publicar somente o site institucional.
- Publicar somente o CONEM.
- Publicar somente o CAMED.
- Publicar vários projetos em uma mesma operação.
- Atualizar recursos compartilhados e publicar apenas os projetos afetados, conforme a análise de dependências.

A publicação de um projeto não poderá substituir ou remover arquivos pertencentes aos demais.

Cada um dos 16 projetos deverá ser validado e aprovado individualmente.

### 12.1. Domínio e caminhos

O site institucional ocupará:

`https://medassina.com.br/`

Os congressos ocuparão caminhos permanentes, com HTTPS e barra final. Exemplos:

- `https://medassina.com.br/conem/`
- `https://medassina.com.br/cmed/`
- `https://medassina.com.br/cpmed/`
- `https://medassina.com.br/cgmed/`

Cada congresso é uma landing page na URL permanente. A única página adicional utiliza HTTPS e barra final:

- `https://medassina.com.br/conem/anais/`

Não criar páginas, pastas ou URLs separadas para Local, Hotel, Minicursos, Científico, Visão, Área do Congressista ou Ingresso. Área do Congressista é somente um botão para o backend externo.

Cada projeto deverá preservar seu caminho e suas URLs canônicas.

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

Não criar URLs, diretórios ou páginas principais por ano ou edição.

### 12.2. Segurança de publicação

A operação de publicação deverá impedir que um projeto sobrescreva arquivos de outro.

Os procedimentos deverão respeitar `standards/deployment.md`.

O deploy em produção dependerá de aprovação humana explícita.

## 13. Isolamento de CSS e JavaScript em execução

Os projetos deverão evitar conflitos entre recursos carregados.

### 13.1. CSS

Evitar:

- Estilos globais compartilhados sem justificativa.
- Seletores excessivamente abrangentes.
- Modificações de elementos sem escopo.
- Dependência de nomes genéricos que possam gerar conflitos.

### 13.2. JavaScript

Evitar:

- Variáveis globais desnecessárias.
- Inicializações duplicadas.
- Listeners sem controle de ciclo de vida.
- Dependências implícitas de elementos HTML.
- Eventos que afetem componentes não relacionados.
- Alterações de estado fora da responsabilidade do módulo.

Os módulos deverão inicializar apenas os comportamentos necessários ao projeto consumidor.

Os scripts deverão respeitar `standards/frontend-standards.md`.

## 14. Falhas e contenção de impactos

A arquitetura deverá reduzir a possibilidade de uma falha local afetar outros projetos.

Exemplos:

- Erro no JavaScript do CONEM não poderá modificar arquivos do CAMED.
- Alteração de paleta do CMED não poderá afetar o site institucional.
- Indisponibilidade da plataforma de inscrição de um congresso não deverá comprometer os demais.
- Falha em um componente não essencial não deverá interromper toda a página.
- Uma publicação individual não deverá remover arquivos de outro projeto.

O tratamento de erros deverá respeitar as responsabilidades de cada componente e módulo.

## 15. Dependências e recursos compartilhados

Os recursos de `shared/` deverão possuir consumidores identificáveis.

Antes de qualquer alteração, verificar:

1. Quais projetos utilizam o recurso?
2. Qual o impacto da mudança?
3. Há alterações visuais?
4. Há alterações funcionais?
5. Há impactos de acessibilidade?
6. Há impactos de desempenho?
7. Quais testes deverão ser executados?

Alterações compartilhadas deverão ser validadas nos projetos afetados.

O documento `docs/architecture/shared-resources.md` estabelece os critérios de compartilhamento e manutenção.

A aprovação de um componente compartilhado não significa aprovação automática de sua aplicação em todos os projetos.

## 16. Testes de isolamento

A arquitetura deverá possuir verificações para identificar dependências indevidas.

### 16.1. Testes estruturais

Verificar:

- Importações entre projetos.
- Referências a arquivos externos ao escopo permitido.
- Dependências circulares.
- Caminhos inválidos.
- Uso indevido de recursos compartilhados.

### 16.2. Testes funcionais

Verificar se uma alteração em um projeto não modifica o comportamento dos demais.

### 16.3. Testes visuais

Verificar se alterações de estilos locais ou compartilhados não provocam regressões inesperadas.

### 16.4. Testes de publicação

Verificar se a publicação de um projeto preserva os demais caminhos e arquivos.

### 16.5. Testes de regressão

Alterações em recursos compartilhados deverão considerar todos os projetos consumidores.

Os testes deverão seguir `standards/testing.md`, `standards/accessibility.md` e `standards/browser-compatibility.md`.

Um teste bem-sucedido em um projeto não substitui a validação dos demais projetos afetados.

## 17. Gestão de alterações

Toda alteração deverá ser classificada de acordo com seu alcance.

### 17.1. Alteração local

Afeta somente um projeto.

Deverá exigir validação daquele projeto.

### 17.2. Alteração compartilhada

Afeta um recurso de `shared/`.

Deverá exigir identificação e validação dos projetos consumidores.

### 17.3. Alteração estrutural

Afeta a arquitetura geral, a organização do monorepo ou os mecanismos de isolamento.

Deverá ser documentada e aprovada conforme a governança da plataforma.

Não realizar alterações estruturais sem justificativa e autorização apropriada.

## 18. Critérios de conformidade

Um projeto estará em conformidade com este documento quando:

- Possuir código-fonte próprio.
- Possuir identidade visual independente.
- Manter conteúdos locais.
- Possuir configurações próprias.
- Manter integrações independentes.
- Não importar arquivos internos de outros projetos.
- Utilizar recursos compartilhados de maneira controlada.
- Permitir build individual.
- Permitir publicação individual.
- Não provocar alterações inesperadas nos demais projetos.
- Possuir testes adequados de regressão.

## 19. Princípio fundamental

O isolamento é uma característica essencial da arquitetura Medassina.

O monorepo deverá proporcionar eficiência de desenvolvimento e manutenção sem transformar os 16 projetos em uma aplicação única e acoplada.

Cada experiência deverá possuir liberdade para evoluir, experimentar e publicar suas próprias soluções.

O compartilhamento deverá fortalecer a plataforma, nunca comprometer a autonomia de seus projetos.
