# TESTING STANDARDS
## Padrões de Testes da Plataforma Digital Medassina

**Versão:** 1.1  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os padrões de testes, validação e controle de qualidade dos 16 projetos da plataforma digital Medassina.

O objetivo é garantir que cada experiência digital funcione corretamente, preserve sua identidade visual, apresente informações confiáveis e mantenha estabilidade após alterações.

Os testes deverão identificar problemas antes que eles cheguem ao ambiente de produção.

A estratégia deverá contemplar:

- Testes automatizados.
- Testes funcionais.
- Testes visuais.
- Testes responsivos.
- Testes de acessibilidade.
- Testes de desempenho.
- Testes de SEO.
- Testes de segurança.
- Testes de integrações.
- Testes de regressão.
- Validação humana.

## 2. Princípios fundamentais

### 2.1. Testar continuamente

Os testes deverão acompanhar todo o processo de desenvolvimento.

Não concentrar a validação apenas no momento da publicação.

### 2.2. Testar cada projeto individualmente

O site institucional e os 15 congressos deverão possuir validação própria.

A aprovação de um projeto não representa aprovação automática dos demais.

### 2.3. Testar o resultado real

Não considerar que uma implementação está correta apenas porque o código parece adequado.

É necessário verificar seu comportamento no navegador e, quando aplicável, no ambiente publicado.

### 2.4. Automatizar o que for possível

Testes repetitivos e verificações objetivas deverão ser automatizados sempre que isso trouxer confiabilidade e eficiência.

A automação não deverá substituir a avaliação humana de qualidade visual, editorial e experiência do usuário.

### 2.5. Evitar regressões

Toda alteração deverá considerar seus possíveis impactos sobre funcionalidades existentes.

Uma melhoria não poderá comprometer recursos que já funcionavam corretamente.

## 3. Categorias de testes

A estratégia deverá contemplar diferentes níveis de validação.

| Categoria | Finalidade |
|---|---|
| Testes estáticos | Identificar problemas no código |
| Testes funcionais | Verificar comportamentos e interações |
| Testes visuais | Conferir composição e identidade |
| Testes responsivos | Validar diferentes dimensões de tela |
| Testes de acessibilidade | Verificar inclusão e usabilidade |
| Testes de desempenho | Avaliar velocidade e estabilidade |
| Testes de SEO | Verificar estrutura e indexação |
| Testes de segurança | Identificar vulnerabilidades |
| Testes de integração | Verificar serviços externos |
| Testes de regressão | Garantir que alterações não quebrem recursos existentes |

## 4. Testes estáticos e de código

Os projetos deverão possuir verificações automatizadas de qualidade do código.

Quando aplicável, utilizar:

- Validadores HTML.
- Linters.
- Formatadores.
- Verificadores de CSS.
- Analisadores de JavaScript.
- Verificadores de dependências.
- Analisadores de vulnerabilidades.
- Verificadores de links e referências.

### 4.1. HTML

Verificar:

- Estrutura válida.
- Elementos semânticos.
- Hierarquia de títulos.
- Atributos obrigatórios.
- Identificadores duplicados.
- Links e referências.
- Elementos obsoletos.
- Problemas de acessibilidade estrutural.

### 4.2. CSS

Verificar:

- Erros de sintaxe.
- Regras inválidas.
- Seletores problemáticos.
- Duplicações desnecessárias.
- Variáveis inexistentes.
- Referências quebradas.
- Estilos que possam afetar outros projetos.

### 4.3. JavaScript

Verificar:

- Erros de sintaxe.
- Variáveis não utilizadas.
- Referências inexistentes.
- Imports inválidos.
- Problemas de módulos.
- Tratamento de erros.
- Dependências desnecessárias.
- Possíveis vulnerabilidades.

### 4.4. Arquivos e referências

Verificar:

- Imagens inexistentes.
- Fontes ausentes.
- Arquivos não encontrados.
- Links internos quebrados.
- Caminhos incorretos.
- Recursos externos indisponíveis.

Os testes deverão respeitar os caminhos finais de publicação de cada projeto.

