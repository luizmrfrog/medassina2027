# DESIGN SYSTEM
## Plataforma Digital Medassina

**Versão:** 1.7  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos  
**Revisão:** 2026-12-28 — identidade escura do CONEM aprovada pelo usuário. Demais paletas dos congressos permanecem as da tabela oficial.

---

## 1. Objetivo

Este documento estabelece a especificação técnica e visual do Design System da plataforma digital Medassina.

O sistema deverá permitir a construção e manutenção de 16 experiências digitais distintas, compartilhando uma infraestrutura técnica consistente, sem impor uniformidade visual entre os projetos.

O objetivo é equilibrar:

- Consistência técnica.
- Independência visual.
- Reutilização de componentes.
- Flexibilidade de composição.
- Facilidade de manutenção.
- Escalabilidade para novas edições dos congressos.
- Preservação das identidades visuais individuais.

O Design System não deverá transformar os congressos em variações de um mesmo template. Deverá oferecer uma infraestrutura capaz de sustentar experiências visuais próprias.

## 2. Escopo do sistema

O Design System atenderá dois grupos de projetos.

### 2.1. Site institucional

Localização:

`site/medassina/`

Endereço público canônico:

`https://medassina.com.br/`

O site institucional representa a marca Medassina, apresenta a empresa, seu posicionamento, seus serviços e o conjunto de congressos.

Possui identidade visual própria, independente das identidades dos congressos.

Não deverá herdar automaticamente cores, tipografia, componentes visuais ou módulos específicos dos congressos.

### 2.2. Sites dos congressos

Localização:

`congressos/<slug>/`

Cada congresso representa uma experiência digital independente, com:

- Logomarca própria.
- Paleta de cores própria.
- Direção de arte própria.
- Composição de páginas própria.
- Conteúdo específico.
- Módulos e funcionalidades adequados ao evento.
- Configurações individuais de SEO.

A infraestrutura compartilhada deverá permitir que cada congresso tenha uma personalidade visual reconhecível.

As URLs públicas canônicas dos congressos são absolutas, com HTTPS e barra final. Exemplos:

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

Cada congresso é uma landing page na URL permanente. A única página adicional é Anais, com HTTPS e barra final, por exemplo `https://medassina.com.br/conem/anais/`. Visão, Local, Minicursos, Científico, Hotel e Ingresso são seções da landing page, não páginas próprias. Área do Congressista é somente um botão de navegação para o backend externo, sem seção e sem URL própria.

Não criar URL, diretório ou página principal por ano ou edição.

## 3. Arquitetura do Design System

O sistema será organizado em quatro camadas.

### Camada 1 — Core Design System

Responsável pelos fundamentos técnicos e visuais compartilhados.

Inclui:

- Estrutura de tokens.
- Princípios de tipografia.
- Escalas de espaçamento.
- Sistema de grids.
- Breakpoints.
- Princípios de responsividade.
- Estados de interação.
- Fundamentos de acessibilidade.
- Padrões de animação.
- Fundamentos de componentes.

O Core estabelece uma linguagem técnica comum, mas não determina que todos os projetos tenham a mesma aparência.

### Camada 2 — Brand Design System

Responsável pela identidade visual de cada projeto.

Cada marca deverá possuir configurações próprias:

- Cores.
- Tipografia.
- Logomarca.
- Fundos.
- Elementos gráficos.
- Tratamento de imagens.
- Estilo de botões.
- Características visuais dos componentes.
- Linguagem de movimento.

O Brand Design System deverá ser configurável sem modificar o núcleo compartilhado.

Existirão duas categorias:

1. Brand Medassina: identidade do site institucional.
2. Brand Congressos: identidade individual de cada congresso.

### Camada 3 — Experience Modules

Responsável pelos módulos funcionais e visuais que podem ser utilizados nas experiências.

Exemplos:

- Navegação.
- Hero.
- Contador regressivo.
- Apresentação do congresso.
- Diferenciais.
- Programação.
- Palestrantes.
- Minicursos.
- Submissão científica.
- Anais e publicações.
- Local do evento.
- Hotel parceiro.
- Patrocinadores.
- Depoimentos.
- FAQ.
- Inscrições.
- Área do congressista.
- Rodapé.
- Políticas e documentos legais.

