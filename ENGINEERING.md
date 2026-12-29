# ENGINEERING.md
# MEDASSINA — Plataforma Digital de Congressos

Versão: 1.10  
Status: Documento central de arquitetura  
Domínio principal: https://medassina.com.br/  
Projetos: 1 site institucional + 15 sites de congressos  
Arquitetura: Shared  
Repositório: Monorepo  
Stack publicada: HTML, CSS e JavaScript  
Ferramentas de desenvolvimento: Node.js, npm e Vite  
Publicação: Sites estáticos organizados por rota

---

## 1. Visão do projeto

A Medassina possui um ecossistema digital composto por um site institucional próprio e 15 sites de congressos médicos.

O site institucional, acessível por `https://medassina.com.br/`, será o ponto central da presença digital da empresa. Ele apresentará a Medassina, sua atuação, seus projetos e o conjunto de congressos que organiza.

Os 15 congressos terão sites próprios, acessíveis por rotas permanentes dentro do mesmo domínio.

O objetivo é construir uma infraestrutura compartilhada de engenharia frontend, capaz de sustentar todas essas experiências digitais com alto padrão técnico, visual e de experiência do usuário.

Cada congresso possui identidade visual, conteúdo, público e particularidades próprias. O site institucional, por sua vez, terá identidade e objetivos de comunicação próprios da marca Medassina.

A arquitetura deverá permitir:

- Reutilização de componentes e funcionalidades.
- Manutenção centralizada.
- Identidade visual institucional independente.
- Identidade visual independente para cada congresso.
- Evolução contínua dos sites.
- Publicação e atualização individual dos projetos.
- Padronização técnica entre as experiências digitais.
- Redução de duplicação de código.
- Navegação integrada entre o site institucional e os congressos.

A plataforma não deverá produzir 15 sites visualmente iguais. Deverá produzir 15 experiências digitais próprias, além de um site institucional, sustentadas por uma mesma infraestrutura de engenharia.

## 1.1. Hierarquia documental

A plataforma possui uma hierarquia documental obrigatória:

1. Decisões explícitas do usuário.
2. `ENGINEERING.md`, para arquitetura geral, tecnologias, estrutura e decisões técnicas fundamentais.
3. `standards/`, fonte oficial dos requisitos de cada domínio.
4. `AGENTS.md`, para governança, procedimentos e limites dos agentes.
5. `.cursor/rules/`, instruções operacionais de execução.
6. Documentação específica do projeto e `docs/architecture/`, que explica a arquitetura sem criar requisitos.
7. Documentação oficial das ferramentas e tecnologias utilizadas.

`docs/decisions/` registra as decisões explícitas do usuário e tem a autoridade delas. `docs/projetos.md` é a fonte do nome oficial, da situação e da autorização de cada projeto. `docs/archive/` guarda documentos superados, sem autoridade.

As Cursor Rules orientam a aplicação dos padrões. Elas não substituem, flexibilizam nem contradizem `standards/` ou este documento.

Os agentes especializados em `.cursor/agents/` e as skills em `.cursor/skills/` são instrumentos de execução. Eles não constituem um nível adicional da hierarquia documental.

Em conflito entre documentos do mesmo nível, prevalece a decisão mais recente expressamente aprovada pelo usuário. Sem decisão clara, a alteração deverá ser interrompida e o esclarecimento solicitado.

## 2. Estrutura do ecossistema digital

O ecossistema será composto por dois tipos de projeto.

### 2.1. Site institucional da Medassina

O site institucional será o projeto principal do domínio:

`https://medassina.com.br/`

Sua função será apresentar a Medassina como empresa e reunir seus congressos em um ambiente institucional.

Deverá contemplar, conforme a estratégia de comunicação:

- Apresentação institucional da Medassina.
- História e posicionamento da empresa.
- Atuação e especialidades.
- Apresentação dos congressos.
- Catálogo dos 15 eventos.
- Acesso aos sites individuais dos congressos.
- Informações de contato.
- Outros conteúdos institucionais pertinentes.

O site institucional deverá possuir identidade visual própria, alinhada ao posicionamento da marca Medassina.

Ele não deverá utilizar automaticamente a identidade visual de nenhum dos congressos.

A apresentação dos eventos deverá respeitar a identidade individual de cada congresso, utilizando seus respectivos nomes, logotipos e elementos visuais.

### 2.2. Sites individuais dos congressos

Cada congresso terá um site próprio, com conteúdo, identidade visual e funcionalidades específicas.

