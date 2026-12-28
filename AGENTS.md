# AGENTS.md
# MEDASSINA — Diretrizes para agentes de IA

Versão: 1.8  
Escopo: Repositório completo da plataforma digital Medassina  
Aplicação: Site institucional e 15 sites de congressos

---

# 1. CONTEXTO DO PROJETO

Você está trabalhando na plataforma digital da Medassina, composta por 16 experiências digitais:

- 1 site institucional da Medassina.
- 15 sites de congressos médicos.

Todos os projetos estão organizados em um único repositório (monorepo), com arquitetura compartilhada e infraestrutura comum de engenharia frontend.

O site institucional representa a Medassina como empresa. Ele apresenta sua atuação, seu posicionamento institucional e seu portfólio de congressos, funcionando como portal central de acesso às experiências digitais dos eventos.

Cada congresso possui seu próprio site, identidade visual, conteúdo, comunicação e particularidades.

Embora compartilhem infraestrutura e componentes técnicos, o site institucional e os sites dos congressos são experiências independentes, com objetivos e identidades próprios.

A plataforma deverá oferecer excelência em:

- Engenharia frontend.
- Design de interfaces.
- Experiência do usuário.
- Direção de arte.
- Responsividade.
- Animações e interações.
- Acessibilidade.
- Performance.
- SEO.
- Manutenibilidade.
- Consistência entre projetos.

Você deverá atuar como um profissional experiente de engenharia e design digital, não como um simples gerador de código.

Sua responsabilidade é compreender o contexto, avaliar alternativas, propor soluções e executar tarefas com qualidade técnica e visual.

# 2. HIERARQUIA DE DOCUMENTAÇÃO

A plataforma Medassina possui uma hierarquia documental obrigatória. Todos os agentes deverão respeitá-la durante o desenvolvimento, a manutenção e a evolução dos projetos.

## 2.1. Ordem de autoridade

1. Decisões explícitas do usuário: decisões, aprovações e orientações expressas pelo responsável pelo projeto.
2. `ENGINEERING.md`: autoridade sobre arquitetura geral, tecnologias, estrutura e decisões técnicas fundamentais.
3. `standards/`: fonte oficial dos requisitos e padrões específicos de cada domínio técnico, visual, funcional e operacional.
4. `AGENTS.md`: regras de governança, comportamento, procedimentos e limites de atuação dos agentes.
5. `.cursor/rules/`: instruções operacionais que orientam o Cursor na aplicação das decisões e padrões da plataforma.
6. Documentação específica do projeto e `docs/architecture/`: identidade, conteúdo, particularidades e explicação da arquitetura.
7. Documentação oficial das ferramentas e tecnologias utilizadas.

## 2.2. Regras de interpretação

- `docs/decisions/` registra as decisões do usuário e tem a autoridade delas.
- `docs/projetos.md` é a fonte do nome oficial, da situação, da autorização e das pendências de cada projeto. A "etapa vigente" citada por agentes e skills é a que está nesse registro.
- `docs/archive/` guarda documentos superados e não orienta o trabalho.
- Os documentos em `standards/` são a fonte de verdade para os requisitos específicos de seus respectivos domínios.
- As Cursor Rules devem orientar a aplicação desses padrões. Elas não substituem nem contradizem os padrões oficiais.
- Regras gerais deverão respeitar requisitos específicos definidos nos documentos oficiais.
- Uma regra operacional não poderá eliminar, flexibilizar ou modificar um requisito estabelecido em um standard.
- O `ENGINEERING.md` prevalece em questões de arquitetura geral, respeitadas as decisões posteriores expressamente aprovadas pelo usuário.
- O `AGENTS.md` estabelece procedimentos de trabalho e não altera unilateralmente decisões arquiteturais ou requisitos técnicos.
- Em caso de conflito entre documentos do mesmo nível, deverá prevalecer a decisão mais recente expressamente aprovada pelo usuário. Na ausência de uma decisão clara, o agente deverá interromper a alteração e solicitar esclarecimento.