Os módulos deverão ser reutilizáveis, configuráveis e independentes de conteúdo específico.

Um módulo compartilhado poderá receber diferentes configurações visuais conforme a identidade do projeto.

Nem todo módulo precisará estar presente em todos os sites.

O site institucional poderá utilizar módulos próprios, sem obrigação de adotar os módulos específicos dos congressos.

### Camada 4 — Page Composition

Responsável pela composição final das páginas.

Define:

- Ordem das seções.
- Hierarquia de conteúdo.
- Relação entre módulos.
- Ritmo visual.
- Variações de layout.
- Distribuição de informações.
- Experiência de navegação.

A composição deverá ser definida individualmente para cada projeto.

Não será obrigatório utilizar a mesma sequência de seções nos 15 congressos.

A reutilização de módulos não poderá limitar a liberdade de composição.

## 4. Sistema de tokens

Os tokens deverão centralizar os valores visuais utilizados pelo sistema.

A implementação deverá seguir três níveis.

### 4.1. Primitive tokens

Representam valores fundamentais, sem associação direta a uma função visual.

Exemplos:

- Cores em HEX.
- Escalas numéricas de espaçamento.
- Escalas tipográficas.
- Raios de borda.
- Sombras.
- Durações.
- Valores de opacidade.

Exemplo:

`--color-blue-900`

`--space-4`

`--radius-medium`

### 4.2. Semantic tokens

Representam a finalidade de utilização dos valores.

Exemplos:

- Cor de fundo da página.
- Cor principal do texto.
- Cor de destaque.
- Cor de borda.
- Cor de superfície.
- Cor de interação.
- Cor de sucesso.
- Cor de alerta.
- Cor de erro.

Exemplo:

`--color-background`

`--color-text-primary`

`--color-accent`

`--color-border`

### 4.3. Component tokens

Representam valores específicos de componentes.

Exemplos:

- Cor do botão principal.
- Fundo do card.
- Cor do contador.
- Espaçamento interno do menu.
- Raio de borda do formulário.
- Altura da navegação.

Exemplo:

`--button-primary-background`

`--card-background`

`--countdown-number-color`

Os tokens de componentes deverão, sempre que possível, referenciar tokens semânticos, evitando valores duplicados.

## 5. Identidade visual institucional Medassina

A identidade institucional deverá ser aplicada exclusivamente ao site `site/medassina/` e a outros materiais institucionais da marca.

Sua aplicação não deverá substituir ou interferir nas identidades visuais dos congressos.

### 5.1. Logomarca oficial

A logomarca oficial foi fornecida pelo usuário no arquivo:

`shared/assets/logos/LOGO_MEDASSINA.webp`

A logomarca e as quatro cores institucionais estão aprovadas.

O arquivo original deverá ser preservado.

Diretrizes obrigatórias:

- Não redesenhar a logomarca.
- Não alterar proporções.
- Não modificar letras, símbolos ou elementos gráficos.
- Não substituir as cores originais.
- Não aplicar filtros que alterem sua aparência.
- Não esticar ou distorcer.
- Não recortar elementos da marca sem autorização.
- Utilizar versões proporcionais e responsivas.
- Preservar a transparência do arquivo original.
- Garantir legibilidade em diferentes fundos.

A implementação deverá prever dimensões adequadas para cabeçalho, rodapé e demais aplicações institucionais.

Quando necessário, poderão ser criadas versões de apresentação em diferentes tamanhos, sem modificar o desenho original.

### 5.2. Paleta institucional oficial

As quatro cores oficiais da Medassina estão aprovadas e são:

| Categoria | HEX | RGB |
|---|---|---|
| Primária | `#4E5A62` | 78, 90, 98 |
| Secundária | `#48887B` | 72, 136, 123 |
| Terciária | `#EC504A` | 236, 80, 74 |
| Quaternária | `#FFCC29` | 255, 204, 41 |

As cores deverão ser preservadas exatamente como fornecidas.

Variáveis CSS oficiais:

```css
:root {
  --medassina-primaria: #4E5A62;
  --medassina-secundaria: #48887B;
  --medassina-terciaria: #EC504A;
  --medassina-quaternaria: #FFCC29;
}
```