As rotas permanentes canônicas, absolutas, com HTTPS e barra final, serão:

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

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

O slug representa o congresso, não uma edição anual.

Cada congresso deverá possuir uma URL principal permanente, que representará todas as suas edições ao longo dos anos.

Não criar pastas, páginas, diretórios ou URLs específicas por ano ou edição.

Exemplos:

- Correto: `https://medassina.com.br/conem/`
- Incorreto: `https://medassina.com.br/conem/2026/`
- Incorreto: `https://medassina.com.br/conem/2027/`

A atualização de uma edição deverá ocorrer dentro do mesmo projeto e da mesma rota.

A página permanente deverá ser atualizada integralmente a cada nova edição, incluindo datas, local, programação, palestrantes, inscrições, hotel parceiro, imagens, metadados e dados estruturados.

Não manter páginas principais de edições anteriores como parte da arquitetura padrão.

Não apresentar informações de edições encerradas como se fossem atuais.

Cada congresso é uma landing page: um único `index.html` na URL permanente, por exemplo `https://medassina.com.br/conem/`. Visão, Local, Minicursos, Científico, Hotel e Ingresso são seções dessa landing page. A navegação desses itens aponta para âncoras da própria landing, por exemplo `https://medassina.com.br/conem/#local`.

Área do Congressista é um serviço externo de backend. Na navegação e no rodapé ela aparece somente como botão. Não criar seção na landing, página HTML, pasta ou URL própria. Enquanto o link oficial não for enviado, o botão permanece visível e sem destino, com estado acessível de indisponível, conforme a seção 13 de `standards/content-management.md`. Não inventar URL.

Não criar páginas, pastas ou URLs separadas para Local, Hotel, Minicursos, Científico, Visão, Área do Congressista ou Ingresso.

A única página HTML adicional de cada congresso é Anais. Cada congresso possui `anais/index.html` e a URL permanente, por exemplo `https://medassina.com.br/conem/anais/`. Essa página destaca a edição vigente e preserva o arquivo histórico para download das publicações anteriores. Os congressistas precisam baixar documentos de edições anteriores. Anais não autoriza URL, diretório ou página principal por ano.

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
- Seção ou módulo de hotel parceiro, mesmo quando as informações estiverem pendentes. Nesse caso, apresentar: "Informações sobre hospedagem em breve". Não inventar hotel, tarifas, cupons, condições ou links.
- `LegalModal` compartilhado no rodapé, apresentando o conteúdo de `shared/content/legal/politicas.md`.
- Página permanente de Anais.
- Componente compartilhado `PublicationCard` para publicações e downloads.

O site institucional não deverá receber automaticamente o contador regressivo nem o módulo de hotel parceiro.

O objetivo é concentrar a relevância, os links e a autoridade de cada congresso em seu endereço permanente.

Os slugs deverão ser únicos, permanentes, em letras minúsculas e sem acentos.

## 3. Decisões arquiteturais fundamentais

### 3.1. Arquitetura compartilhada

O projeto utilizará uma arquitetura compartilhada.

Componentes, estilos, comportamentos e padrões que possam ser reutilizados deverão ser desenvolvidos no núcleo comum.

As particularidades do site institucional e de cada congresso permanecerão em seus respectivos projetos.

A reutilização deverá facilitar a manutenção sem limitar a criatividade e a identidade visual de cada experiência.

### 3.2. Stack estática

A tecnologia dos sites publicados será:

- HTML5.
- CSS3.
- JavaScript moderno.

A arquitetura deverá gerar sites estáticos, publicáveis na infraestrutura de hospedagem da Medassina.

Não haverá backend próprio como requisito estrutural.

Não utilizar Supabase, bancos de dados ou sistemas próprios de autenticação.

Bibliotecas e ferramentas adicionais poderão ser utilizadas quando houver justificativa técnica clara.

Para desenvolvimento, testes e automação do monorepo, serão utilizados Node.js e npm. Essas ferramentas existirão apenas no ambiente de desenvolvimento e preparação. Elas não farão parte dos sites publicados e não transformarão a hospedagem em servidor de aplicação.

O monorepo deverá utilizar comandos npm padronizados para desenvolvimento, build e testes de cada projeto, conforme `docs/architecture/static-architecture.md`.

Um processo de build leve deverá ser utilizado para organizar, preparar e publicar os arquivos estáticos, desde que o resultado final seja composto por arquivos estáticos.

A ferramenta oficial de desenvolvimento e build é o Vite, sem framework de interface. React, Vue, Next.js e outros frameworks de interface não fazem parte da arquitetura.

