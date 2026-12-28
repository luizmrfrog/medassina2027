# Responsive Design — Medassina

Versão: 1.0  
Status: Finalizado  
Origem: movido de `.cursor/rules/responsive-design.mdc` em 2026-12-28, para que o requisito fique em `standards/`.  
Escopo: Site institucional Medassina + 15 sites de congressos.

## 1. Objetivo

Garantir que todas as experiências digitais da Medassina ofereçam uma navegação intuitiva, visualmente consistente e funcional em diferentes tamanhos de tela.

Responsividade não significa simplesmente reduzir elementos para caber em uma tela menor.

Cada experiência deve ser cuidadosamente adaptada às características, limitações e possibilidades de cada dispositivo.

O resultado deve preservar:

- Identidade visual.
- Hierarquia de informações.
- Legibilidade.
- Funcionalidades.
- Facilidade de navegação.
- Qualidade da direção de arte.
- Desempenho.

## 2. Abordagem mobile-first

Adotar a abordagem mobile-first como princípio de desenvolvimento.

Isso significa projetar inicialmente para telas menores e expandir progressivamente a experiência para telas maiores.

Regras:

- Não tratar o mobile como uma versão reduzida do desktop.
- Planejar a hierarquia de conteúdo considerando a leitura em dispositivos móveis.
- Adaptar composições, espaçamentos e dimensões conforme o espaço disponível.
- Evitar elementos que dependam exclusivamente de hover.
- Garantir que todas as funcionalidades essenciais estejam disponíveis no mobile.
- Não esconder informações importantes apenas para simplificar o layout.

A experiência mobile deve ser completa, não uma versão limitada do projeto.

## 3. Breakpoints

Utilizar breakpoints para adaptar o layout conforme a largura disponível.

Os valores abaixo são referências iniciais, não limites rígidos:

- Mobile pequeno: até 374px.
- Mobile: 375px a 767px.
- Tablet: 768px a 1023px.
- Desktop: 1024px a 1439px.
- Desktop amplo: 1440px ou mais.

O agente deve priorizar a adaptação baseada no espaço efetivamente disponível, evitando depender exclusivamente de categorias de dispositivos.

Utilizar media queries quando necessárias e priorizar recursos modernos de CSS, como:

- CSS Grid.
- Flexbox.
- Container Queries.
- `clamp()`.
- `min()`.
- `max()`.
- `minmax()`.
- Unidades relativas.

Não criar breakpoints desnecessários ou regras excessivamente fragmentadas.

## 4. Layout e composição

Todos os layouts devem se adaptar sem comprometer a composição visual.

Regras:

- Evitar larguras fixas que provoquem overflow.
- Utilizar containers fluidos com limites máximos quando necessário.
- Adaptar grids e colunas conforme o espaço disponível.
- Transformar layouts horizontais em verticais quando fizer sentido.
- Preservar proporções adequadas de imagens e elementos visuais.
- Evitar textos excessivamente comprimidos.
- Garantir espaçamento adequado entre elementos.
- Impedir sobreposição de componentes.
- Evitar rolagem horizontal na página inteira.

A adaptação não deve ser automática e indiscriminada. Cada composição deve ser avaliada visualmente.

## 5. Header e navegação

O cabeçalho deve possuir comportamento específico para cada faixa de tela.

### Mobile

- Utilizar menu compacto quando necessário.
- Garantir acesso simples às principais seções.
- Utilizar área de toque adequada.
- Evitar excesso de informações no cabeçalho.
- Preservar a identificação visual do congresso.
- Garantir acesso às ações prioritárias, como inscrição.

### Tablet

- Avaliar se a navegação desktop pode ser mantida ou se deve ser simplificada.
- Evitar menus comprimidos.
- Preservar a hierarquia das ações.

### Desktop

- Aproveitar o espaço disponível sem dispersar a navegação.
- Manter alinhamento e proporções consistentes.
- Evitar cabeçalhos excessivamente altos.

