# Animation Design — Medassina

Versão: 1.0  
Status: Finalizado  
Origem: movido de `.cursor/rules/animation-design.mdc` em 2026-12-28, para que o requisito fique em `standards/`.  
Escopo: Site institucional Medassina + 15 sites de congressos.

## 1. Objetivo

Estabelecer padrões para utilização de animações, transições e microinterações nas experiências digitais da Medassina.

As animações devem contribuir para:

- Qualidade da experiência.
- Percepção de sofisticação.
- Hierarquia visual.
- Clareza das interações.
- Identidade e personalidade.
- Fluidez da navegação.
- Engajamento do usuário.

Animações não devem ser utilizadas apenas como decoração.

Cada movimento precisa ter uma finalidade visual ou funcional.

A página de Anais, acessível pela navegação ANAIS, segue as mesmas regras de movimento. Animações de capas ou listagens históricas não podem atrasar o download nem esconder o arquivo das edições anteriores.

## 2. Linguagem de movimento individual

Cada projeto pode possuir uma linguagem de movimento própria.

O site institucional Medassina e cada congresso devem poder apresentar diferentes características de animação, respeitando suas identidades.

Exemplos de características possíveis:

- Movimentos discretos e elegantes.
- Transições rápidas e dinâmicas.
- Efeitos de profundidade.
- Revelações progressivas.
- Movimentos orgânicos.
- Interações mais expressivas.
- Animações geométricas.
- Elementos gráficos em movimento.

O Core Design System pode fornecer fundamentos técnicos compartilhados, mas não deve impor uma linguagem de movimento idêntica a todos os projetos.

Cada tema poderá definir seus próprios parâmetros de movimento.

## 3. Categorias de animação

Organizar as animações em categorias.

### 3.1. Animações de entrada

Utilizadas para apresentar elementos quando uma página ou seção é carregada.

Exemplos:

- Fade in.
- Slide in.
- Scale in.
- Reveal.
- Máscaras de revelação.
- Entrada sequencial de elementos.
- Animações de títulos.

Devem respeitar a hierarquia de conteúdo e evitar atrasar a visualização das informações principais.

### 3.2. Animações de rolagem

Utilizadas durante a navegação pela página.

Exemplos:

- Revelação de seções.
- Entrada de cards.
- Parallax.
- Animação de indicadores.
- Mudanças visuais de elementos durante o scroll.
- Transições de fundo.
- Animações de números e estatísticas.

Evitar animações excessivas que tornem a rolagem lenta ou cansativa.

### 3.3. Microinterações

Pequenas respostas visuais às ações do usuário.

Exemplos:

- Hover em botões.
- Feedback de clique.
- Mudanças de estado.
- Expansão de accordions.
- Abertura de menus.
- Feedback de formulários.
- Interação com cards.
- Indicadores de carregamento.

Toda interação deve fornecer feedback visual claro.

### 3.4. Animações contínuas

Movimentos que permanecem ativos enquanto a página está aberta.

Exemplos:

- Elementos flutuantes.
- Gradientes animados.
- Formas abstratas em movimento.
- Indicadores de atividade.
- Elementos decorativos.
- Animações de fundo.

Utilizar com moderação e somente quando houver justificativa estética ou funcional.

### 3.5. Transições entre estados

Utilizadas quando um elemento muda de estado.

Exemplos:

- Menu aberto e fechado.
- Modal.
- Accordion.
- Carrossel.
- Botões.
- Campos de formulário.
- Elementos fixos durante a rolagem.

As transições devem tornar as mudanças compreensíveis e naturais.

## 4. Princípios de qualidade

Toda animação deve respeitar os seguintes princípios:

### Intencionalidade

Toda animação deve ter uma razão para existir.

Não adicionar movimento apenas para preencher espaços ou demonstrar capacidade técnica.

### Naturalidade

Os movimentos devem parecer naturais e coerentes com a ação executada.

### Hierarquia

As animações devem direcionar a atenção para elementos importantes, sem competir com o conteúdo.

### Fluidez

Evitar movimentos bruscos, travamentos ou mudanças inesperadas.

### Consistência

Elementos que desempenham funções semelhantes devem apresentar comportamentos coerentes dentro de cada projeto.

### Sobriedade

Evitar excesso de animações simultâneas, movimentos repetitivos e efeitos exagerados.

### Performance

Priorizar animações eficientes, utilizando preferencialmente `transform` e `opacity`.

Evitar animar propriedades que provoquem recálculos de layout ou repinturas desnecessárias.

## 5. Timing e curvas de movimento

As animações devem possuir duração e curvas de aceleração adequadas.

Como referência inicial:

- Microinterações: 100–200ms.
- Transições de componentes: 180–350ms.
- Entradas de elementos: 300–700ms.
- Animações de destaque: 500–1000ms.

Esses intervalos são referências, não regras absolutas.

Utilizar curvas de movimento adequadas ao contexto:

- Ease-out para entradas.
- Ease-in para saídas.
- Ease-in-out para transições entre estados.
- Curvas personalizadas para movimentos mais expressivos.

Evitar animações excessivamente lentas em ações que exigem resposta imediata.

## 6. Sistema de tokens de movimento

As animações devem utilizar parâmetros organizados e reutilizáveis.

Exemplo:

```css
:root {
  --motion-fast: 150ms;
  --motion-normal: 250ms;
  --motion-slow: 500ms;

  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-enter: cubic-bezier(0, 0, 0.2, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
}
```

Cada projeto pode sobrescrever esses parâmetros para construir sua própria linguagem de movimento.

Evitar valores de duração e curvas arbitrários espalhados pelos arquivos.

## 7. Animações de Hero

O Hero merece atenção especial por representar a primeira impressão visual do projeto.

Podem ser utilizados:

- Animação de títulos.
- Entrada sequencial de textos.
- Revelação de imagens.
- Movimentos de fundo.
- Elementos gráficos animados.
- Parallax moderado.
- Transições de destaque.
- Animações de chamadas para ação.

Regras:

- Priorizar a apresentação rápida do conteúdo principal.
- Não atrasar o acesso às informações essenciais.
- Evitar animações que dificultem a leitura.
- Garantir boa experiência em dispositivos móveis.
- Não utilizar animações que provoquem instabilidade no layout.
- Preservar a identidade visual do congresso.

O contador regressivo deve manter atualização funcional independente das animações decorativas do Hero.

## 8. Animações durante a rolagem

Animações acionadas pelo scroll devem ser utilizadas com equilíbrio.

Regras:

- Evitar disparar animações repetidamente sem necessidade.
- Utilizar `IntersectionObserver` quando apropriado.
- Evitar dependência de listeners de scroll executados continuamente sem controle.
- Não bloquear a rolagem.
- Não esconder conteúdo essencial até que uma animação seja executada.
- Garantir que o conteúdo continue acessível caso JavaScript falhe.
- Evitar parallax intenso.
- Não criar movimentos que prejudiquem a leitura.

As animações devem funcionar tanto na entrada quanto na navegação de retorno, conforme a experiência definida.

## 9. Microinterações

Os componentes interativos devem possuir estados visuais claros.

Exemplos:

- Botões com feedback de hover, active e focus.
- Cards com elevação ou transformação discreta.
- Links com transições visuais.
- Menus com abertura e fechamento suaves.
- Accordions com expansão natural.
- Formulários com feedback de validação.
- Indicadores de carregamento.

Não depender exclusivamente de hover.

Os estados devem funcionar em dispositivos com toque e teclado.

## 10. Animações em dispositivos móveis

As animações devem ser adaptadas às características dos dispositivos móveis.

Regras:

- Evitar efeitos pesados.
- Reduzir movimentos decorativos quando necessário.
- Evitar parallax intenso.
- Evitar animações que prejudiquem a rolagem.
- Priorizar microinterações rápidas.
- Garantir que nenhuma funcionalidade dependa de animação.
- Preservar a qualidade visual mesmo quando determinados efeitos forem reduzidos.

Não presumir que uma animação desenvolvida para desktop terá o mesmo resultado em smartphones.

## 11. Acessibilidade e redução de movimento

Respeitar obrigatoriamente a preferência do sistema operacional por movimento reduzido, conforme `standards/accessibility.md`.

Quando `prefers-reduced-motion: reduce` estiver ativo:

- Remover ou simplificar movimentos decorativos e intensos.
- Preservar transições funcionais e feedback visual essenciais de menus, modais, foco, formulários e estados de interface.
- Manter o conteúdo e a navegação compreensíveis.

Não aplicar indiscriminadamente `transition: none` ou duração zero a todos os elementos.

Regras adicionais:

- Não utilizar flashes ou efeitos que possam provocar desconforto.
- Evitar movimentos intensos e repetitivos.
- Garantir que informações não dependam de animações para serem compreendidas.
- Preservar navegação por teclado.
- Garantir que animações não impeçam a leitura.

## 12. Performance e implementação

Priorizar tecnologias nativas:

- CSS Animations.
- CSS Transitions.
- CSS Transforms.
- Web Animations API.
- IntersectionObserver.

Utilizar bibliotecas externas somente quando houver necessidade real e justificativa técnica.

Regras:

- Evitar bibliotecas pesadas para animações simples.
- Priorizar `transform` e `opacity`.
- Utilizar `will-change` somente quando necessário.
- Evitar excesso de elementos animados simultaneamente.
- Não manter animações contínuas sem justificativa.
- Garantir que animações não provoquem layout shift.
- Verificar consumo de CPU e GPU.
- Considerar dispositivos com menor capacidade de processamento.

## 13. Hierarquia e prioridade de movimento

Nem todos os elementos devem competir pela atenção.

Estabelecer uma hierarquia:

1. Movimento principal: elementos que representam a mensagem central da página.
2. Movimento secundário: elementos que complementam a composição.
3. Microinterações: respostas às ações do usuário.
4. Movimento decorativo: elementos de ambientação visual.

O movimento decorativo nunca deve prejudicar a leitura ou competir com as ações principais.

## 14. Testes e validação

Antes de considerar uma animação concluída, verificar:

- Fluidez.
- Duração.
- Curva de movimento.
- Comportamento em diferentes telas.
- Compatibilidade com dispositivos móveis.
- Interação com outros elementos.
- Acessibilidade.
- Respeito à redução de movimento.
- Performance.
- Ausência de travamentos.
- Ausência de alterações inesperadas de layout.

Testar especialmente:

- Entrada inicial da página.
- Navegação por scroll.
- Abertura e fechamento de menus.
- Modais.
- Formulários.
- Carrosséis.
- Estados de botões.
- Contador regressivo.
- Estados de carregamento.

A inspeção deve considerar tanto a experiência visual quanto o funcionamento técnico.

## 15. Gestão de mudanças

Alterações nos parâmetros globais de movimento devem considerar o impacto nos 16 projetos.

Antes de modificar tokens ou comportamentos compartilhados, verificar:

- Compatibilidade com os temas existentes.
- Impacto nos componentes.
- Possíveis regressões.
- Performance.
- Acessibilidade.

Não alterar a linguagem de movimento aprovada de um congresso sem justificativa e validação.

## 16. Princípio fundamental

A animação deve tornar a experiência mais clara, agradável e memorável.

Ela deve reforçar a identidade, valorizar o conteúdo e orientar o usuário.

Nunca deve existir apenas para chamar atenção.

**Movimento com propósito. Estética com personalidade. Performance sem concessões.**