A implementação atual utiliza Node.js, npm e Vite. Os comandos oficiais estão no `package.json` da raiz e detalhados em `docs/architecture/static-architecture.md` e no `README.md`.

### 3.3. Monorepo

O site institucional e os 15 congressos serão mantidos em um único repositório GitHub.

O monorepo deverá separar claramente:

- Núcleo de engenharia compartilhado.
- Site institucional da Medassina.
- Projetos individuais dos congressos.
- Componentes reutilizáveis.
- Identidades visuais.
- Configurações individuais.
- Conteúdos institucionais e dos congressos.
- Documentação e padrões técnicos.

### 3.4. Domínio e URLs

O domínio principal da plataforma será:

`https://medassina.com.br/`

O site institucional ocupará a raiz do domínio:

`https://medassina.com.br/`

Cada congresso terá uma rota permanente, identificada por seu slug.

Exemplos:

- `https://medassina.com.br/conem/`
- `https://medassina.com.br/cmed/`
- `https://medassina.com.br/cpmed/`
- `https://medassina.com.br/cgmed/`

A forma canônica das páginas dos congressos usa URL absoluta com HTTPS e barra final. A versão sem barra final deverá redirecionar de forma permanente para a versão com barra. Canonical, sitemap e links internos deverão respeitar essa forma canônica.

O domínio e as rotas deverão funcionar como um ecossistema integrado.

O visitante deverá conseguir acessar o site institucional e navegar até qualquer congresso por meio de seus respectivos links.

Não criar domínios diferentes para os congressos sem decisão expressa.

Não utilizar o ano ou a edição como parte da URL, do slug ou da estrutura de pastas.

Cada congresso terá uma URL principal permanente. A página correspondente deverá ser atualizada a cada nova edição, sem divisão por ano.

A landing page e a página de Anais utilizam barra final. A página de Anais preserva downloads históricos e não cria URL por ano. Não criar outras páginas internas para as seções da landing.

## 4. Estrutura do monorepo

Estrutura inicial proposta:

    medassina-congressos/
    │
    ├── ENGINEERING.md
    ├── AGENTS.md
    ├── README.md
    ├── package.json
    ├── scripts/
    │
    ├── .cursor/
    │   ├── rules/
    │   ├── agents/
    │   └── skills/
    │
    ├── shared/
    │   ├── components/
    │   ├── styles/
    │   ├── assets/
    │   ├── content/
    │   └── utilities/
    │
    ├── standards/
    │   ├── design-system.md
    │   ├── visual-identity.md
    │   ├── frontend-standards.md
    │   ├── accessibility.md
    │   ├── performance.md
    │   ├── seo.md
    │   ├── content-management.md
    │   ├── security.md
    │   ├── integrations.md
    │   ├── deployment.md
    │   ├── testing.md
    │   └── browser-compatibility.md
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
        ├── archive/
        ├── decisions/
        ├── operations/
        ├── qa/
        ├── references/
        └── projetos.md

A pasta `site/medassina/` representa exclusivamente o site institucional.

A pasta `congressos/` contém os 15 projetos individuais.

A pasta `shared/content/` concentra conteúdos reutilizáveis da plataforma. O arquivo `shared/content/legal/politicas.md` é a fonte oficial dos textos jurídicos apresentados pelo `LegalModal` compartilhado. Esses textos não devem ser duplicados em cada congresso.

O arquivo `package.json` da raiz e o diretório `scripts/` concentrarão a automação centralizada do monorepo.

O `package.json`, o `package-lock.json` e o diretório `scripts/` já existem na raiz do monorepo. A saída de build de cada projeto é gerada em `dist/<projeto>/`.

A estrutura poderá evoluir durante a implementação, mas deverá preservar a separação entre núcleo compartilhado, site institucional e projetos dos congressos.

### 4.1. Rules, Agents e Skills

O diretório `.cursor/` organiza três instrumentos distintos:

- `.cursor/rules/`: instruções operacionais persistentes.
- `.cursor/agents/`: sete agentes especializados de implementação ou auditoria.
- `.cursor/skills/`: onze skills com procedimentos para páginas, componentes, auditorias e preparação de publicação.

A finalidade, o uso e os limites desses instrumentos estão em `AGENTS.md`. Este documento não duplica as instruções internas de cada agente ou skill.

Agentes de auditoria operam em modo somente leitura. Agentes de implementação só alteram arquivos no escopo autorizado. Nenhum agente publica em produção, executa deploy sem aprovação humana, inventa informação oficial ou altera arquitetura por iniciativa própria.

