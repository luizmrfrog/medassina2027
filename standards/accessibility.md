# ACCESSIBILITY STANDARDS
## Padrões de Acessibilidade da Plataforma Digital Medassina

**Versão:** 1.0  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os requisitos técnicos e funcionais de acessibilidade para os 16 projetos que compõem a plataforma digital Medassina.

A acessibilidade deverá ser considerada desde o planejamento, design e desenvolvimento até a validação e publicação de cada experiência.

O objetivo é permitir que pessoas com diferentes capacidades, limitações e formas de interação possam acessar, compreender e utilizar os sites.

A acessibilidade não deverá ser tratada como uma etapa opcional ou como um ajuste posterior.

Todos os projetos deverão seguir este padrão.

## 2. Referência de conformidade

A referência técnica será:

**WCAG 2.2 — nível AA (Web Content Accessibility Guidelines).**

Os projetos deverão observar os quatro princípios fundamentais:

1. Perceptível: informações e componentes devem ser apresentados de maneira que possam ser percebidos.
2. Operável: interfaces e funcionalidades devem ser utilizáveis por diferentes formas de interação.
3. Compreensível: conteúdo e funcionamento devem ser claros e previsíveis.
4. Robusto: o conteúdo deverá ser compatível com tecnologias assistivas e diferentes navegadores.

O nível AA será o objetivo obrigatório de conformidade para os componentes e páginas.

Quando uma experiência visual exigir soluções especiais, elas deverão preservar os requisitos de acessibilidade.

## 3. HTML semântico

A estrutura HTML deverá representar corretamente o conteúdo.

Utilizar elementos semânticos conforme sua finalidade:

- `header`
- `nav`
- `main`
- `section`
- `article`
- `aside`
- `footer`
- `figure`
- `figcaption`
- `button`
- `form`
- `label`

Regras:

- Utilizar elementos HTML nativos sempre que possível.
- Manter hierarquia lógica de títulos.
- Identificar corretamente as regiões principais.
- Evitar elementos interativos construídos apenas com `div` ou `span`.
- Não utilizar elementos semânticos apenas para obter determinado estilo.
- Garantir que os componentes possuam nomes e funções identificáveis.

A estrutura semântica deverá facilitar a navegação por leitores de tela.

## 4. Contraste de cores

Todas as combinações de texto e fundo deverão atender aos critérios de contraste WCAG 2.2 AA.

### 4.1. Texto comum

Contraste mínimo:

**4,5:1**

### 4.2. Texto grande

Contraste mínimo:

**3:1**

Para essa finalidade, considerar:

- Texto com pelo menos 24 CSS pixels.
- Texto em negrito com pelo menos 18,66 CSS pixels.

### 4.3. Componentes e elementos gráficos

Componentes de interface, indicadores visuais e elementos gráficos essenciais deverão apresentar contraste mínimo de 3:1 em relação às cores adjacentes, conforme os critérios aplicáveis da WCAG.

### 4.4. Aplicação das identidades

As cores oficiais dos congressos e da Medassina deverão ser preservadas.

Quando uma combinação não atender aos requisitos de contraste:

- Alterar a cor do texto.
- Alterar a superfície de fundo.
- Utilizar uma superfície intermediária.
- Aplicar uma composição alternativa.
- Criar uma variação semântica adequada.

Não alterar a cor oficial da logomarca para resolver problemas de contraste.

Não presumir que texto branco seja legível sobre todas as cores das identidades.

## 5. Navegação por teclado

Todas as funcionalidades deverão ser acessíveis por teclado.

Requisitos:

- Navegação com Tab.
- Navegação reversa com Shift + Tab.
- Ativação com Enter ou Espaço, conforme o elemento.
- Fechamento de modais com Escape.
- Foco visível.
- Ordem de navegação lógica.
- Ausência de armadilhas de teclado.

Não exigir mouse para acessar funcionalidades importantes.

Elementos interativos deverão utilizar controles nativos sempre que possível.

Não criar elementos clicáveis sem comportamento correspondente por teclado.

## 6. Foco e estados de interação

Todos os elementos interativos deverão apresentar estado de foco visível.

O indicador de foco deverá:

- Possuir contraste suficiente.
- Ser facilmente identificado.
- Não ser cortado por contêineres.
- Permanecer visível durante a navegação.
- Não depender exclusivamente de mudança sutil de cor.