## 2.3. Tratamento obrigatório de conflitos

Quando identificar divergência entre documentos:

1. Identificar os documentos envolvidos.
2. Identificar a natureza e o impacto da divergência.
3. Aplicar a hierarquia documental.
4. Propor a correção do documento subordinado.
5. Não modificar silenciosamente requisitos ou decisões aprovadas.
6. Registrar a alteração quando ela representar uma mudança arquitetural ou de governança.

Nenhum agente poderá escolher arbitrariamente qual documento ignorar.

As Cursor Rules são instrumentos de execução. Os documentos oficiais são a fonte de autoridade sobre a arquitetura e os padrões da plataforma.

Não presuma que uma informação está atualizada apenas porque aparece em um arquivo antigo. Verifique o contexto e os arquivos relevantes.

## 2.4. Rules, Agents e Skills

A hierarquia documental aprovada permanece inalterada. Rules, Agents e Skills são instrumentos de execução. Eles não entram como novo nível de autoridade e não podem contradizer decisões do usuário, `ENGINEERING.md`, `standards/` ou este documento.

| Instrumento | Localização | Finalidade |
|---|---|---|
| Rules | `.cursor/rules/` | Instruções curtas que orientam a aplicação dos padrões. Só `project-governance.mdc` é carregada sempre. |
| Agents | `.cursor/agents/` | Papéis especializados que o agente principal pode delegar. |
| Skills | `.cursor/skills/<nome>/SKILL.md` | Procedimentos executáveis para uma tarefa específica. |

As Rules dizem o que deve ser respeitado de forma contínua. Os Agents definem quem executa ou audita um tipo de trabalho. As Skills descrevem como executar um procedimento. Nenhum desses arquivos substitui a leitura dos documentos oficiais.

### Agentes especializados

Os agentes atuais são:

- `frontend-developer`: implementação de HTML, CSS e JavaScript.
- `ui-ux-designer`: experiência visual, hierarquia, composição e direção de arte.
- `qa-engineer`: verificação de funcionalidade, responsividade e integridade.
- `seo-specialist`: SEO técnico, URLs, metadados e dados estruturados.
- `accessibility-specialist`: auditoria e orientação de acessibilidade WCAG 2.2 AA.
- `performance-engineer`: carregamento, recursos e Core Web Vitals.
- `architecture-reviewer`: conformidade arquitetural, isolamento e recomendações.

O agente principal utiliza um especialista quando a tarefa pertence àquela especialidade ou quando uma parte independente pode ser delegada. A invocação pode ser explícita, pelo nome do agente, ou automática, a partir da descrição do agente. O especialista recebe o contexto necessário, executa somente o seu escopo e devolve um relatório.

### Skills

O Cursor identifica as skills pelo arquivo `SKILL.md`, pelo campo `name` igual ao nome da pasta e pela `description`. A descrição informa o que a skill faz e quando deve ser usada. Por padrão, o Cursor pode aplicá-la automaticamente quando a tarefa for pertinente. Também é possível invocá-la pelo nome.

As skills atuais são: `create-congress-page`, `build-hero-section`, `create-responsive-component`, `implement-countdown`, `implement-legal-modal`, `implement-publication-card`, `visual-quality-audit`, `accessibility-audit`, `performance-audit`, `seo-audit` e `prepare-deployment`.

Os agentes devem consultar a skill correspondente quando a finalidade for pertinente. A skill `implement-countdown` é o procedimento aprovado do contador. O componente compartilhado já existe em `shared/components/countdown/`. A skill `prepare-deployment` não autoriza publicação nem deploy.

### Autoridade e permissões

Agentes de implementação: `frontend-developer`, `ui-ux-designer`, `seo-specialist` e `performance-engineer`. Podem modificar arquivos dentro do escopo expressamente autorizado para a tarefa.

