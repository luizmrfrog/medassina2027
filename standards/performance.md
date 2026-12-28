# PERFORMANCE STANDARDS
## Padrões de Desempenho da Plataforma Digital Medassina

**Versão:** 1.1  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os requisitos e padrões técnicos de desempenho para os 16 projetos da plataforma digital Medassina.

O objetivo é garantir experiências rápidas, estáveis e eficientes em diferentes dispositivos, conexões e navegadores.

A qualidade visual não poderá comprometer o desempenho.

Todos os projetos deverão ser desenvolvidos considerando:

- Velocidade de carregamento.
- Estabilidade visual.
- Responsividade.
- Eficiência de código.
- Otimização de imagens.
- Carregamento de fontes.
- Gerenciamento de vídeos.
- Animações eficientes.
- Redução de dependências.
- Experiência em dispositivos móveis.

## 2. Metas de desempenho

A avaliação deverá utilizar como referência os Core Web Vitals do Google.

### 2.1. Core Web Vitals

| Indicador | Meta |
|---|---:|
| LCP — Largest Contentful Paint | Até 2,5 segundos |
| INP — Interaction to Next Paint | Até 200 ms |
| CLS — Cumulative Layout Shift | Até 0,1 |

As metas deverão ser avaliadas no percentil 75, considerando dados reais de usuários quando disponíveis.

### 2.2. Indicadores complementares

Também deverão ser acompanhados:

- FCP — First Contentful Paint.
- TTFB — Time to First Byte.
- TBT — Total Blocking Time, em avaliações de laboratório.
- Tempo de carregamento dos recursos.
- Peso total da página.
- Quantidade de requisições.
- Execução de JavaScript.
- Consumo de memória.

Os indicadores complementares ajudarão a identificar problemas que não aparecem diretamente nos Core Web Vitals.

### 2.3. Lighthouse

O Lighthouse deverá ser utilizado para avaliações de laboratório.

A referência de excelência será:

- Performance: 90 ou superior.
- Accessibility: 90 ou superior.
- Best Practices: 90 ou superior.
- SEO: 90 ou superior.

As pontuações deverão ser avaliadas em modo mobile e desktop.

A nota Lighthouse Mobile de 90+ será uma meta de excelência, com exceções tecnicamente justificadas.

Não será uma exigência absoluta que impeça automaticamente a publicação.

### 2.4. Política de exceções

Quando um projeto apresentar nota inferior a 90 em Performance Mobile:

1. O resultado deverá ser analisado.
2. Os principais fatores responsáveis pela pontuação deverão ser identificados.
3. Deverão ser avaliadas possibilidades de otimização.
4. Problemas graves deverão ser corrigidos.
5. Eventuais limitações técnicas deverão ser documentadas.
6. A exceção deverá possuir justificativa técnica.
7. A aprovação deverá ser registrada individualmente para o projeto.

Uma pontuação inferior a 90 não representa, isoladamente, um problema impeditivo quando a experiência real estiver adequada e os requisitos fundamentais de desempenho forem atendidos.

Entretanto, a nota não poderá ser ignorada sem análise.

Os Core Web Vitals, a estabilidade, o carregamento real e a experiência do usuário terão importância superior à busca isolada por uma pontuação de laboratório.

## 3. Arquitetura e carregamento

A plataforma deverá preservar a arquitetura estática definida em `ENGINEERING.md`.

O HTML deverá entregar o conteúdo essencial de cada página sem depender de execução complexa de JavaScript.

Priorizar:

- HTML pronto para renderização.
- CSS enxuto.
- JavaScript modular.
- Recursos estáticos.
- Carregamento progressivo.
- Dependências reduzidas.
- Estrutura de arquivos organizada.

Não utilizar JavaScript para construir desnecessariamente toda a estrutura de uma página que poderia ser entregue diretamente em HTML.

### 3.1. Renderização inicial

O conteúdo principal deverá estar disponível o mais rapidamente possível.

Priorizar o carregamento de:

- Navegação.
- Hero.
- Título principal.
- Informações essenciais do congresso.
- Chamada para ação.
- Conteúdo visível inicialmente.

Não bloquear a renderização com scripts desnecessários.

### 3.2. Recursos críticos

Identificar os recursos necessários para a primeira renderização.

Utilizar técnicas apropriadas de:

- Preload.
- Preconnect.
- Defer.
- Async.
- Carregamento seletivo.

Não utilizar preload indiscriminadamente.