A skill `implement-countdown` descreve o procedimento do contador regressivo. O componente compartilhado já existe em `shared/components/countdown/`. A skill `prepare-deployment` apenas prepara uma futura publicação e não autoriza deploy.

## 5. Núcleo compartilhado

A pasta `shared/` concentrará os recursos reutilizáveis.

Exemplos:

- Cabeçalho e navegação.
- Rodapé.
- Botões.
- Cards.
- Seções institucionais.
- Componentes de programação.
- Componentes de palestrantes.
- Galerias.
- Depoimentos.
- Patrocinadores.
- Animações.
- Interações.
- Utilitários JavaScript.
- Padrões de responsividade.

Componentes compartilhados não deverão conter informações específicas de um congresso ou da identidade institucional da Medassina.

Deverão receber dados, configurações e identidade visual do projeto que os utiliza.

A reutilização entre o site institucional e os congressos deverá ocorrer somente quando houver compatibilidade real de finalidade, apresentação e comportamento.

Não forçar a utilização de um mesmo componente quando as necessidades forem diferentes.

## 6. Projetos individuais

### 6.1. Site institucional

O projeto institucional ficará em:

`site/medassina/`

Deverá possuir:

- Estrutura HTML.
- Estilos específicos.
- Scripts específicos, quando necessários.
- Logotipo institucional.
- Configuração de identidade visual da Medassina.
- Conteúdos institucionais.
- Imagens e materiais gráficos.
- Metadados e SEO.
- Links para os congressos.
- Configurações de publicação.

Sua identidade visual deverá ser documentada separadamente das identidades dos congressos.

### 6.2. Sites dos congressos

Cada diretório dentro de `congressos/` representa um congresso permanente.

Cada projeto deverá possuir:

- Estrutura HTML.
- Estilos específicos.
- Scripts específicos, quando necessários.
- Imagens e materiais gráficos.
- Logotipo oficial.
- Configuração de identidade visual.
- Conteúdos institucionais.
- Metadados e SEO.
- Links externos e integrações.
- Configurações de publicação.

O nome da pasta deverá corresponder ao slug utilizado na URL.

Exemplo:

`congressos/conem/` corresponde a `https://medassina.com.br/conem/`.

O ano e a edição não deverão fazer parte do nome da pasta nem da URL do congresso ou de Anais. O conteúdo da página de Anais identifica o ano de cada publicação.

Cada congresso deverá possuir a landing page em `index.html` e a página permanente de Anais, com navegação ANAIS, edição vigente e arquivo histórico para download, utilizando o componente compartilhado `PublicationCard`.

Cada congresso deverá possuir também o contador regressivo no Hero, abaixo da navegação, a seção ou o módulo de hotel parceiro e o `LegalModal` compartilhado no rodapé. Quando as informações do hotel estiverem pendentes, apresentar: "Informações sobre hospedagem em breve". Não inventar informações.

## 7. Sistema central de identidades visuais

O sistema de identidade visual é uma parte fundamental da arquitetura.

A plataforma terá 16 contextos de identidade visual:

- Uma identidade institucional da Medassina.
- Quinze identidades individuais dos congressos.

Cada congresso possui uma paleta própria, baseada em sua logomarca.

A fonte oficial e completa das paletas dos 15 congressos é `standards/design-system.md`. Esse documento registra, para cada congresso, as quatro cores da identidade, as cores de fundo, as cores de texto, a identificação das cores originais e a identificação das cores complementares sugeridas.

`ENGINEERING.md` não mantém tabela detalhada concorrente dessas paletas.

### 7.1. Regras de utilização

1. As cores originais da logomarca devem ser preservadas.
2. Cores sugeridas podem complementar a identidade visual.
3. Cores sugeridas não devem ser apresentadas como originais da marca.
4. A cor primária deverá orientar a identidade visual geral.
5. A cor secundária deverá complementar a composição.
6. As cores terciária e quaternária poderão ser utilizadas em destaques, detalhes, estados e elementos gráficos.
7. A distribuição das cores deverá respeitar a composição de cada projeto.
8. Não é obrigatório utilizar as quatro cores em todas as seções.
9. O contraste deverá ser validado para cada combinação de texto e fundo.
10. Não utilizar texto branco automaticamente sobre todas as cores institucionais.

A referência de distribuição inicial é:

- 60%: fundo claro ou cor predominante.
- 30%: cor secundária.
- 10%: cor de destaque.