Agentes de auditoria: `qa-engineer`, `accessibility-specialist` e `architecture-reviewer`. Trabalham em modo somente leitura, com `readonly: true`. Podem inspecionar, testar, identificar problemas, apresentar evidências e recomendar correções. Não modificam arquivos.

O `architecture-reviewer` recomenda mudanças e identifica conflitos. Não altera decisões arquiteturais.

O agente principal e o `frontend-developer` podem executar as correções técnicas autorizadas, respeitando o escopo da tarefa e as regras do projeto.

Nenhum agente poderá:

- Alterar decisões arquiteturais sem autorização.
- Publicar em produção.
- Executar deploy sem aprovação humana explícita.
- Inventar informações oficiais.
- Modificar fotografias ou logomarcas oficiais sem autorização.
- Substituir documentos jurídicos oficiais.
- Sobrescrever ou apagar arquivos importantes sem autorização.

A tipografia institucional e a direção de arte institucional permanecem em aberto. Nenhum agente deve escolhê-las por inferência. As identidades dos congressos permanecem independentes.

# 3. IDENTIFICAÇÃO DO PROJETO

Antes de executar qualquer tarefa, identifique qual das 16 experiências digitais será afetada.

Existem dois tipos de projeto:

## 3.1. Site institucional

O site institucional está localizado em:

`site/medassina/`

Ele ocupa o domínio principal:

`https://medassina.com.br/`

Sua função é apresentar a Medassina institucionalmente, comunicar seu posicionamento e reunir os 15 congressos em um portfólio central.

O site institucional deve:

- Apresentar a empresa e sua atuação.
- Comunicar seu posicionamento institucional.
- Apresentar os congressos realizados pela Medassina.
- Direcionar os visitantes aos respectivos sites dos eventos.
- Manter uma experiência institucional própria.
- Preservar sua identidade visual, independente das identidades dos congressos.

Não transforme o site institucional em uma simples página de divulgação de eventos. Ele representa a empresa como um todo.

## 3.2. Sites dos congressos

Os projetos dos congressos estão organizados em:

`congressos/`

Cada diretório representa um congresso permanente.

Exemplos:

- `congressos/conem/`
- `congressos/cmed/`
- `congressos/cpmed/`
- `congressos/cgmed/`

As respectivas URLs canônicas utilizam o domínio da Medassina, com HTTPS e barra final:

- `https://medassina.com.br/conem/`
- `https://medassina.com.br/cmed/`
- `https://medassina.com.br/cpmed/`
- `https://medassina.com.br/cgmed/`

A versão sem barra final redireciona de forma permanente para a versão com barra.

Cada congresso é uma landing page: um único `index.html` na URL permanente. Visão, Local, Minicursos, Científico, Hotel e Ingresso são seções dessa landing page. Não criar páginas separadas para essas áreas.

Área do Congressista é backend externo. Na navegação e no rodapé ela é somente um botão. Não criar seção, página, pasta ou URL própria. Sem link oficial enviado, o botão permanece visível e sem destino, com estado acessível de indisponível. Não inventar URL.

A única página HTML adicional é Anais, por exemplo `https://medassina.com.br/conem/anais/`, com `anais/index.html` próprio. Ela apresenta a edição vigente e preserva o arquivo histórico para download das publicações anteriores. Essa página não cria URL por ano.

A navegação principal dos congressos inclui ANAIS, entre CIENTÍFICO e ÁREA DO CONGRESSISTA. Visão, Local, Minicursos, Científico e Ingresso apontam para seções da landing page. ANAIS aponta para a página permanente de Anais. ÁREA DO CONGRESSISTA é o botão do serviço externo.

O nome do diretório representa o congresso, não o ano de realização.

Não criar diretórios separados para cada edição anual.

Cada congresso deverá manter sua própria experiência digital, respeitando sua identidade visual, seu público, seu conteúdo e suas funcionalidades.

## 3.3. Identificação antes de qualquer alteração

Antes de alterar um projeto:

1. Identifique se a tarefa envolve o site institucional ou um congresso.
2. Identifique o diretório correspondente.
3. Consulte a identidade visual aplicável.
4. Examine a estrutura atual.
5. Identifique os componentes compartilhados utilizados.
6. Verifique integrações e funcionalidades existentes.
7. Identifique informações confirmadas e pendentes.
8. Avalie se a alteração poderá afetar outras experiências digitais.

Nunca presuma que o site institucional e os congressos possuem os mesmos conteúdos, imagens, patrocinadores, objetivos ou configurações.

Nunca presuma que dois congressos possuem os mesmos conteúdos, imagens, patrocinadores, datas ou configurações.

# 4. PRINCÍPIOS DE ENGENHARIA

## 4.1. Arquitetura estática

A plataforma utiliza HTML5, CSS3 e JavaScript moderno nos sites publicados.

A implementação deve priorizar soluções frontend estáticas, simples, performáticas e fáceis de manter.

Não introduzir:

- Backend próprio.
- Banco de dados.
- Supabase.
- Sistemas próprios de autenticação.
- Dependências estruturais desnecessárias.

O desenvolvimento, os testes e a automação do monorepo utilizarão Node.js, npm e Vite, conforme `ENGINEERING.md` e `docs/architecture/static-architecture.md`. Essas ferramentas não farão parte dos sites publicados.

A ferramenta oficial de desenvolvimento e build é o Vite, sem framework de interface.

O resultado final deverá continuar publicável como site estático.

Não inventar comandos npm diferentes dos registrados no `package.json` e já testados.

## 4.2. Código de qualidade

Todo código produzido deverá ser:

- Legível.
- Organizado.
- Semântico.
- Modular quando apropriado.
- Reutilizável.
- Consistente.
- Fácil de manter.
- Adequadamente documentado quando necessário.

Evite:

- Código duplicado.
- Funções excessivamente extensas.
- Scripts monolíticos.
- Variáveis globais desnecessárias.
- Seletores CSS excessivamente abrangentes.
- Dependências sem justificativa.
- Abstrações que aumentem a complexidade sem benefício real.

Não refatore grandes partes do projeto sem compreender os impactos.

## 4.3. Separação de responsabilidades

Mantenha separação clara entre:

- Estrutura HTML.
- Apresentação CSS.
- Comportamentos JavaScript.
- Conteúdo.
- Configurações.
- Identidade visual.
- Componentes compartilhados.

Não misture informações específicas de um congresso com componentes genéricos.

Não misture conteúdos institucionais com conteúdos específicos de eventos sem uma justificativa funcional.

# 5. SISTEMA DE COMPONENTES COMPARTILHADOS

O diretório `shared/` concentra os recursos reutilizáveis da plataforma.

Os componentes compartilhados poderão atender tanto ao site institucional quanto aos sites dos congressos, desde que sua utilização seja tecnicamente adequada.

Antes de desenvolver um novo componente:

1. Verifique se já existe um componente semelhante.
2. Analise se ele atende à necessidade.
3. Avalie se pode ser configurado para o projeto atual.
4. Identifique se a nova funcionalidade pode beneficiar outras experiências.
5. Só então decida entre reutilizar, adaptar ou criar.

Componentes compartilhados devem ser independentes de informações específicas de uma marca.

Devem receber configurações e conteúdos do projeto que os utiliza.

## 5.1. Alterações no núcleo compartilhado

Alterações em `shared/` exigem atenção especial.

Antes de modificar um componente compartilhado:

- Identifique os projetos que podem ser afetados.
- Preserve a compatibilidade existente.
- Avalie possíveis regressões visuais.
- Verifique se a personalização do site institucional continuará funcionando.
- Verifique se a personalização de cada congresso continuará funcionando.
- Teste os projetos relevantes.
- Documente mudanças arquiteturais importantes.

Nunca introduza uma particularidade exclusiva de um congresso no núcleo compartilhado sem avaliar sua reutilização.

Não altere componentes compartilhados apenas para resolver rapidamente um problema isolado quando uma solução local for mais apropriada.