## 5. Testes funcionais

Toda funcionalidade interativa deverá ser testada.

### 5.1. Navegação

Verificar:

- Menu principal.
- Menu mobile.
- Links internos.
- Links externos.
- Navegação entre seções.
- Navegação entre páginas.
- Botão de retorno ao topo, quando existente.
- Comportamento de menus expansíveis.

### 5.2. Hero e contador regressivo

Verificar:

- Apresentação correta.
- Títulos.
- Chamadas para ação.
- Imagens e vídeos.
- Comportamento responsivo.
- Contador regressivo.
- Data de referência.
- Encerramento da contagem.
- Ausência de valores negativos.

O contador deverá consumir a data oficial da edição vigente.

### 5.3. Inscrições

Verificar:

- Destino do botão.
- Correspondência entre lote e link.
- Abertura correta da plataforma externa.
- Mensagens de disponibilidade.
- Comportamento de inscrições encerradas.

Não considerar uma inscrição concluída apenas porque o usuário clicou no botão.

A confirmação deverá ser responsabilidade da plataforma externa.

### 5.4. Científico

Verificar:

- Acesso ao edital.
- Download de templates.
- Links de submissão.
- Informações sobre modalidades.
- Prazos.
- Arquivos.
- Orientações.

### 5.5. Anais

Verificar:

- Apresentação da edição atual.
- Capas.
- Dados bibliográficos.
- Links de download.
- Histórico.
- Correspondência entre edição e arquivo.
- Integridade dos documentos.

### 5.6. Minicursos

Verificar:

- Apresentação das atividades.
- Informações de instrutores.
- Horários.
- Descrições.
- Valores, quando aplicáveis.
- Links de inscrição.

### 5.7. Hotel parceiro

Verificar:

- Apresentação do hotel.
- Fotografias.
- Endereço.
- Tarifas.
- Condições.
- Código promocional.
- Link de reserva.

Quando as informações estiverem pendentes, verificar a apresentação de:

"Informações sobre hospedagem em breve"

### 5.8. Área do Congressista

Verificar que a Área do Congressista aparece somente como botão na navegação e no rodapé.

Quando o link oficial tiver sido enviado, verificar o direcionamento correto ao serviço externo.

Enquanto o link não existir, o botão permanece visível e sem destino. Não inventar URL.

Não testar ou implementar mecanismos próprios de autenticação no frontend.

Não aceitar página, pasta, seção da landing ou URL própria para essa área.

### 5.9. Formulários e contatos

Verificar:

- Campos.
- Validação.
- Mensagens de erro.
- Mensagens de sucesso.
- Integração externa.
- Comportamento mobile.
- Tratamento de falhas.

Não simular confirmação de envio quando o serviço externo não tiver confirmado o recebimento.

## 6. Testes visuais

A inspeção visual será obrigatória em todos os projetos.

O objetivo é verificar se o resultado implementado corresponde à direção de arte e à identidade visual aprovadas.

### 6.1. Identidade visual

Conferir:

- Logomarca.
- Paleta de cores.
- Tipografia.
- Composição.
- Imagens.
- Elementos gráficos.
- Ícones.
- Tratamento de fotografias.
- Estilo de botões.
- Cards.
- Seções.
- Rodapé.

### 6.2. Integridade visual

Verificar:

- Elementos desalinhados.
- Sobreposições.
- Textos cortados.
- Imagens distorcidas.
- Proporções incorretas.
- Espaçamentos inconsistentes.
- Quebras de composição.
- Contrastes inadequados.
- Elementos fora da área visível.

### 6.3. Direção de arte

A avaliação deverá considerar a identidade própria de cada projeto.

Não exigir que os 15 congressos apresentem a mesma estética.

A consistência técnica deverá coexistir com a liberdade visual estabelecida em `standards/visual-identity.md`.

### 6.4. Capturas de tela

A inspeção visual deverá utilizar capturas de tela das páginas relevantes.

Quando houver alterações visuais significativas, comparar a versão atual com a versão de referência ou com a composição aprovada.