Essa proporção é uma orientação, não uma regra rígida de composição.

### 7.2. Identidade visual institucional da Medassina

O site principal deverá utilizar a identidade visual oficial da Medassina.

Essa identidade deverá ser documentada separadamente das paletas dos congressos.

Elementos já aprovados:

- Logomarca: `shared/assets/logos/LOGO_MEDASSINA.webp`.
- Primária: `#4E5A62`.
- Secundária: `#48887B`.
- Terciária: `#EC504A`.
- Quaternária: `#FFCC29`.

A logomarca e as quatro cores institucionais estão aprovadas.

A tipografia institucional permanece em aberto.

A direção de arte institucional permanece em aberto.

Não inventar esses elementos como se já fossem diretrizes oficiais. Não preencher essas lacunas por inferência.

Não inventar cores institucionais, logotipos ou elementos gráficos para preencher informações ainda não documentadas.

O site institucional não deverá adotar automaticamente a paleta de nenhum congresso.

### 7.3. Paletas oficiais dos 15 congressos

As paletas oficiais e completas dos 15 congressos estão documentadas em `standards/design-system.md`.

Esse documento é a fonte oficial desses valores. Ele registra, para cada congresso:

- As quatro cores da identidade.
- As cores de fundo.
- As cores de texto.
- A identificação das cores originais.
- A identificação das cores complementares sugeridas.

A implementação deverá consultar `standards/design-system.md`. Não duplicar essas paletas em `ENGINEERING.md` como fonte concorrente.

### 7.4. Implementação das paletas

As paletas deverão ser implementadas por meio de variáveis CSS específicas de cada projeto.

Os valores oficiais deverão ser carregados a partir de `standards/design-system.md`.

Exemplo conceitual de nomenclatura das variáveis:

    :root {
      --brand-primary: /* valor oficial do congresso */;
      --brand-secondary: /* valor oficial do congresso */;
      --brand-tertiary: /* valor oficial do congresso */;
      --brand-quaternary: /* valor oficial do congresso */;

      --page-background: /* valor oficial do congresso */;
      --text-primary: /* valor oficial do congresso */;
    }

O núcleo compartilhado deverá consumir variáveis sem depender de códigos hexadecimais específicos de um congresso.

Os nomes das variáveis devem ser consistentes entre todos os projetos.

A identidade visual de um congresso não poderá alterar involuntariamente a de outro ou a identidade institucional da Medassina.

### 7.5. Acessibilidade cromática

O contraste deverá ser validado na implementação, com base nas paletas oficiais de `standards/design-system.md`.

Como regra:

- Texto corrido deverá buscar contraste WCAG AA de pelo menos 4,5:1.
- Texto grande deverá buscar pelo menos 3:1.
- Não utilizar branco sobre cores que não atinjam o contraste necessário.
- Utilizar as cores de texto e fundo definidas para cada congresso em `standards/design-system.md`.
- Validar também combinações entre cores institucionais, não apenas texto branco.

A acessibilidade deverá ser validada nas combinações efetivamente utilizadas na interface.

## 8. Identidade visual independente

O site institucional deverá preservar a identidade visual oficial da Medassina.

Cada congresso deverá preservar:

- Logotipo oficial.
- Paleta de cores.
- Tipografia.
- Linguagem visual.
- Fotografias.
- Elementos gráficos.
- Estilo de composição.
- Particularidades da marca.

O núcleo compartilhado deverá permitir personalização sem exigir alterações estruturais nos componentes.

Não impor uma aparência genérica aos projetos.

Não misturar elementos de identidade visual entre o site institucional e os congressos sem uma justificativa de comunicação e aprovação.

## 9. Independência e publicação

Embora estejam no mesmo repositório e domínio, o site institucional e os 15 congressos deverão possuir processos de desenvolvimento e publicação organizados.

A alteração em um congresso não deverá modificar automaticamente o conteúdo dos demais projetos.

A alteração em um congresso também não deverá modificar automaticamente o site institucional.

O processo de publicação deverá permitir selecionar individualmente cada projeto e gerar os respectivos arquivos estáticos.

O desenvolvimento, o build e os testes deverão utilizar a interface de comandos npm definida em `docs/architecture/static-architecture.md`, preservando a independência dos 16 projetos.

A hospedagem inicial será na Hostinger, utilizando:

- A raiz do domínio para o site institucional, em `https://medassina.com.br/`.
- As rotas permanentes canônicas, com HTTPS e barra final, para os 15 congressos.