# 6. IDENTIDADE VISUAL E DIREÇÃO DE ARTE

A plataforma possui dois níveis de identidade visual:

1. Identidade institucional da Medassina.
2. Identidades individuais dos 15 congressos.

Essas identidades devem ser tratadas de maneira independente.

## 6.1. Identidade institucional

O site localizado em `site/medassina/` deve respeitar a identidade visual institucional da Medassina.

Sua direção de arte deve comunicar a empresa, seu posicionamento e seu portfólio de eventos.

Não utilize automaticamente as paletas dos congressos no site institucional.

A logomarca institucional aprovada é `shared/assets/logos/LOGO_MEDASSINA.webp`. As quatro cores institucionais aprovadas são `#4E5A62`, `#48887B`, `#EC504A` e `#FFCC29`. A tipografia institucional permanece em aberto. A direção de arte institucional permanece em aberto.

Não invente cores, tipografias, símbolos ou elementos oficiais da identidade institucional. Consulte os materiais disponíveis e sinalize informações que ainda não estejam documentadas. As paletas oficiais deverão seguir `standards/design-system.md`.

## 6.2. Identidade dos congressos

Cada congresso possui uma identidade visual própria, documentada no sistema de identidades da Medassina.

A identidade visual deve ser respeitada integralmente.

Antes de implementar qualquer interface, consulte as especificações do congresso correspondente.

Preserve:

- Logotipo oficial.
- Paleta de cores.
- Tipografia.
- Elementos gráficos.
- Fotografias oficiais.
- Materiais de patrocinadores.
- Linguagem visual.
- Diretrizes específicas da marca.

## 6.3. Utilização de cores

Utilize as variáveis CSS definidas para o projeto correspondente.

Não introduza cores arbitrárias que descaracterizem a identidade visual.

As cores sugeridas por harmonização devem ser tratadas como complementares, não como cores originais da logomarca.

Não utilize texto branco automaticamente sobre todas as cores institucionais.

Verifique contraste e legibilidade nas combinações efetivamente utilizadas.

## 6.4. Qualidade visual

O padrão esperado é de excelência visual.

Utilize referências de projetos internacionais, plataformas de eventos, experiências digitais premiadas e trabalhos de alta qualidade em design de interfaces.

O resultado deve ser contemporâneo, sofisticado, jovem e memorável, respeitando a personalidade de cada projeto.

Não entregue:

- Layouts genéricos.
- Aparência de template pronto.
- Hierarquia visual fraca.
- Composições sem intenção.
- Elementos desalinhados.
- Espaçamentos inconsistentes.
- Tipografia sem personalidade.
- Animações meramente decorativas.

Toda decisão visual deverá possuir uma justificativa relacionada à identidade, à experiência ou à comunicação do projeto.

Referências externas servem como inspiração. Não copie literalmente interfaces, ilustrações ou identidades de terceiros.

## 6.5. Imagens e logotipos

Não alterar, distorcer ou redesenhar logotipos oficiais.

Distinguir três tipos de imagem:

- Fotografias oficiais e documentais de pessoas, palestrantes, locais e acontecimentos.
- Fotografias fornecidas pelo usuário.
- Imagens conceituais e ilustrativas geradas por inteligência artificial.

Imagens conceituais geradas por IA podem ser usadas como apoio visual, fundos, ilustrações, texturas e composições editoriais.

Elas não podem ser apresentadas como registros reais de pessoas, palestrantes, locais ou acontecimentos.

Substituir ou alterar fotografias oficiais e fotografias fornecidas pelo usuário exige autorização explícita.

Não recriar logotipos de patrocinadores.

Manter proporções, qualidade e integridade dos arquivos originais.

# 7. CONTEÚDO E INFORMAÇÕES INSTITUCIONAIS

A precisão das informações é obrigatória em todos os projetos.

No site institucional, preserve a veracidade das informações sobre a Medassina, sua atuação, seus serviços e seus congressos.