A navegação deve preservar a personalidade visual de cada projeto.

A navegação principal dos congressos inclui ANAIS. No mobile, o acesso a Anais e aos downloads históricos deve permanecer disponível, sem ocultar essa página para simplificar o menu.

## 6. Hero e contador regressivo

O Hero é uma das áreas de maior importância visual e deve receber atenção especial na adaptação responsiva.

Regras:

- Adaptar a composição do Hero para cada dimensão de tela.
- Preservar a hierarquia entre título, descrição e chamadas para ação.
- Ajustar o posicionamento e o enquadramento das imagens.
- Evitar títulos cortados ou excessivamente comprimidos.
- Adaptar a altura da seção ao conteúdo e ao dispositivo.
- Garantir legibilidade sobre imagens e fundos.

O contador regressivo deve continuar integrado ao Hero, conforme definido em `standards/design-system.md`.

No mobile:

- Adaptar a disposição dos dias, horas, minutos e segundos.
- Evitar números cortados ou excessivamente pequenos.
- Garantir leitura rápida.
- Preservar o destaque visual do contador.
- Evitar que o contador ocupe espaço desproporcional em relação ao conteúdo principal.

## 7. Tipografia e legibilidade

A tipografia deve se adaptar fluidamente às dimensões da tela.

Regras:

- Utilizar escalas tipográficas responsivas.
- Priorizar `clamp()` para tamanhos fluidos quando apropriado.
- Evitar títulos muito grandes em telas pequenas.
- Garantir tamanho confortável para textos corridos.
- Controlar a largura das linhas.
- Ajustar line-height conforme o tamanho e a finalidade do texto.
- Evitar textos excessivamente longos em uma única linha.
- Preservar contraste adequado.

Não reduzir indiscriminadamente todos os tamanhos de fonte para fazer o conteúdo caber.

## 8. Imagens, vídeos e elementos visuais

Imagens e vídeos devem ser adaptados sem comprometer sua qualidade ou intenção visual.

Regras:

- Utilizar imagens responsivas quando houver diferentes versões disponíveis.
- Priorizar formatos modernos e compressão adequada.
- Definir proporções apropriadas para cada contexto.
- Utilizar `object-fit` e `object-position` quando necessário.
- Evitar cortes que eliminem informações importantes.
- Garantir que imagens de fundo mantenham boa composição em telas menores.
- Evitar carregamento de arquivos excessivamente grandes.
- Utilizar lazy loading em imagens fora da área inicial, quando apropriado.

Não utilizar simplesmente a mesma imagem de fundo com o mesmo enquadramento em todas as telas quando isso comprometer a composição.

Quando necessário, permitir imagens ou enquadramentos específicos para mobile.

## 9. Cards, grids e seções

Os componentes devem adaptar sua organização conforme o espaço disponível.

Exemplos:

- Grids de quatro colunas podem passar para duas ou uma.
- Cards horizontais podem assumir formato vertical.
- Listas podem substituir composições em mosaico.
- Seções com duas colunas podem ser empilhadas.
- Depoimentos podem utilizar carrosséis quando isso melhorar a navegação.
- Patrocinadores devem manter a proporção e a legibilidade de suas marcas.

Não transformar todos os componentes em cards empilhados por padrão.

A solução deve respeitar a natureza do conteúdo e a direção de arte.

## 10. Tabelas, programação e informações extensas

Informações complexas exigem estratégias específicas para telas pequenas.

Aplicar atenção especial a:

- Programação científica.
- Grades de horários.
- Tarifas de hotéis.
- Lotes de inscrição.
- Listas de palestrantes.
- Informações de minicursos.
- Documentos e regulamentos.

As tabelas devem utilizar uma solução responsiva adequada, como:

- Reorganização em blocos informativos.
- Rolagem horizontal localizada, quando necessária.
- Apresentação em cards.
- Redução de colunas não essenciais, desde que nenhuma informação importante seja perdida.