Não remover o `outline` padrão sem implementar uma alternativa adequada.

Os estados de interação deverão ser distinguíveis:

- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading.
- Success.
- Error.

Não utilizar apenas cor para comunicar informações importantes.

## 7. Navegação e menus

Os menus deverão possuir estrutura semântica e funcionamento acessível.

Requisitos:

- Links com nomes compreensíveis.
- Navegação por teclado.
- Indicação da página atual quando apropriado.
- Estados de foco visíveis.
- Menu mobile operável por teclado.
- Identificação adequada de botões de abertura e fechamento.
- Controle correto de estados expandidos.

A navegação dos congressos deverá seguir a estrutura definida no Design System.

O menu mobile não poderá impedir o acesso ao conteúdo principal.

Quando um menu for aberto, o foco e o comportamento deverão ser previsíveis.

## 8. Tipografia e legibilidade

A tipografia deverá ser legível em diferentes resoluções.

Requisitos:

- Tamanhos adequados.
- Espaçamento confortável.
- Contraste suficiente.
- Hierarquia clara.
- Linhas com comprimento apropriado.
- Ausência de textos excessivamente pequenos.
- Possibilidade de ampliação.

O conteúdo deverá continuar utilizável com ampliação de até 200%.

As páginas deverão suportar os critérios de redimensionamento e espaçamento de texto previstos na WCAG 2.2.

A liberdade tipográfica dos congressos permanece permitida, desde que não comprometa a leitura.

Fontes experimentais poderão ser utilizadas em títulos e elementos decorativos, mas textos informativos deverão permanecer legíveis.

## 9. Imagens e conteúdo visual

Todas as imagens informativas deverão possuir alternativa textual adequada.

### 9.1. Imagens informativas

Utilizar `alt` descritivo e objetivo.

O texto deverá comunicar a informação relevante da imagem, sem descrever detalhes desnecessários.

### 9.2. Imagens decorativas

Imagens puramente decorativas deverão utilizar atributo alternativo vazio:

`alt=""`

Isso evita que leitores de tela anunciem elementos sem valor informativo.

### 9.3. Logomarcas

As logomarcas deverão possuir texto alternativo identificando corretamente a marca.

### 9.4. Capas de publicações

As capas das revistas e dos Anais deverão possuir descrição alternativa adequada.

Quando a capa identificar uma publicação, o texto alternativo deverá permitir reconhecer a edição ou publicação correspondente.

### 9.5. Imagens geradas por IA

Imagens geradas por inteligência artificial deverão seguir os mesmos requisitos de acessibilidade das demais imagens.

Quando forem meramente decorativas, poderão utilizar alternativa textual vazia.

Quando transmitirem informação, deverão possuir descrição adequada.

Não utilizar texto incorporado em imagens como única forma de apresentar informações importantes.

## 10. Formulários

Todos os formulários deverão ser acessíveis.

Requisitos:

- Rótulos associados aos campos.
- Identificação clara dos campos obrigatórios.
- Instruções compreensíveis.
- Mensagens de erro específicas.
- Identificação dos erros sem depender apenas de cores.
- Estados de preenchimento claros.
- Navegação por teclado.
- Feedback de envio.
- Compatibilidade com leitores de tela.

Utilizar os elementos apropriados:

- `label`
- `input`
- `textarea`
- `select`
- `button`

Quando houver erro, informar claramente:

- Qual campo apresenta problema.
- O que precisa ser corrigido.
- Como corrigir.

Não apagar automaticamente os dados preenchidos após um erro.

## 11. Links e botões

Links e botões deverão possuir finalidade clara.

Regras:

- Utilizar `a` para navegação.
- Utilizar `button` para ações.
- Evitar links sem destino.
- Evitar botões sem funcionalidade.
- Utilizar textos descritivos.
- Identificar downloads quando necessário.
- Informar abertura em nova janela quando isso for relevante.

Evitar textos genéricos como "Clique aqui" quando não explicarem o destino ou a finalidade.

Botões deverão possuir dimensões e áreas de interação adequadas.

A WCAG 2.2 estabelece requisitos específicos de tamanho mínimo de alvo; a implementação deverá respeitar o critério 2.5.8, considerando suas exceções aplicáveis.