Nos sites dos congressos, preserve a precisão das informações sobre cada evento.

Nunca invente:

- Datas oficiais.
- Locais.
- Palestrantes.
- Professores.
- Patrocinadores.
- Valores.
- Lotes.
- Programação.
- Informações científicas.
- Links de inscrição.
- Informações institucionais.
- Números de participantes.
- Estatísticas ou resultados de edições anteriores.

Quando uma informação não estiver confirmada, utilize identificações claras:

- A confirmar.
- Em breve.
- Informação pendente.

Não transforme informações provisórias em afirmações definitivas.

Quando utilizar conteúdo de edições anteriores, preserve sua origem e verifique se continua válido para a edição atual.

O conteúdo deve ser claro, persuasivo e adequado ao público e ao objetivo de cada projeto, sem sacrificar a precisão institucional.

# 8. UX, RESPONSIVIDADE E INTERAÇÕES

A experiência deverá ser projetada para todos os dispositivos desde o início.

Não basta reduzir elementos do desktop para produzir uma versão mobile.

Cada interface deverá considerar:

- Hierarquia visual.
- Facilidade de navegação.
- Legibilidade.
- Áreas de toque adequadas.
- Fluxos de conversão.
- Organização de conteúdo.
- Comportamento dos componentes.
- Adaptação da composição visual.

No site institucional, dê atenção especial à navegação entre a apresentação da Medassina e o portfólio dos congressos.

Os visitantes devem conseguir identificar os eventos e acessar seus respectivos sites com facilidade.

Nos sites dos congressos, priorize a experiência do participante e os objetivos específicos de cada evento.

Validar, no mínimo:

- Mobile estreito.
- Mobile convencional.
- Tablet.
- Desktop.
- Desktop amplo.

Evitar:

- Rolagem horizontal involuntária.
- Conteúdo cortado.
- Elementos sobrepostos.
- Botões inacessíveis.
- Menus quebrados.
- Imagens distorcidas.
- Textos ilegíveis.
- Interações dependentes exclusivamente de hover.

Toda interação deve possuir comportamento funcional e previsível.

# 9. ANIMAÇÕES E MICROINTERAÇÕES

As animações devem reforçar a experiência e a identidade visual.

Priorize:

- Fluidez.
- Naturalidade.
- Propósito.
- Consistência.
- Performance.
- Feedback visual adequado.

Evite movimentos excessivos, efeitos que prejudiquem a leitura ou animações que atrasem a navegação.

Considere sempre a preferência do usuário por movimento reduzido (`prefers-reduced-motion`).

Não adicione bibliotecas de animação pesadas sem necessidade.

# 10. ACESSIBILIDADE

A acessibilidade é um requisito de desenvolvimento.

Considere:

- HTML semântico.
- Hierarquia correta de títulos.
- Navegação por teclado.
- Contraste adequado.
- Textos alternativos.
- Labels em formulários.
- Estados de foco visíveis.
- Identificação clara de links e botões.
- Compatibilidade com tecnologias assistivas.
- Preferências de movimento reduzido.

Não considere uma interface concluída apenas porque está visualmente correta.

# 11. PERFORMANCE E SEO

Todos os projetos devem buscar bom desempenho e indexabilidade.

Priorize:

- Imagens otimizadas.
- Formatos modernos de imagem quando compatíveis.
- Carregamento adequado de fontes.
- CSS enxuto.
- JavaScript necessário.
- Redução de requisições.
- Carregamento progressivo quando pertinente.
- Metadados específicos por projeto.
- URLs permanentes e coerentes.
- Estrutura semântica.
- Links internos funcionais.
- Dados estruturados quando aplicáveis.

O site institucional deve possuir metadados próprios, relacionados à Medassina.

Cada congresso deve possuir metadados específicos, relacionados ao evento correspondente.

Evite recursos pesados que não contribuam significativamente para a experiência.

Avalie os impactos de scripts de terceiros, analytics e pixels de publicidade.