A configuração de build, publicação e roteamento deverá garantir que cada endereço entregue o projeto correto.

A publicação de um projeto deverá preservar as rotas e os recursos dos demais.

## 10. Integrações externas

O site institucional e os sites dos congressos poderão utilizar serviços externos para funcionalidades que não fazem parte do frontend institucional.

Exemplos:

- Plataforma de inscrições.
- Área do congressista.
- Submissão de trabalhos científicos.
- Pagamentos.
- Formulários externos.
- Mapas.
- Vídeos.
- Analytics.
- Pixels de publicidade.

As integrações deverão ser documentadas individualmente.

Não simular funcionalidades que dependam de backend utilizando apenas elementos visuais sem funcionamento real.

## 11. Design e experiência

A referência estética deverá considerar plataformas internacionais de eventos, projetos premiados em design digital e referências de alta qualidade visual.

O padrão desejado é contemporâneo, sofisticado, jovem e memorável.

O site institucional deverá transmitir o posicionamento e a credibilidade da Medassina.

Os sites dos congressos deverão apresentar direções de arte próprias, adequadas ao público e à identidade de cada evento.

Cada projeto deverá apresentar:

- Direção de arte própria.
- Hierarquia visual bem definida.
- Composição intencional.
- Tipografia expressiva.
- Uso estratégico de imagens.
- Microinterações.
- Animações funcionais.
- Transições consistentes.
- Experiência mobile cuidadosamente projetada.

Referências como Awwwards poderão orientar a pesquisa visual, mas não deverão ser copiadas literalmente.

## 12. Performance e acessibilidade

Todos os projetos deverão considerar:

- Core Web Vitals.
- Otimização de imagens.
- Carregamento progressivo quando pertinente.
- Redução de scripts desnecessários.
- Carregamento adequado de fontes.
- Contraste de cores.
- Textos alternativos.
- Navegação por teclado.
- Estados de foco.
- Respeito à preferência por movimento reduzido.

O objetivo é equilibrar impacto visual e desempenho.

## 13. Controle de qualidade

Antes da publicação de cada projeto, deverão ser realizados testes de:

- Responsividade.
- Navegação.
- Links internos e externos.
- Funcionamento dos botões.
- Formulários e integrações.
- Compatibilidade entre navegadores.
- Acessibilidade.
- Performance.
- SEO.
- Integridade visual.
- Correto funcionamento da rota correspondente.

Os testes deverão considerar os principais tamanhos de tela e os fluxos mais importantes de cada projeto.

Também deverão ser testados os caminhos de navegação entre o site institucional e os congressos.

## 14. Evolução da arquitetura

A arquitetura deverá evoluir de maneira controlada.

Mudanças no núcleo compartilhado precisam considerar os impactos em todos os projetos.

Uma melhoria não poderá ser considerada concluída sem avaliar:

- Compatibilidade com os demais congressos.
- Compatibilidade com o site institucional.
- Possíveis efeitos colaterais.
- Necessidade de atualização dos projetos existentes.
- Regressões visuais ou funcionais.

Decisões arquiteturais relevantes deverão ser registradas em `docs/decisions/`.

## 15. Primeiro projeto-piloto

O primeiro projeto será:

CONEM — Congresso Nordestino de Estudantes de Medicina.

Sua rota permanente canônica será:

`https://medassina.com.br/conem/`

O CONEM será utilizado para validar:

- Estrutura do monorepo.
- Organização dos projetos.
- Componentes compartilhados.
- Sistema de identidade visual.
- Configuração de cores.
- Padrões de desenvolvimento.
- Responsividade.
- Performance.
- Fluxo de publicação.

O site da edição anterior será utilizado como referência histórica e de conteúdo, não como limite para a qualidade visual e técnica da nova versão.

Informações ainda não confirmadas deverão ser identificadas como pendentes ou apresentadas como "A confirmar" e "Em breve".

O desenvolvimento do CONEM não deverá impor sua identidade visual ao site institucional ou aos demais congressos.

## 16. Regra fundamental

A Medassina deverá possuir uma plataforma de engenharia compartilhada para 16 experiências digitais:

- Um site institucional da Medassina.
- Quinze sites individuais de congressos.

O site institucional será o ponto central de apresentação da empresa e de acesso ao seu ecossistema de congressos.

Os sites dos congressos serão experiências digitais independentes, com identidades visuais e conteúdos próprios.

O objetivo é produzir experiências digitais com excelência técnica consistente, mantendo a personalidade institucional da Medassina e a individualidade de cada congresso.