Registrar diferenças relevantes.

As capturas deverão contemplar diferentes larguras de tela, conforme os padrões responsivos.

## 7. Testes responsivos

Todos os projetos deverão ser testados em diferentes dimensões.

### 7.1. Larguras de referência

| Categoria | Largura |
|---|---:|
| Mobile pequeno | 320 px |
| Mobile | 360 px |
| Mobile | 375 px |
| Mobile | 390 px |
| Mobile amplo | 430 px |
| Tablet | 768 px |
| Tablet amplo | 1024 px |
| Desktop | 1280 px |
| Desktop amplo | 1440 px |
| Telas grandes | 1920 px |

Não é necessário testar exclusivamente esses tamanhos.

Também deverão ser avaliadas larguras intermediárias quando houver elementos que possam apresentar problemas.

### 7.2. Elementos prioritários

Verificar especialmente:

- Navegação.
- Hero.
- Contador.
- Títulos.
- Botões.
- Cards.
- Programação.
- Tabelas.
- Formulários.
- Galerias.
- Mapas.
- Rodapé.

### 7.3. Comportamento

Verificar:

- Ausência de rolagem horizontal indevida.
- Legibilidade.
- Hierarquia visual.
- Espaçamentos.
- Tamanho dos elementos interativos.
- Adaptação de imagens.
- Menus.
- Quebras de conteúdo.

### 7.4. Dispositivos reais

Sempre que possível, complementar os testes de navegador com verificações em dispositivos reais.

Priorizar aparelhos móveis, especialmente para páginas com navegação complexa, formulários ou animações.

## 8. Testes de acessibilidade

Os testes deverão seguir `standards/accessibility.md`.

Referência: WCAG 2.2 nível AA.

Verificar:

- Navegação por teclado.
- Ordem de foco.
- Contraste.
- Textos alternativos.
- Hierarquia de títulos.
- Semântica HTML.
- Rótulos de formulários.
- Mensagens de erro.
- Estados de componentes.
- Leitores de tela.
- Movimento reduzido.
- Ampliação de conteúdo.
- Foco visível.

Ferramentas automatizadas poderão ser utilizadas como apoio.

A aprovação não deverá depender exclusivamente de uma ferramenta automática.

A avaliação humana continuará obrigatória.

## 9. Testes de desempenho

Os testes deverão seguir `standards/performance.md`.

Verificar:

- LCP.
- INP.
- CLS.
- Carregamento inicial.
- Peso dos recursos.
- Imagens.
- Fontes.
- JavaScript.
- CSS.
- Vídeos.
- Animações.
- Integrações externas.

### 9.1. Lighthouse

Executar avaliações mobile e desktop.

A referência de excelência para Performance Mobile será 90+.

Resultados inferiores deverão ser analisados e tecnicamente justificados.

Uma pontuação inferior a 90 não será automaticamente impeditiva, desde que os requisitos fundamentais sejam atendidos e a exceção seja documentada e aprovada.

### 9.2. Repetibilidade

Não utilizar uma única execução como diagnóstico definitivo.

Quando houver variação significativa, repetir os testes em condições comparáveis.

Registrar os resultados relevantes.

## 10. Testes de SEO

Os testes deverão seguir `standards/seo.md`.

Verificar:

- Title.
- Meta description.
- H1.
- Hierarquia de headings.
- Canonical.
- Open Graph.
- Sitemap.
- Robots.txt.
- URLs.
- Links internos.
- Dados estruturados.
- Indexabilidade.
- Imagens.
- Conteúdo atualizado.

### 10.1. URLs permanentes

Verificar se os caminhos dos congressos continuam permanentes e se a forma canônica utiliza barra final.

Verificar se a versão sem barra final redireciona de forma permanente para a versão com barra.

Não permitir a introdução acidental de anos ou edições nas URLs principais.

A página permanente de Anais deverá permanecer acessível, com downloads da edição vigente e do histórico, sem criar URL por ano.

Cada congresso deverá permanecer uma landing page única. Não permitir páginas, pastas ou URLs próprias para Visão, Local, Minicursos, Científico, Hotel, Ingresso ou Área do Congressista.