## 12. Modais e janelas POPUP

Todos os modais deverão possuir comportamento acessível.

O componente compartilhado `LegalModal` deverá atender aos seguintes requisitos:

- Ser identificado como diálogo.
- Possuir nome acessível.
- Apresentar título.
- Gerenciar corretamente o foco.
- Receber foco ao abrir.
- Manter o foco dentro do modal enquanto estiver aberto, quando for modal.
- Permitir fechamento por teclado.
- Permitir fechamento por botão visível.
- Devolver o foco ao elemento que abriu a janela.
- Bloquear a interação com o conteúdo de fundo.
- Possuir rolagem interna quando necessário.

O conteúdo jurídico deverá permanecer integralmente disponível.

O modal deverá funcionar com leitores de tela e dispositivos móveis.

## 13. Contador regressivo

O contador dos congressos deverá apresentar informações acessíveis.

Requisitos:

- Identificação clara dos valores.
- Unidades de tempo compreensíveis.
- Leitura adequada por tecnologias assistivas.
- Atualização sem anúncios excessivos.
- Comportamento correto após o início do evento.
- Ausência de dependência exclusiva de animações.

Não anunciar a cada segundo todos os valores do contador por meio de regiões de atualização automática.

O contador deverá fornecer uma experiência compreensível sem produzir excesso de notificações para leitores de tela.

## 14. Animações e movimento

As animações deverão respeitar as preferências dos usuários.

Implementar suporte a:

`prefers-reduced-motion`

Quando a preferência estiver ativa:

- Remover ou simplificar movimentos decorativos e intensos.
- Remover efeitos de deslocamento excessivo.
- Evitar animações que possam causar desconforto.
- Preservar as informações e funcionalidades.
- Preservar transições funcionais e feedback visual essenciais.
- Manter estados e transições compreensíveis.

Não aplicar indiscriminadamente `transition: none` a todos os elementos.

Não utilizar movimento como única forma de transmitir informações.

Animações contínuas ou automáticas deverão respeitar os requisitos aplicáveis de controle, pausa e interrupção.

A liberdade criativa dos congressos permanece permitida, desde que as alternativas acessíveis sejam preservadas.

## 15. Vídeos, áudio e multimídia

Conteúdos multimídia deverão possuir recursos de acessibilidade adequados.

Considerar:

- Legendas para vídeos com áudio.
- Alternativas para conteúdos exclusivamente em áudio.
- Transcrições quando necessárias.
- Controles acessíveis.
- Identificação de conteúdo audiovisual.
- Possibilidade de pausa.
- Controle de volume.
- Ausência de reprodução automática com áudio inesperado.

Vídeos de apresentação dos congressos deverão possuir legendas quando houver fala relevante.

Não depender exclusivamente de conteúdo audiovisual para transmitir informações essenciais.

## 16. Estrutura de conteúdo

O conteúdo deverá ser organizado para facilitar compreensão e navegação.

Requisitos:

- Títulos descritivos.
- Parágrafos organizados.
- Listas quando apropriadas.
- Links com finalidade clara.
- Identificação de seções.
- Linguagem compreensível.
- Informações importantes sem depender exclusivamente de elementos visuais.

O conteúdo deverá ser compreensível mesmo quando o usuário utilizar tecnologias assistivas ou navegar sem estilos visuais.

## 17. Tabelas e informações estruturadas

Tabelas deverão utilizar estrutura semântica.

Requisitos:

- Cabeçalhos identificados.
- Relação entre células e cabeçalhos.
- Títulos quando necessários.
- Leitura compreensível em dispositivos móveis.
- Ausência de tabelas utilizadas apenas para layout.

Tabelas de programação, valores, inscrições e informações científicas deverão permanecer compreensíveis quando acessadas por leitores de tela.

## 18. Idioma e internacionalização

Todas as páginas em português brasileiro deverão declarar:

`lang="pt-BR"`

Trechos em outros idiomas deverão ser identificados adequadamente quando necessário.

Não utilizar textos em imagens como substitutos de conteúdo textual acessível.

## 19. Requisitos específicos dos congressos

Os sites dos congressos deverão considerar as seguintes áreas:

### 19.1. Programação

- Horários legíveis.
- Identificação de atividades.
- Hierarquia de informações.
- Estrutura compreensível.
- Navegação adequada entre dias e sessões.