### 5.3. Aplicação da paleta

A utilização das cores deverá respeitar a personalidade institucional.

Orientações:

- Primária: estrutura, elementos institucionais e áreas de maior presença visual.
- Secundária: complementação visual, superfícies e elementos de navegação.
- Terciária: destaques, chamadas para ação e elementos de atenção.
- Quaternária: detalhes, acentos e elementos gráficos.

A distribuição 60/30/10 poderá ser utilizada como referência inicial, sem caráter obrigatório.

Nenhuma combinação de texto e fundo deverá ser aprovada sem validação de contraste.

Não utilizar texto branco automaticamente sobre todas as cores institucionais.

### 5.4. Elementos gráficos

A identidade visual institucional deverá ser desenvolvida a partir da logomarca e da paleta oficial.

Novos elementos gráficos poderão ser criados para o site institucional, desde que não alterem a logomarca ou descaracterizem a identidade fornecida.

A tipografia institucional permanece em aberto.

A direção de arte institucional permanece em aberto.

Os fundos, os elementos decorativos e os demais recursos visuais institucionais ainda não aprovados deverão ser definidos no desenvolvimento da identidade institucional, sem preencher essas lacunas por inferência.

Não presumir que a identidade visual dos congressos possa ser utilizada como substituta da identidade Medassina.

## 6. Identidades visuais dos congressos

As paletas documentadas das 15 logomarcas deverão ser preservadas.

Cada congresso possui quatro categorias de cores:

- Primária.
- Secundária.
- Terciária.
- Quaternária.

Também possui uma cor de fundo e uma cor de texto corrido.

As cores originais das logomarcas deverão permanecer identificadas como originais. As cores complementares sugeridas deverão permanecer identificadas como sugestões.

### 6.1. Paletas oficiais

Este documento é a fonte oficial e completa das paletas dos 15 congressos.

Cada paleta registra as quatro cores da identidade, a cor de fundo, a cor de texto, a identificação das cores originais e a identificação das cores complementares sugeridas.

| Congresso | Primária | Secundária | Terciária | Quaternária | Fundo | Texto |
|---|---|---|---|---|---|---|
| CAMED | `#1F5D52` | `#879977` | `#E9A416` | `#CF5684`* | `#F0F9F7` | `#042520` |
| CAPMED | `#0995E2` | `#F19ABD` | `#FEBB7D`* | `#013B5E`* | `#F1F8FD` | `#0C2131` |
| CBAMED | `#002E83` | `#CB191F` | `#FFBE33`* | `#6A97E8`* | `#F3F7FE` | `#141F32` |
| CBRMED | `#0066C7` | `#F15623` | `#FEBB73`* | `#002C5E`* | `#F2F7FE` | `#122032` |
| CCEMED | `#218C41` | `#FFC900` | `#036A9B`* | `#164622`* | `#F2F9F3` | `#112414` |
| CCMED | `#436EA5` | `#17A2D4` | `#194F89` | `#EEA830`* | `#F2F7FE` | `#122032` |
| CGMED | `#E9A416` | `#1F5D52` | `#65A443` | `#AC1C2F` | `#FBF6EF` | `#2A1D07` |
| CMED | `#485E88` | `#E04172` | `#09736B`* | `#E6B551`* | `#F3F7FE` | `#151F32` |
| COGMED | `#21A5B5` | `#76B341` | `#FFC900` | `#D95449`* | `#F0F9FA` | `#012429` |
| CONEM | `#002846` | `#E23100` | `#FF9311` | `#16607C` | `#002846` | `#FFFFFF` |
| CPAMED | `#E92A38` | `#0371CD` | `#403E42` | `#FDC173`* | `#FEF4F3` | `#301716` |
| CPMED | `#58595B` | `#D61C1F` | `#11909F`* | `#791A17`* | `#F3F7FE` | `#1E1F21` |
| CPRMED | `#008740` | `#2746A1` | `#002E83` | `#FCC535`* | `#F2F9F3` | `#102515` |
| CSCMED | `#00A64F` | `#ED3423` | `#5268C8`* | `#0B4A23`* | `#F2F9F3` | `#102515` |
| CTEM | `#F47B34` | `#3A6477` | `#F4BA3C`* | `#123847`* | `#FDF5F1` | `#2F190E` |