### 10.2. Dados estruturados

Validar os dados estruturados e confirmar se correspondem às informações efetivamente publicadas.

Não permitir datas, locais ou preços fictícios.

## 11. Testes de segurança

Os testes deverão seguir `standards/security.md`.

Verificar:

- Exposição de credenciais.
- Dependências vulneráveis.
- Manipulação insegura do DOM.
- Entradas não validadas.
- Links externos.
- Formulários.
- Arquivos públicos.
- Configuração HTTPS.
- Cabeçalhos de segurança.
- Scripts externos.
- Informações pessoais.

Credenciais privadas não poderão aparecer em arquivos distribuídos ao navegador ou no repositório público.

Problemas críticos de segurança deverão impedir a publicação.

## 12. Testes de integrações

Os testes deverão seguir `standards/integrations.md`.

Verificar:

- Links de inscrição.
- Plataformas de pagamento.
- Submissão científica.
- Área do congressista.
- WhatsApp.
- E-mail.
- Analytics.
- Pixels.
- Vídeos.
- Mapas.
- Reservas de hotel.
- Formulários externos.

### 12.1. Falhas externas

Simular ou avaliar situações de indisponibilidade quando possível.

Verificar se o site continua acessível e se apresenta mensagens adequadas.

Não apresentar confirmações falsas.

### 12.2. Independência

Verificar se alterações nas integrações de um congresso não modificam as configurações dos outros projetos.

## 13. Testes de regressão

Testes de regressão deverão ser executados após alterações que possam afetar funcionalidades existentes.

Especial atenção para:

- Componentes compartilhados.
- Navegação.
- Layout.
- Tokens visuais.
- Scripts globais.
- Configurações de publicação.
- Integrações.
- Estrutura de arquivos.

### 13.1. Componentes compartilhados

Quando um componente de `shared/` for modificado:

1. Identificar os projetos que o utilizam.
2. Identificar os comportamentos afetados.
3. Executar os testes correspondentes.
4. Inspecionar visualmente os projetos afetados.
5. Registrar os resultados.

Não considerar que a aprovação em um projeto garante funcionamento nos demais.

### 13.2. Regressão visual

Alterações em componentes compartilhados deverão ser comparadas com referências visuais anteriores quando aplicável.

Identificar mudanças inesperadas em espaçamento, cores, tipografia, dimensões e comportamento.

## 14. Testes automatizados

A automação deverá ser utilizada sempre que oferecer benefício real.

Ferramentas poderão incluir:

- Playwright.
- Vitest.
- Lighthouse.
- axe-core.
- HTML validators.
- Linters.
- Verificadores de links.
- GitHub Actions.

A seleção deverá considerar a arquitetura real do projeto.

Não adicionar ferramentas apenas por conveniência ou tendência.

### 14.1. Testes unitários

Utilizar quando houver lógica JavaScript relevante que possa ser testada isoladamente.

Exemplos:

- Cálculos do contador regressivo.
- Formatação de datas.
- Regras de apresentação de estados.
- Validação de dados.
- Utilitários compartilhados.

### 14.2. Testes de integração

Verificar o funcionamento conjunto de componentes e módulos.

Exemplos:

- Menu e navegação.
- Contador e data oficial.
- Conteúdo e componentes.
- Configurações e links.
- Módulos compartilhados.

### 14.3. Testes ponta a ponta

Utilizar ferramentas como Playwright para simular jornadas reais.

Exemplos:

- Abrir o site.
- Navegar pelo menu.
- Acessar a área científica.
- Baixar um edital.
- Abrir a plataforma de inscrição.
- Acessar a área do congressista.
- Navegar entre seções.

Testar o comportamento observável, sem tentar automatizar operações financeiras reais.

## 15. GitHub Actions e execução dos testes

O GitHub Actions deverá executar verificações automatizadas durante o processo de desenvolvimento.

Sempre que aplicável, executar:

1. Verificação de estrutura.
2. Validação de HTML.
3. Lint.
4. Testes unitários.
5. Testes de integração.
6. Testes ponta a ponta.
7. Verificação de dependências.
8. Build.
9. Verificação dos arquivos de saída.

Situação atual: `.github/workflows/verificacao.yml` executa os testes compartilhados, os testes dos 16 projetos e a verificação de dependências em pull requests e na `main`. Lint, acessibilidade automatizada e testes ponta a ponta ainda não estão automatizados.

### 15.1. Execução seletiva

Os workflows deverão identificar quais projetos foram modificados.

Alterações em um congresso deverão executar os testes daquele projeto e das dependências compartilhadas afetadas.

Alterações em `shared/` deverão acionar testes dos projetos que utilizam os recursos modificados.

Enquanto a execução completa for rápida, o workflow poderá testar sempre os 16 projetos, o que dispensa a seleção.

### 15.2. Falhas

Falhas críticas deverão impedir a aprovação da versão.

Não ignorar erros automatizados sem análise.

Exceções deverão ser documentadas e aprovadas quando houver justificativa técnica legítima.

### 15.3. Publicação

A execução bem-sucedida dos testes não autoriza automaticamente o deploy.

A publicação em produção continuará dependendo de aprovação humana, conforme `standards/deployment.md`.

## 16. Testes em homologação

Antes da publicação, a versão deverá ser disponibilizada para homologação.

A homologação deverá permitir validar:

- Aparência.
- Conteúdo.
- Navegação.
- Links.
- Responsividade.
- Integrações.
- Performance.
- SEO.
- Acessibilidade.

O ambiente de homologação deverá utilizar configurações apropriadas e não deverá ser confundido com a produção.

A aprovação deverá ocorrer sobre a versão efetivamente preparada para publicação.

## 17. Compatibilidade entre navegadores

Os testes deverão seguir `standards/browser-compatibility.md`.

A matriz obrigatória deverá incluir:

- Chrome desktop.
- Edge desktop.
- Firefox desktop.
- Safari desktop.
- Safari iOS.
- Chrome iOS.
- Chrome Android.
- Samsung Internet Android.

Cada registro da matriz deverá informar navegador, versão, sistema operacional e dispositivo.

A política de versões é a versão estável atual e as duas versões principais anteriores que ainda recebam atualizações de segurança.

## 18. Classificação de problemas

Os problemas identificados deverão ser classificados por gravidade.

### Crítico

Problemas que impedem o funcionamento essencial, expõem dados, comprometem a segurança ou tornam uma funcionalidade fundamental inutilizável.

Exemplos:

- Exposição de credenciais.
- Vulnerabilidade crítica.
- Site indisponível.
- Navegação principal sem funcionamento.
- Inscrições direcionadas ao destino errado.
- Informações comerciais gravemente incorretas.

Não publicar enquanto problemas críticos permanecerem sem correção. Problemas críticos sempre impedem a publicação em produção.

### Alto

Problemas que prejudicam significativamente a experiência ou funcionalidades importantes.

Exemplos:

- Formulário essencial quebrado.
- Layout mobile gravemente comprometido.
- Arquivos científicos incorretos.
- Falhas importantes de acessibilidade.

Deverão ser corrigidos antes da aprovação. Problemas altos impedem a publicação em produção.

### Médio

Problemas que prejudicam parcialmente a experiência, mas não impedem o uso essencial.

Deverão ser corrigidos antes da publicação sempre que for razoavelmente possível.

Poderão permanecer abertos somente quando:

1. O problema estiver claramente descrito.
2. Seu impacto estiver compreendido.
3. O motivo do adiamento estiver documentado.
4. Houver responsável designado.
5. Houver prazo definido de correção.
6. O responsável humano pelo projeto aprovar explicitamente a pendência.

Exemplos:

- Espaçamentos inconsistentes.
- Elementos visuais desalinhados.
- Pequenas falhas de responsividade.
- Links secundários com problemas.

Problemas de segurança, privacidade, acessibilidade essencial, integridade de informações oficiais ou jornadas críticas de uso não poderão permanecer como exceção de publicação apenas porque foram classificados inicialmente como médios. A severidade deverá ser reavaliada conforme o impacto real.