Não permitir que uma tabela provoque rolagem horizontal em toda a página.

Não remover informações relevantes apenas para simplificar a visualização mobile.

## 11. Botões, formulários e interações

Todos os elementos interativos devem funcionar adequadamente em dispositivos com toque.

Regras:

- Garantir áreas de toque confortáveis.
- Manter espaçamento entre ações diferentes.
- Evitar botões pequenos.
- Garantir que textos dos botões não sejam cortados.
- Adaptar formulários à largura disponível.
- Utilizar campos de entrada adequados.
- Garantir feedback visual para interações.
- Não depender exclusivamente de hover.
- Garantir funcionamento de menus, modais, accordions e carrosséis por toque.

Como referência, buscar áreas de toque de aproximadamente 44 × 44 CSS pixels ou maiores.

## 12. Espaçamentos e proporções

O espaçamento deve acompanhar a dimensão da tela.

Regras:

- Evitar margens laterais excessivas no mobile.
- Evitar conteúdo encostado nas bordas.
- Utilizar escalas de espaçamento coerentes.
- Adaptar o padding das seções.
- Controlar a largura máxima dos conteúdos em desktop.
- Preservar respiro visual.
- Evitar seções excessivamente longas ou comprimidas.

O objetivo é manter equilíbrio visual em todos os dispositivos.

## 13. Performance em dispositivos móveis

A experiência mobile deve considerar limitações de conexão, processamento e memória.

Priorizar:

- CSS e JavaScript enxutos.
- Imagens otimizadas.
- Carregamento progressivo.
- Lazy loading.
- Redução de scripts desnecessários.
- Animações eficientes.
- Evitar bibliotecas pesadas sem necessidade.
- Evitar efeitos que provoquem lentidão ou travamentos.

A qualidade visual não deve comprometer a velocidade de carregamento.

## 14. Acessibilidade e movimento

A responsividade deve preservar a acessibilidade.

Regras:

- Garantir navegação por teclado.
- Preservar estados de foco.
- Não depender exclusivamente de gestos complexos.
- Respeitar `prefers-reduced-motion`.
- Garantir contraste adequado.
- Preservar a ordem lógica de leitura.
- Evitar mudanças de layout que prejudiquem a compreensão.
- Garantir que zoom do navegador não inviabilize a utilização.

## 15. Testes responsivos obrigatórios

Antes de considerar uma página ou componente concluído, o agente deve testar sua apresentação em diferentes larguras.

Referências mínimas:

- 320px.
- 360px.
- 375px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

Verificar:

- Overflow horizontal.
- Elementos sobrepostos.
- Textos cortados.
- Imagens deformadas.
- Botões inacessíveis.
- Menus quebrados.
- Espaçamentos inadequados.
- Grids desproporcionais.
- Problemas de hierarquia visual.
- Funcionamento de interações.
- Legibilidade.
- Desempenho.

Não considerar a responsividade validada apenas porque o layout não apresenta erros de código.

É necessária inspeção visual.

## 16. Processo de validação

A implementação de responsividade deve ser realizada progressivamente.

Para cada página ou módulo:

1. Implementar a versão principal.
2. Adaptar para mobile.
3. Adaptar para tablet.
4. Adaptar para desktop.
5. Testar larguras intermediárias.
6. Verificar interações.
7. Corrigir problemas encontrados.
8. Apresentar evidências da validação.

Quando uma alteração afetar um componente compartilhado, verificar seu impacto nos demais projetos.

Não realizar mudanças globais de responsividade sem avaliar os efeitos sobre as 16 experiências.

## 17. Princípio fundamental

A responsividade não deve ser tratada como uma etapa final de ajuste.

Ela faz parte da concepção, do design e do desenvolvimento de cada experiência.

Cada site deve funcionar e parecer intencionalmente projetado em qualquer dimensão de tela.

**Uma identidade. Diferentes dispositivos. A mesma qualidade de experiência.**