As cores sem asterisco, nas quatro categorias da identidade, são originais da logomarca.

\* Cor complementar ou harmônica sugerida, não original da logomarca.

As cores de fundo e de texto deverão ser carregadas nas configurações individuais dos projetos, conforme esta tabela.

### 6.1.1. Identidade aprovada do CONEM

Em 2026-12-28 o usuário aprovou a identidade visual escura do protótipo do CONEM para o site desse congresso.

A linha do CONEM na tabela acima passa a ser a paleta oficial da interface:

- Primária / fundo: `#002846`
- Secundária / CTA: `#E23100`
- Terciária / destaque: `#FF9311`
- Quaternária: `#16607C`
- Texto: `#FFFFFF`
- Fundo profundo complementar: `#001A2E`

A tipografia aprovada do CONEM é Montserrat para display e Inter para texto.

Os valores anteriores `#0D324E`, `#D74019`, `#E99329`, `#27657E`, fundo `#F1F8FD` e texto `#0E2131` ficam apenas como registro histórico da extração anterior da logomarca. Eles não orientam mais a interface do CONEM.

A logomarca oficial do CONEM permanece inalterada.

Esta aprovação vale somente para o CONEM. Não autoriza fundo escuro, Montserrat, Inter nem essa paleta nos outros congressos ou no site institucional.

A aprovação da identidade não dispensa contraste WCAG 2.2 AA. Combinações que não atinjam o mínimo devem ser ajustadas na implementação, sem trocar a direção escura aprovada.

### 6.2. Regras de utilização

1. A cor primária deverá orientar a identidade geral do projeto.
2. A cor secundária deverá complementar a composição.
3. As cores terciária e quaternária poderão ser utilizadas em destaques, detalhes, estados e elementos gráficos.
4. Não será obrigatório utilizar todas as quatro cores em todas as páginas.
5. A proporção 60/30/10 poderá ser utilizada como referência, sem caráter obrigatório.
6. A composição deverá considerar a personalidade visual de cada congresso.
7. Cores sugeridas não poderão ser apresentadas como cores originais da logomarca.
8. Nenhuma combinação de texto e fundo deverá ser aprovada sem validação de contraste.

## 7. Tipografia

A tipografia deverá ser configurável por identidade.

O sistema deverá permitir:

- Uma família tipográfica principal.
- Uma família secundária opcional.
- Pesos específicos.
- Escala de títulos.
- Escala de textos.
- Variações para elementos especiais.

A identidade institucional e cada congresso poderão utilizar combinações tipográficas diferentes.

As fontes deverão ser escolhidas considerando:

- Personalidade da marca.
- Legibilidade.
- Hierarquia.
- Disponibilidade de pesos.
- Desempenho de carregamento.
- Licenciamento e permissões de uso.

Não deverá existir uma única tipografia obrigatória para os 16 projetos.

A escala tipográfica deverá ser fluida e responsiva, evitando tamanhos rígidos que prejudiquem a experiência em telas menores.

## 8. Componentes compartilhados

Os componentes compartilhados deverão ficar em:

`shared/components/`

Eles deverão ser desenvolvidos para receber configurações e dados externos.

Princípios obrigatórios:

- Separação entre estrutura, conteúdo e identidade visual.
- Ausência de informações específicas de um congresso.
- Ausência de cores fixas de uma marca.
- Configuração por propriedades, atributos ou objetos de dados.
- Responsividade independente do projeto que os utiliza.
- Acessibilidade incorporada desde a implementação.
- Possibilidade de variação visual.
- Baixo acoplamento entre componentes.

Um componente compartilhado não deverá obrigar todos os projetos a utilizar a mesma composição.

Quando um componente possuir comportamento ou apresentação realmente exclusivos, deverá ser implementado localmente no projeto correspondente, sem criar complexidade desnecessária no núcleo compartilhado.

## 9. Navegação dos congressos

Todos os sites de congressos deverão possuir navegação principal que permita acesso às áreas fundamentais do evento.

A ordem oficial da navegação principal será:

1. VISÃO
2. LOCAL
3. MINICURSOS
4. CIENTÍFICO
5. ANAIS
6. ÁREA DO CONGRESSISTA
7. INGRESSO