### Baixo

Problemas cosméticos ou melhorias sem impacto significativo na operação.

Exemplos:

- Pequenas diferenças visuais.
- Ajustes de animação.
- Refinamentos tipográficos.
- Melhorias não essenciais.

Poderão permanecer no backlog, desde que documentados e sem comprometer funcionalidade essencial.

### Regras de aprovação

- Nenhum problema crítico ou alto poderá permanecer sem correção na aprovação de produção.
- Problemas médios exigem plano documentado de correção e aceitação humana explícita.
- Problemas baixos deverão ser registrados para evolução futura.
- O relatório de testes deverá distinguir problemas corrigidos de pendências aceitas.
- Silêncio ou aprovação anterior não constitui aceitação de uma nova pendência.

A aprovação final de produção continua sujeita a autorização humana explícita.

## 19. Relatórios de testes

Cada verificação deverá receber um destes resultados, com data e evidência: testado e aprovado, testado com problemas, não testado ou pendente de validação manual.

Cada ciclo de validação deverá produzir um registro.

O relatório deverá conter:

- Projeto.
- Versão.
- Commit.
- Data.
- Ambiente.
- Categorias testadas.
- Ferramentas utilizadas.
- Resultados.
- Problemas encontrados.
- Classificação de gravidade.
- Correções.
- Pendências, distinguindo problemas corrigidos de pendências aceitas.
- Aprovação técnica.
- Aprovação humana.

Não considerar uma versão aprovada sem registro do resultado da validação.

## 20. Validação independente dos 16 projetos

Cada projeto deverá possuir histórico próprio de testes.

A matriz de acompanhamento deverá contemplar:

- Site institucional.
- CONEM.
- CMED.
- CPMED.
- CGMED.
- CAMED.
- CAPMED.
- CBAMED.
- CBRMED.
- CCEMED.
- CCMED.
- COGMED.
- CPAMED.
- CPRMED.
- CSCMED.
- CTEM.

O registro fica em `docs/qa/matriz-16-projetos.md`. Para cada projeto, registrar:

- Testes automatizados.
- Testes funcionais.
- Testes visuais.
- Testes responsivos.
- Acessibilidade.
- Desempenho.
- SEO.
- Segurança.
- Integrações.
- Regressão.
- Pendências.
- Aprovação final.

A aprovação do CONEM não aprova automaticamente os demais projetos.

A aprovação de um componente compartilhado também não substitui a validação de sua aplicação em cada projeto afetado.

Os projetos poderão ser publicados individualmente quando estiverem aprovados.

## 21. Critérios finais de aprovação

Um projeto estará aprovado para publicação quando:

- Os testes aplicáveis tiverem sido executados.
- Não houver problemas críticos pendentes.
- Problemas altos estiverem corrigidos.
- Pendências médias, se existirem, possuírem plano documentado e aceitação humana explícita.
- Funcionalidades essenciais estiverem operacionais.
- A inspeção visual tiver sido concluída.
- A responsividade estiver adequada.
- A acessibilidade tiver sido avaliada.
- O desempenho tiver sido analisado.
- O SEO estiver validado.
- A segurança estiver validada.
- As integrações estiverem funcionando.
- O conteúdo oficial estiver aprovado.
- A homologação tiver sido concluída.
- A aprovação humana para publicação tiver sido registrada.

A aprovação será específica para a versão avaliada.

Alterações posteriores relevantes deverão passar por nova validação.

## 22. Princípio fundamental

Testar não é apenas procurar erros antes da publicação.

É garantir que cada experiência digital da Medassina mantenha sua qualidade ao longo de toda a evolução.

A automação deverá reduzir falhas repetitivas, a validação técnica deverá proteger a arquitetura e a avaliação humana deverá preservar qualidade visual, editorial e funcional.

Os 16 projetos deverão compartilhar critérios de qualidade sem perder sua independência.

Nenhuma versão deverá ser considerada pronta apenas porque o código foi concluído.