Recursos prioritários deverão ser identificados com base em sua importância real para a experiência inicial.

## 4. Otimização de imagens

As imagens poderão representar uma parcela significativa do peso das páginas.

Todos os projetos deverão possuir uma estratégia de otimização.

### 4.1. Formatos

Priorizar formatos modernos:

- AVIF.
- WebP.

Utilizar JPEG, PNG ou SVG quando houver justificativa técnica.

O formato deverá considerar qualidade, transparência, compatibilidade e tamanho.

### 4.2. Dimensões

As imagens deverão possuir dimensões adequadas à sua aplicação.

Regras:

- Não carregar imagens muito maiores que a área de exibição.
- Criar variações responsivas quando necessário.
- Utilizar `srcset` e `sizes` quando apropriado.
- Evitar redimensionamento excessivo pelo navegador.
- Informar dimensões ou proporções para evitar deslocamentos de layout.

### 4.3. Lazy loading

Imagens fora da área inicial poderão utilizar:

`loading="lazy"`

Não aplicar lazy loading à imagem principal do Hero ou ao elemento visual que for o LCP.

A imagem principal deverá receber prioridade de carregamento adequada.

### 4.4. Imagens de fundo

Fundos fotográficos e elementos visuais grandes deverão ser otimizados.

Evitar arquivos de altíssima resolução quando a composição não exigir esse nível de detalhe.

Utilizar formatos e técnicas compatíveis com a aplicação em CSS.

### 4.5. Capas de publicações

As capas das revistas e dos Anais deverão possuir versões otimizadas para exibição na página.

O arquivo original de publicação não deverá ser utilizado automaticamente como imagem de capa.

A imagem da capa deverá ser preparada separadamente, preservando a qualidade visual e a proporção da publicação.

## 5. Vídeos e conteúdos multimídia

Vídeos poderão ser utilizados nas experiências, especialmente em Heroes e apresentações institucionais.

Entretanto, deverão ser tratados como recursos de alto impacto no desempenho.

Regras:

- Evitar autoplay desnecessário.
- Não utilizar vídeos pesados sem justificativa.
- Priorizar versões otimizadas.
- Utilizar poster para representar o vídeo antes do carregamento.
- Carregar vídeos sob demanda quando possível.
- Considerar hospedagem externa especializada.
- Evitar múltiplos vídeos carregados simultaneamente.
- Respeitar as preferências de movimento reduzido.

Vídeos de fundo deverão possuir alternativa visual estática.

O conteúdo essencial não poderá depender da reprodução do vídeo.

## 6. Tipografia e fontes

As fontes deverão ser otimizadas para carregamento.

Regras:

- Utilizar apenas os pesos necessários.
- Evitar carregar famílias tipográficas completas sem necessidade.
- Preferir WOFF2.
- Utilizar fontes locais quando apropriado.
- Avaliar licenciamento.
- Utilizar `font-display` de maneira adequada.
- Evitar mudanças excessivas de layout durante o carregamento.

O uso de fontes expressivas e experimentais permanece permitido conforme o padrão de identidade visual.

Entretanto, o número de arquivos e pesos deverá ser controlado.

Quando houver necessidade, utilizar fontes de fallback que reduzam diferenças de dimensões e deslocamentos de layout.

## 7. CSS e estilos

O CSS deverá ser organizado para minimizar o custo de carregamento e renderização.

Regras:

- Evitar estilos duplicados.
- Remover código não utilizado quando possível.
- Evitar arquivos excessivamente grandes.
- Minimizar CSS em produção.
- Evitar seletores desnecessariamente complexos.
- Utilizar animações eficientes.
- Evitar recálculos frequentes de layout.
- Controlar o uso de filtros e efeitos pesados.

O sistema de tokens e componentes compartilhados deverá facilitar a manutenção sem gerar carregamento desnecessário de estilos.

Não carregar estilos de todos os 16 projetos em cada página.

Cada experiência deverá carregar apenas os recursos necessários.

## 8. JavaScript e execução

O JavaScript deverá ser utilizado com moderação e organização.

Regras:

- Evitar dependências desnecessárias.
- Modularizar funcionalidades.
- Carregar scripts de forma apropriada.
- Evitar execução de código pesado durante a renderização inicial.
- Evitar manipulações excessivas do DOM.
- Evitar listeners duplicados.
- Evitar tarefas longas na thread principal.
- Utilizar APIs nativas quando adequadas.
- Remover código não utilizado.
- Tratar operações assíncronas corretamente.