A ordem deverá ser preservada como padrão de navegação.

A apresentação visual poderá variar conforme a identidade de cada congresso.

VISÃO, LOCAL, MINICURSOS, CIENTÍFICO e INGRESSO apontam para seções da landing page. ANAIS aponta para a página permanente de Anais. ÁREA DO CONGRESSISTA é um botão para o serviço externo de backend. Sem link oficial enviado, o botão permanece visível e sem destino.

### 9.1. Página de Anais

A página de Anais será independente da seção Científico da landing page.

As duas áreas possuem finalidades diferentes:

- Científico: submissão de trabalhos, editais, normas, avaliação, apresentação de trabalhos e orientações aos autores.
- Anais: disponibilização das publicações científicas do congresso, incluindo a edição atual e o arquivo histórico.

Cada congresso deverá possuir uma página permanente de Anais.

Exemplo:

`https://medassina.com.br/conem/anais/`

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

Não utilizar o ano da edição na URL.

A página deverá ser atualizada conforme as novas publicações forem disponibilizadas, mantendo o acesso às edições anteriores.

### 9.2. Estrutura da página

A página deverá contemplar:

**Apresentação**

Título e breve explicação sobre os Anais e as publicações científicas do congresso.

**Edição atual**

Deverá receber destaque visual e apresentar:

- Imagem oficial da capa da revista ou publicação.
- Nome da publicação.
- Identificação da edição.
- Ano, volume ou número, quando aplicável.
- Informações bibliográficas disponíveis.
- Botão de download da edição atual.

**Edições anteriores**

Deverá apresentar o histórico das publicações, organizado de maneira cronológica, preferencialmente da mais recente para a mais antiga.

Cada publicação deverá possuir:

- Capa individual.
- Identificação do ano.
- Título ou nome da edição.
- Volume e número, quando aplicáveis.
- Botão de download.

**Informações complementares**

Quando disponíveis, poderão ser apresentados:

- ISSN.
- DOI.
- Editora ou periódico responsável.
- Instituição responsável pela publicação.
- Links para plataformas científicas externas.

### 9.3. Componente de publicação

Deverá existir um componente reutilizável de publicação, denominado `PublicationCard`.

O componente deverá aceitar:

- Imagem da capa.
- Título.
- Ano.
- Volume ou número.
- Descrição.
- Link do arquivo.
- Formato do arquivo.
- Identificação de edição atual ou anterior.

A apresentação poderá variar entre a edição atual e o arquivo histórico.

A edição atual deverá receber maior destaque visual.

As capas e arquivos oficiais serão fornecidos pelo usuário posteriormente.

Até o recebimento dos materiais, utilizar apenas estruturas provisórias de desenvolvimento, sem inventar capas, títulos, dados bibliográficos ou links de download.

### 9.4. Organização dos arquivos

Os arquivos de publicação deverão ser organizados individualmente em cada congresso.

Exemplo:

```text
congressos/
└── conem/
    └── assets/
        └── publications/
            ├── covers/
            └── files/
```

Os arquivos de cada congresso não deverão ser misturados com os de outros eventos.

Os dados das publicações deverão ficar separados da estrutura visual do componente, permitindo adicionar novas edições sem reconstruir a página.

## 10. Módulos de experiência

O catálogo de módulos poderá incluir:

- Navegação.
- Hero.
- Contador regressivo.
- Apresentação.
- Diferenciais.
- Palestrantes.
- Programação.
- Minicursos.
- Atividades.
- Submissão científica.
- Anais.
- Localização.
- Hotel parceiro.
- Patrocinadores.
- Depoimentos.
- FAQ.
- Inscrições.
- Área do congressista.
- Rodapé.
- Modal jurídico.

Cada módulo deverá ser incluído conforme a necessidade real do congresso.

### 10.1. Navegação

Deverá permitir diferentes composições:

- Navegação horizontal.
- Navegação compacta.
- Menu responsivo.
- Navegação fixa, quando apropriado.
- Navegação com chamadas para ação.

A estrutura deverá aceitar itens, links, estados e identidade visual configuráveis.

### 10.2. Hero

O Hero deverá ser tratado como uma das principais áreas de direção de arte do projeto.