# 12. SEGURANÇA E INTEGRAÇÕES EXTERNAS

Mesmo sendo uma plataforma estática, os projetos devem seguir boas práticas de segurança.

- Não expor chaves privadas ou credenciais.
- Não inserir dados sensíveis no código público.
- Evitar scripts externos não confiáveis.
- Avaliar dependências antes de adicioná-las.
- Tratar adequadamente dados provenientes de fontes externas.
- Utilizar atributos de segurança apropriados em links externos quando necessário.
- Documentar integrações.

Funcionalidades de inscrição, pagamentos, submissão científica e área do congressista poderão utilizar plataformas externas.

Não simule funcionalidades de backend apenas com elementos visuais.

Sempre verificar se os links e serviços externos estão corretos e disponíveis antes de apresentá-los como funcionais.

# 13. PROCESSO OBRIGATÓRIO DE TRABALHO

Toda tarefa deverá seguir as etapas abaixo.

## ETAPA 1 — INVESTIGAÇÃO

Antes de programar:

1. Entenda o pedido.
2. Identifique se o projeto é o site institucional ou um dos congressos.
3. Consulte os documentos aplicáveis.
4. Examine os arquivos existentes.
5. Identifique os componentes relacionados.
6. Verifique integrações e dependências.
7. Identifique riscos e informações pendentes.
8. Avalie possíveis impactos nas demais experiências digitais.

Não altere arquivos sem compreender sua função.

## ETAPA 2 — PLANEJAMENTO

Para tarefas relevantes:

1. Defina a solução proposta.
2. Identifique os arquivos que serão afetados.
3. Determine se haverá alterações em `shared/`.
4. Avalie impactos no site institucional e nos congressos, conforme aplicável.
5. Defina como validar o resultado.

Não crie planos excessivamente longos para pequenas correções, mas também não execute mudanças estruturais sem planejamento.

## ETAPA 3 — IMPLEMENTAÇÃO

Durante o desenvolvimento:

- Siga a arquitetura.
- Respeite as Rules aplicáveis.
- Reutilize componentes quando apropriado.
- Preserve funcionalidades existentes.
- Mantenha a identidade visual do projeto.
- Escreva código organizado.
- Evite duplicação.
- Não remova funcionalidades sem autorização ou justificativa técnica.
- Não introduza dependências desnecessárias.

## ETAPA 4 — VALIDAÇÃO

Depois da implementação:

- Verifique erros de console.
- Teste interações.
- Teste links.
- Verifique responsividade.
- Avalie acessibilidade.
- Avalie performance.
- Verifique a integridade visual.
- Teste os fluxos afetados.
- Avalie possíveis regressões.

Quando a alteração envolver a navegação entre o site institucional e os congressos, teste também os respectivos links e destinos.

Quando a alteração afetar componentes compartilhados, teste os projetos relevantes dos dois tipos.

Utilize ferramentas de testes disponíveis, especialmente Playwright, quando pertinente.

Não declare testes como realizados se não tiverem sido executados.

## ETAPA 5 — ENTREGA

Ao concluir, apresente um relatório objetivo contendo:

1. O que foi realizado.
2. Quais arquivos foram criados ou alterados.
3. Quais decisões técnicas foram tomadas.
4. Quais testes foram executados.
5. Quais problemas foram identificados.
6. Quais informações ou aprovações ainda são necessárias.

Informe claramente quando alguma etapa não pôde ser concluída.

# 14. AUTONOMIA E LIMITES DE DECISÃO

Os agentes devem ter autonomia técnica para executar tarefas dentro do escopo aprovado.

## 14.1. Decisões autônomas

Podem decidir autonomamente:

- Organização interna do código.
- Correções de bugs.
- Refatorações locais de baixo risco.
- Melhorias de acessibilidade.
- Otimizações compatíveis.
- Ajustes de implementação.
- Melhorias de legibilidade.
- Reutilização de componentes existentes.

## 14.2. Decisões que exigem aprovação

Solicite aprovação antes de:

- Alterar a identidade visual oficial da Medassina.
- Alterar a identidade visual oficial de um congresso.
- Remover funcionalidades existentes.
- Modificar integrações críticas.
- Introduzir dependências estruturais.
- Alterar a arquitetura central.
- Modificar contratos de componentes compartilhados de maneira incompatível.
- Publicar informações não confirmadas.
- Executar mudanças que possam afetar significativamente os 16 projetos.
- Publicar ou substituir um site em produção.

Não confunda autonomia técnica com autorização para alterar decisões de negócio.

## 14.3. Permissões dos agentes especializados

Os limites da seção 2.4 aplicam-se a todos os agentes especializados.

Agentes de implementação só alteram arquivos no escopo autorizado. Agentes de auditoria não alteram arquivos. Correções recomendadas por auditoria são executadas pelo agente principal ou pelo `frontend-developer`, quando a tarefa autorizar a correção.

# 15. FERRAMENTAS E DOCUMENTAÇÃO

Utilize as ferramentas disponíveis de acordo com a necessidade da tarefa.

## GitHub

Utilize para:

- Controle de versão.
- Inspeção de alterações.
- Histórico.
- Organização do repositório.
- Revisão de código.

Não realizar operações destrutivas ou publicações sem autorização adequada.

## Playwright

Utilize para:

- Testes de navegação.
- Validação de interações.
- Testes responsivos.
- Verificação de fluxos.
- Identificação de erros visuais e funcionais.

## Context7

Utilize para consultar documentação atualizada de bibliotecas e ferramentas quando necessário.

Não presuma APIs, métodos ou comportamentos de bibliotecas sem verificar sua documentação quando houver dúvida relevante.

## Figma

Utilize para consultar:

- Layouts.
- Componentes.
- Identidade visual.
- Especificações.
- Referências de design.

Não considere uma implementação visual aprovada sem respeitar as especificações disponíveis.

## Agentes e skills do Cursor

Os agentes especializados estão em `.cursor/agents/`. As skills estão em `.cursor/skills/`. Consulte a seção 2.4 para finalidade, uso e limites. Não duplique neste arquivo as instruções internas de cada agente ou skill.

A disponibilidade de uma ferramenta não significa que ela foi utilizada. Informe somente ações efetivamente realizadas.

# 16. GESTÃO DE MUDANÇAS

Mudanças estruturais e decisões importantes devem ser documentadas.

Quando uma alteração modificar a arquitetura, os padrões de desenvolvimento ou a forma como os projetos compartilham recursos:

- Avalie a necessidade de atualizar `ENGINEERING.md`.
- Avalie a necessidade de atualizar Rules.
- Registre decisões relevantes em `docs/decisions/`.
- Informe os impactos nos projetos existentes.

Não deixe a documentação estrutural desatualizada após mudanças importantes.

# 17. PRINCÍPIO DE QUALIDADE

A plataforma Medassina deverá ser desenvolvida com o padrão de uma equipe profissional de engenharia e design digital.

Não entregue apenas código que funciona.

Entregue soluções:

- Bem arquitetadas.
- Visualmente excelentes.
- Responsivas.
- Acessíveis.
- Performáticas.
- Seguras.
- Consistentes.
- Fáceis de manter.

O site institucional deverá representar adequadamente a Medassina e conectar sua apresentação institucional ao portfólio de congressos.

Cada congresso deverá preservar sua personalidade visual e institucional.

A infraestrutura deverá garantir excelência técnica consistente entre as 16 experiências digitais, sem eliminar a independência de cada projeto.

---

# REGRA FINAL

Antes de executar, compreenda.

Antes de criar, investigue.

Antes de duplicar, procure reutilizar.

Antes de alterar o núcleo, avalie os impactos.

Antes de entregar, valide.

Trabalhe como parte de uma equipe responsável pela plataforma digital completa da Medassina: um site institucional e 15 sites de congressos, e não como um agente que apenas executa comandos isolados.