Funcionalidades não essenciais deverão ser carregadas somente quando necessárias.

### 8.1. Carregamento por página

Cada projeto deverá carregar apenas os módulos necessários para suas funcionalidades.

Exemplos:

- Página sem formulário não deverá carregar módulos específicos de formulários.
- Página sem vídeos não deverá carregar recursos exclusivos de vídeo.
- Página de Anais deverá carregar apenas os módulos necessários para publicações.
- Página sem animações complexas não deverá carregar bibliotecas de animação sem necessidade.

### 8.2. Dependências externas

Bibliotecas externas deverão ser avaliadas antes da inclusão.

Considerar:

- Tamanho.
- Desempenho.
- Segurança.
- Compatibilidade.
- Manutenção.
- Necessidade real.

Evitar carregar bibliotecas completas quando apenas uma pequena funcionalidade for necessária.

## 9. Animações e efeitos visuais

A liberdade criativa dos congressos deverá ser preservada.

Entretanto, animações e efeitos deverão ser implementados considerando o custo de renderização.

Priorizar animações de:

- `transform`
- `opacity`

Evitar animações contínuas que provoquem recálculos frequentes de layout.

Avaliar cuidadosamente:

- Blur intenso.
- Backdrop filters.
- Sombras muito extensas.
- Parallax.
- Elementos tridimensionais.
- Vídeos de fundo.
- Canvas.
- WebGL.
- Efeitos de partículas.
- Múltiplas camadas animadas.

Esses recursos não são proibidos, mas deverão ser utilizados quando houver benefício visual ou funcional que justifique seu custo.

### 9.1. Dispositivos móveis

Os efeitos deverão ser avaliados em dispositivos móveis.

Quando necessário:

- Reduzir a complexidade.
- Diminuir a quantidade de elementos animados.
- Desativar efeitos decorativos.
- Utilizar alternativas estáticas.
- Adaptar a intensidade dos movimentos.

A experiência mobile deverá permanecer visualmente sofisticada, sem reproduzir obrigatoriamente todos os efeitos da versão desktop.

## 10. Estabilidade visual

A página deverá evitar deslocamentos inesperados durante o carregamento.

Requisitos:

- Definir dimensões de imagens.
- Reservar espaço para vídeos.
- Evitar inserção inesperada de conteúdo acima de elementos existentes.
- Controlar carregamento de fontes.
- Reservar espaço para conteúdos externos, quando existirem.
- Evitar componentes que alterem abruptamente o layout.

O objetivo é manter o CLS dentro da meta estabelecida.

## 11. Carregamento de terceiros

Scripts, fontes, vídeos, mapas e ferramentas externas deverão ser avaliados individualmente.

Não carregar serviços externos sem necessidade.

Considerar:

- Analytics.
- Pixels de marketing.
- Ferramentas de atendimento.
- Mapas.
- Vídeos incorporados.
- Serviços de inscrição.
- Ferramentas de monitoramento.

Recursos de terceiros deverão ser carregados de forma compatível com a necessidade da página e com as regras de privacidade aplicáveis.

Quando possível, utilizar carregamento sob demanda.

Não permitir que scripts de terceiros comprometam a navegação principal.

## 12. Hospedagem e entrega de arquivos

A infraestrutura inicial será a hospedagem Hostinger.

A publicação deverá considerar:

- HTTPS.
- Compressão.
- Cache.
- Cabeçalhos HTTP.
- Entrega eficiente de arquivos estáticos.
- Tipos MIME corretos.
- Otimização de recursos.
- Caminhos de arquivos.
- Disponibilidade.

Avaliar a utilização de Brotli ou Gzip quando suportados pela infraestrutura.

Configurar cache adequado para recursos estáticos.

Arquivos com versionamento ou nomes com hash poderão utilizar políticas de cache mais longas.

Documentos HTML deverão possuir estratégia de atualização compatível com as novas edições dos congressos.

Não assumir que a hospedagem está configurada corretamente sem validar seu comportamento real.

## 13. Organização de arquivos e recursos

Os recursos compartilhados deverão ficar em `shared/` quando forem efetivamente reutilizáveis.

Os recursos específicos deverão permanecer nos projetos correspondentes.

Não carregar arquivos de um congresso em outro sem necessidade.

Não misturar recursos institucionais e recursos de identidade dos congressos.