Poderá utilizar:

- Imagens.
- Vídeos.
- Composições gráficas.
- Elementos tipográficos.
- Fundos sólidos.
- Gradientes.
- Elementos decorativos.
- Diferentes alinhamentos e distribuições.

Não deverá existir um único modelo visual obrigatório.

O contador regressivo deverá integrar o Hero e ficar abaixo da navegação, conforme decisão já estabelecida.

### 10.3. Contador regressivo

O contador é um elemento obrigatório nos sites dos congressos.

Requisitos:

- Posicionamento no Hero, abaixo da navegação.
- Configuração individual por evento.
- Exibição de dias, horas, minutos e segundos.
- Comportamento responsivo.
- Atualização precisa.
- Tratamento adequado após o início ou encerramento do evento.
- Acessibilidade para leitores de tela.
- Identidade visual configurável.

O contador deverá utilizar a data e o horário configurados para o evento. Não deverá apresentar contagens fictícias ou datas presumidas.

O site institucional não deverá receber automaticamente esse módulo.

### 10.4. Hotel parceiro

O módulo de hotel parceiro deverá estar presente em todos os sites dos congressos.

Quando as informações ainda não estiverem disponíveis, deverá apresentar:

"Informações sobre hospedagem em breve"

Não inventar informações.

Não será permitido inventar:

- Nome de hotel.
- Tarifas.
- Descontos.
- Cupons.
- Links de reserva.
- Condições de hospedagem.

O módulo deverá permitir configurações individuais de imagem, descrição, tarifas, condições, links e chamadas para ação.

## 11. Conteúdo jurídico compartilhado

As políticas jurídicas serão centralizadas e compartilhadas entre os 15 congressos.

O conteúdo oficial é o mesmo para todos os congressos e não deverá ser duplicado nos diretórios individuais.

O sistema deverá utilizar um único documento-fonte e um único componente de apresentação.

### 11.1. Conteúdo

O documento deverá contemplar as informações oficiais de:

- Política de Privacidade.
- Política de Cancelamento.
- Proteção de Dados.

O texto jurídico deverá ser fornecido pelo usuário.

Não modificar, resumir, reinterpretar ou substituir o conteúdo oficial sem autorização expressa.

### 11.2. Componente LegalModal

O sistema deverá possuir um componente compartilhado denominado `LegalModal`.

Esse componente será acionado por um link no rodapé de todos os congressos.

Texto de referência para o link:

**Políticas, privacidade, proteção de dados e cancelamento**

Ao clicar, deverá abrir uma janela modal sobre a página atual, sem redirecionar o visitante.

### 11.3. Comportamento do modal

Requisitos:

- Apresentar o documento jurídico oficial.
- Permitir rolagem interna do conteúdo.
- Possuir botão de fechamento.
- Permitir fechamento pela tecla ESC.
- Permitir fechamento ao clicar fora da janela, quando apropriado.
- Bloquear a rolagem do fundo enquanto estiver aberto.
- Permitir navegação por teclado.
- Possuir foco acessível.
- Ser compatível com leitores de tela.
- Adaptar-se a dispositivos móveis.
- Preservar integralmente o conteúdo jurídico.

O modal deverá apresentar uma hierarquia clara para as três partes do documento.

### 11.4. Fonte única de conteúdo

A organização deverá seguir o princípio de fonte única.

Estrutura de referência:

```text
shared/
├── components/
│   └── legal-modal/
│       ├── legal-modal.css
│       └── legal-modal.js
│
└── content/
    └── legal/
        └── politicas.md
```

A extensão e o formato definitivo do documento poderão ser ajustados durante a implementação, preservando a fonte única.

Uma alteração no documento central deverá refletir-se em todos os congressos que utilizam o componente.

O conteúdo jurídico deverá ser compartilhado entre os 15 congressos. Sua utilização no site institucional dependerá da necessidade institucional.

Não criar versões individuais de políticas por congresso sem autorização.

## 12. Composição de páginas

A composição deverá ser independente por projeto.

O sistema não deverá exigir:

- Mesma ordem de seções.
- Mesma quantidade de módulos.
- Mesmo tamanho de Hero.
- Mesmo estilo de navegação.
- Mesma distribuição de cores.
- Mesmo tratamento de imagens.
- Mesmo padrão de composição visual.