### 19.2. Palestrantes

- Nome identificável.
- Descrição textual.
- Informações relevantes disponíveis sem depender da fotografia.
- Alternativas textuais adequadas para imagens.

### 19.3. Minicursos

- Identificação de atividades.
- Informações de inscrição.
- Datas e horários.
- Requisitos e condições.
- Botões acessíveis.

### 19.4. Anais e publicações

- Identificação da publicação.
- Capa com texto alternativo.
- Título e edição disponíveis em texto.
- Links de download identificáveis.
- Formatos de arquivo informados.
- Arquivos acessíveis sempre que possível.

### 19.5. Inscrições

- Campos identificados.
- Erros compreensíveis.
- Botões acessíveis.
- Feedback de envio.
- Informações importantes sem depender exclusivamente de cores.

### 19.6. Área do congressista

Links, formulários e demais funcionalidades deverão possuir identificação clara e navegação por teclado.

## 20. Responsividade e acessibilidade móvel

A experiência deverá permanecer acessível em diferentes dispositivos.

Considerar:

- Leitura em telas pequenas.
- Ampliação de conteúdo.
- Orientação de tela.
- Alvos de interação.
- Navegação por teclado e tecnologias assistivas.
- Menus responsivos.
- Modais adaptáveis.
- Ausência de rolagem horizontal desnecessária.

Não esconder funcionalidades essenciais apenas em determinadas resoluções.

## 21. Tecnologias assistivas

Os projetos deverão ser avaliados com tecnologias assistivas.

Considerar testes com:

- NVDA.
- VoiceOver.
- Leitores de tela disponíveis nos dispositivos móveis.
- Navegação exclusivamente por teclado.
- Ampliação de tela.
- Configurações de contraste e movimento reduzido.

A validação deverá considerar diferentes combinações de navegador e tecnologia assistiva.

Não depender exclusivamente de verificadores automáticos.

## 22. Processo de validação

Cada projeto deverá passar por verificações de acessibilidade.

### Etapa 1 — Estrutura

Verificar semântica, títulos, regiões e hierarquia.

### Etapa 2 — Contraste

Avaliar combinações de cores e elementos interativos.

### Etapa 3 — Teclado

Testar navegação, foco, menus, modais e formulários.

### Etapa 4 — Leitores de tela

Verificar nomes acessíveis, estrutura e leitura do conteúdo.

### Etapa 5 — Responsividade

Validar acessibilidade em dispositivos móveis e diferentes ampliações.

### Etapa 6 — Movimento

Testar a preferência por movimento reduzido e controles de animação.

### Etapa 7 — Correções

Registrar e corrigir problemas encontrados.

### Etapa 8 — Aprovação

Documentar o resultado da avaliação individual de cada projeto.

## 23. Ferramentas de apoio

Poderão ser utilizadas ferramentas como:

- Lighthouse.
- axe DevTools.
- WAVE.
- Accessibility Insights.
- Validadores de contraste.
- Ferramentas nativas dos navegadores.
- NVDA.
- VoiceOver.

As ferramentas automáticas deverão complementar, e não substituir, a avaliação manual.

## 24. Critérios de aprovação

Um projeto somente poderá ser considerado aprovado em acessibilidade quando:

- Atender aos critérios aplicáveis de WCAG 2.2 AA.
- Possuir estrutura semântica adequada.
- Permitir navegação por teclado.
- Apresentar foco visível.
- Possuir contraste adequado.
- Apresentar imagens com alternativas apropriadas.
- Possuir formulários acessíveis.
- Possuir modais acessíveis.
- Respeitar movimento reduzido.
- Funcionar com tecnologias assistivas.
- Não apresentar barreiras críticas de navegação ou compreensão.

Problemas identificados deverão ser documentados e corrigidos conforme sua severidade.

A aprovação de um projeto não representa aprovação automática dos demais.

## 25. Princípio fundamental

A acessibilidade deverá fazer parte da qualidade de todos os projetos da Medassina.

Uma experiência visualmente sofisticada somente será considerada bem desenvolvida quando também for utilizável por pessoas com diferentes capacidades e formas de interação.

A criatividade não deverá ser limitada pela acessibilidade.

A acessibilidade deverá orientar a implementação para que a criatividade possa ser experimentada por todos.