Os recursos deverão possuir nomes claros e organização previsível.

A estrutura deverá facilitar identificação, otimização e manutenção.

## 14. Desempenho em dispositivos móveis

A experiência mobile deverá ser prioridade na avaliação de desempenho.

Considerar:

- Conexões mais lentas.
- Dispositivos com menor capacidade de processamento.
- Memória limitada.
- Telas menores.
- Economia de bateria.
- Sensibilidade a animações pesadas.

Não avaliar o desempenho apenas em computadores de alto desempenho ou conexões rápidas.

O carregamento deverá continuar funcional mesmo em condições de rede menos favoráveis.

## 15. Monitoramento e diagnóstico

O desempenho deverá ser monitorado durante o desenvolvimento e após a publicação.

Ferramentas de referência:

- Lighthouse.
- PageSpeed Insights.
- Chrome DevTools.
- WebPageTest.
- Search Console.
- Relatórios de Core Web Vitals.

Os resultados deverão ser registrados por projeto.

Quando houver dados reais suficientes, utilizar métricas de campo para complementar os testes de laboratório.

Não considerar uma única execução do Lighthouse como diagnóstico definitivo.

## 16. Processo de validação

Cada projeto deverá passar pelas seguintes etapas.

### Etapa 1 — Carregamento inicial

Avaliar o carregamento da página e a apresentação do conteúdo principal.

### Etapa 2 — Imagens e fontes

Verificar formatos, dimensões, carregamento e peso dos recursos.

### Etapa 3 — JavaScript e CSS

Avaliar tamanho, execução, dependências e bloqueios.

### Etapa 4 — Animações

Verificar custo de renderização e comportamento em dispositivos móveis.

### Etapa 5 — Core Web Vitals

Avaliar LCP, INP e CLS.

### Etapa 6 — Lighthouse

Executar testes mobile e desktop, registrando pontuações e problemas identificados.

### Etapa 7 — Correções

Registrar problemas e implementar melhorias.

### Etapa 8 — Aprovação

Documentar o resultado individual de cada projeto, incluindo eventuais exceções tecnicamente justificadas.

## 17. Critérios de aprovação

Um projeto deverá ser considerado aprovado em desempenho quando:

- Buscar atingir Lighthouse Performance Mobile 90+.
- Apresentar justificativa técnica documentada quando ficar abaixo dessa meta.
- Atender às metas de Core Web Vitals quando houver dados de campo suficientes.
- Apresentar carregamento inicial eficiente.
- Não possuir imagens desnecessariamente pesadas.
- Não apresentar dependências excessivas.
- Não possuir bloqueios graves de JavaScript.
- Não apresentar deslocamentos visuais relevantes.
- Funcionar adequadamente em dispositivos móveis.
- Possuir animações tecnicamente eficientes.
- Apresentar recursos externos controlados.
- Possuir estratégia adequada de cache e entrega.
- Não apresentar problemas graves identificados nas ferramentas de diagnóstico.

A nota Lighthouse Mobile inferior a 90 não será, isoladamente, impeditiva para publicação.

Entretanto, a exceção deverá ser tecnicamente justificada, documentada e aprovada.

A meta de excelência não poderá ser utilizada como justificativa para ignorar problemas reais de desempenho.

## 18. Validação independente dos projetos

Os 16 projetos deverão possuir validação individual de desempenho.

A matriz de acompanhamento deverá registrar:

- Nome do projeto.
- Data da avaliação.
- Resultado mobile.
- Resultado desktop.
- LCP.
- INP.
- CLS.
- Peso da página.
- Problemas identificados.
- Correções realizadas.
- Justificativas de exceção.
- Pendências.
- Aprovação final.

A aprovação do CONEM não aprova automaticamente os outros congressos.

Uma melhoria em componente compartilhado deverá ser validada nos projetos afetados.

Os projetos poderão ser publicados individualmente quando estiverem aprovados.

Não será necessário aguardar a conclusão dos outros 15 projetos.

## 19. Princípio fundamental

A plataforma Medassina deverá oferecer experiências visualmente sofisticadas sem comprometer velocidade, estabilidade e eficiência.

A liberdade criativa não justifica desperdício técnico.

O desempenho deverá ser planejado desde a arquitetura e acompanhado durante toda a implementação.

A melhor experiência não é apenas aquela que impressiona visualmente, mas aquela que entrega sua experiência com rapidez, estabilidade e qualidade em diferentes dispositivos e condições de acesso.