A liberdade de composição deverá respeitar os requisitos funcionais, de acessibilidade, responsividade e desempenho.

A reutilização deverá acontecer prioritariamente no nível da infraestrutura e dos componentes, não na imposição de layouts idênticos.

## 13. Estados e interações

Os componentes deverão prever estados de interação coerentes.

Exemplos:

- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading.
- Success.
- Error.

Os estados deverão ser configuráveis por identidade, mantendo padrões de usabilidade e acessibilidade.

Não utilizar apenas mudança de cor para comunicar estados importantes.

Interações deverão apresentar feedback claro e previsível.

## 14. Imagens e elementos gráficos

O tratamento de imagens deverá fazer parte da identidade de cada projeto.

O sistema deverá permitir:

- Imagens em proporções variadas.
- Recortes específicos.
- Imagens de fundo.
- Sobreposições.
- Máscaras.
- Composições com múltiplas imagens.
- Elementos gráficos decorativos.
- Capas de publicações científicas.

As imagens deverão preservar sua qualidade e adequação ao contexto.

Não aplicar filtros, efeitos ou tratamentos padronizados automaticamente em todos os congressos.

A escolha do tratamento deverá respeitar a direção de arte individual.

A logomarca Medassina e as logomarcas dos congressos deverão ser preservadas conforme os arquivos oficiais fornecidos.

## 15. Animações

As animações deverão ser configuráveis por projeto.

O sistema poderá oferecer recursos compartilhados para:

- Transições.
- Microinterações.
- Entradas de elementos.
- Estados de botões.
- Animações de navegação.
- Efeitos de rolagem.

Entretanto, cada congresso poderá adotar uma linguagem de movimento própria.

As animações deverão respeitar:

- Desempenho.
- Responsividade.
- Acessibilidade.
- Preferência por movimento reduzido.
- Coerência com a identidade visual.

Não aplicar animações apenas por efeito decorativo.

## 16. Responsividade

Todos os componentes e módulos deverão funcionar adequadamente em dispositivos móveis, tablets e desktops.

O sistema deverá utilizar layouts flexíveis, grids adaptáveis e unidades responsivas.

As configurações de breakpoints deverão seguir `standards/responsive-design.md`.

Não será permitido considerar um componente aprovado apenas porque funciona em desktop.

A responsividade deverá ser validada na composição final de cada projeto.

## 17. Acessibilidade

O Design System deverá incorporar acessibilidade desde sua concepção.

Requisitos:

- HTML semântico.
- Contraste adequado.
- Navegação por teclado.
- Estados de foco visíveis.
- Rótulos e instruções em formulários.
- Textos alternativos.
- Estrutura correta de títulos.
- Compatibilidade com leitores de tela.
- Respeito à preferência por movimento reduzido.
- Acessibilidade de modais.
- Identificação adequada de links de download.

A referência de conformidade será WCAG 2.2 nível AA, conforme detalhado no padrão específico de acessibilidade.

## 18. Relação com o projeto CONEM

O CONEM será utilizado como projeto piloto para validar a arquitetura e a implementação do Design System.

O site CONEM 2026 servirá como referência para identificar:

- Módulos necessários.
- Funcionalidades.
- Tipos de conteúdo.
- Relações entre seções.
- Necessidades de navegação.
- Requisitos de inscrição.
- Informações científicas.
- Necessidades de hospedagem.
- Estrutura de patrocinadores e parceiros.

A página de Anais deverá ser incorporada à estrutura do projeto piloto.

O CONEM não será tratado como template visual obrigatório para os demais congressos.

Sua identidade visual deverá ser preservada e implementada de acordo com sua própria configuração. A identidade vigente do site CONEM é a direção escura aprovada em 2026-12-28, registrada na seção 6.1.1.

A aprovação técnica do CONEM não significará aprovação visual automática dos outros 14 congressos.

## 19. Organização geral dos arquivos

A implementação deverá respeitar a estrutura geral do repositório.

Referência:

```text
shared/
├── assets/logos/
├── components/
│   ├── congress-header/
│   ├── countdown/
│   ├── dialog/
│   ├── legal-modal/
│   ├── publication-card/
│   ├── site-footer/
│   ├── skip-link/
│   └── ticket-status/
├── content/legal/politicas.md
├── styles/
│   ├── base/
│   ├── tokens/        core.css e medassina.css
│   └── utilities/
└── utilities/

site/medassina/
├── index.html
├── 404.html
├── .htaccess
├── robots.txt
├── sitemap.xml
├── scripts/
└── styles/

congressos/<slug>/
├── index.html
├── anais/index.html
├── sitemap.xml
├── config/congress.js
├── content/
├── assets/
│   ├── fonts/
│   ├── img/
│   ├── logos/
│   └── publications/  covers/ e files/, quando houver Anais
├── scripts/
└── styles/
```

Essa é a estrutura existente em 2026-12-28. O Hero e a composição das páginas são locais de cada projeto. O CONEM mantém também `design-system/`, exclusivo dele. A paleta de cada congresso fica no próprio projeto, e não em um arquivo central.

Os arquivos compartilhados não deverão conter conteúdo ou identidade visual exclusiva de um projeto.

Os arquivos jurídicos deverão permanecer centralizados em `shared/content/legal/`.

Os arquivos de publicações deverão permanecer organizados dentro do respectivo congresso.

## 20. Processo de implementação e validação

A implementação do Design System deverá seguir um processo progressivo.

Este é o único processo oficial. Ao concluir uma etapa, apresentar o resultado e aguardar aprovação explícita do usuário antes da seguinte. Silêncio não é aprovação. A autorização de cada projeto fica em `docs/projetos.md`. Correções técnicas de baixo risco seguem a autonomia definida em `AGENTS.md`.

### Etapa 1 — Fundamentos

Definir e implementar a estrutura de tokens, estilos-base e configurações de identidade.

### Etapa 2 — Componentes centrais

Implementar os componentes compartilhados prioritários, validando sua flexibilidade e independência visual.

### Etapa 3 — Componentes específicos

Implementar e validar:

- PublicationCard.
- LegalModal.
- Navegação com a nova página de Anais.
- Estrutura de download de publicações.
- Integração do conteúdo jurídico centralizado.

### Etapa 4 — Aplicação no CONEM

Aplicar os fundamentos e componentes no projeto piloto.

### Etapa 5 — Validação visual e funcional

Avaliar o resultado em diferentes resoluções, estados e contextos de utilização.

### Etapa 6 — Ajustes do sistema

Corrigir problemas identificados e melhorar os componentes compartilhados sem comprometer a identidade do projeto.

### Etapa 7 — Expansão

Utilizar a infraestrutura validada para desenvolver os demais congressos e o site institucional, respeitando suas identidades e necessidades próprias.

A aprovação de cada projeto deverá seguir o processo independente definido em `standards/testing.md`.

## 21. Critérios de qualidade do Design System

O sistema será considerado adequado quando:

- Permitir a manutenção independente das 16 identidades.
- Evitar duplicação desnecessária de código.
- Permitir reutilização sem uniformização visual.
- Manter componentes desacoplados de conteúdos específicos.
- Permitir configurações individuais de marca.
- Preservar as cores originais das logomarcas.
- Preservar integralmente a logomarca Medassina.
- Permitir composições de página independentes.
- Disponibilizar uma página de Anais em cada congresso.
- Permitir a inclusão de novas edições e o download das publicações.
- Centralizar o conteúdo jurídico dos 15 congressos.
- Disponibilizar o modal jurídico no rodapé de cada congresso.
- Atender aos requisitos de acessibilidade.
- Funcionar adequadamente em diferentes dispositivos.
- Manter desempenho compatível com uma arquitetura estática.
- Permitir evolução sem comprometer os projetos já publicados.

## 22. Princípio fundamental

O Design System da Medassina deverá compartilhar inteligência técnica, não identidade visual.

A infraestrutura será comum. As experiências serão independentes.

Cada congresso deverá ser reconhecido como uma marca e uma experiência próprias, enquanto o site institucional deverá representar a Medassina como organização.

As funcionalidades compartilhadas deverão facilitar a operação da plataforma, sem restringir a liberdade de criação e composição de cada experiência.

A tecnologia deverá facilitar a diversidade visual, nunca restringi-la.
