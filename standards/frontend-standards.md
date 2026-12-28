# FRONTEND STANDARDS
## Padrões de Desenvolvimento Frontend da Plataforma Medassina

**Versão:** 1.3  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os padrões técnicos de desenvolvimento frontend para a plataforma digital Medassina.

A plataforma possui 16 experiências digitais independentes:

- Um site institucional.
- Quinze sites de congressos.

O objetivo é garantir que todos os projetos sejam desenvolvidos com código organizado, consistente, seguro, acessível, performático e de fácil manutenção.

Os padrões deverão orientar o desenvolvimento de:

- Estrutura HTML.
- Estilização CSS.
- Programação JavaScript.
- Componentes compartilhados.
- Componentes específicos.
- Organização de arquivos.
- Gerenciamento de conteúdo.
- Responsividade.
- Integrações externas.
- Testes e manutenção.

## 2. Arquitetura tecnológica

### 2.1. Tecnologias principais

A stack dos sites publicados será:

- HTML5.
- CSS3.
- JavaScript moderno (ES6+).

A implementação deverá priorizar tecnologias nativas da plataforma web.

O desenvolvimento, os testes e a automação utilizarão Node.js e npm, sem alterar a stack publicada.

Não introduzir frameworks, bibliotecas ou dependências desnecessárias.

### 2.2. Arquitetura estática

Todos os projetos deverão ser desenvolvidos para publicação como sites estáticos.

O resultado final deverá conter os arquivos necessários para execução em hospedagem estática.

Não depender de:

- Backend próprio.
- Banco de dados próprio.
- Servidor de aplicação.
- Autenticação desenvolvida internamente.
- Processos permanentes em servidor.
- APIs próprias obrigatórias para renderização das páginas.

Integrações externas poderão ser utilizadas quando necessárias, desde que sejam compatíveis com a arquitetura e possuam finalidade definida.

### 2.3. Ferramentas de build

O monorepo utilizará um processo leve de build para preparar os arquivos estáticos, conforme `docs/architecture/static-architecture.md`.

A ferramenta oficial de desenvolvimento e build é o Vite, sem framework de interface, conforme `docs/architecture/static-architecture.md`.

Exemplos de utilização:

- Processamento de CSS.
- Minificação.
- Otimização de imagens.
- Geração de arquivos.
- Organização de componentes.
- Verificação de código.
- Geração de páginas estáticas.

A ferramenta escolhida deverá ser compatível com a infraestrutura de publicação.

O uso de build não poderá transformar a aplicação em um sistema dependente de servidor para funcionar.

O resultado final deverá ser composto por HTML, CSS, JavaScript, imagens e demais recursos estáticos necessários.

### 2.4. Dependências

Toda dependência deverá possuir justificativa técnica.

Antes de adicionar uma biblioteca, avaliar:

- Necessidade real.
- Tamanho.
- Impacto no carregamento.
- Segurança.
- Manutenção.
- Compatibilidade.
- Possibilidade de implementação nativa.

Evitar bibliotecas para funcionalidades simples que possam ser resolvidas com HTML, CSS ou JavaScript nativo.

Não adicionar dependências apenas por conveniência momentânea.

## 3. Organização geral do código

A organização deverá respeitar a arquitetura do monorepo.

Estrutura de referência:

```text
medassina-congressos/
├── ENGINEERING.md
├── AGENTS.md
├── README.md
│
├── .cursor/
│   └── rules/
│
├── shared/
│   ├── components/
│   ├── styles/
│   ├── scripts/
│   ├── assets/
│   ├── content/
│   └── utilities/
│
├── standards/
│
├── site/
│   └── medassina/
│
├── congressos/
│   ├── conem/
│   ├── cmed/
│   ├── cpmed/
│   └── ...
│
└── docs/
```

Cada projeto deverá possuir organização interna clara.

Os arquivos deverão ser separados conforme sua responsabilidade.

Não concentrar toda a estrutura HTML, CSS e JavaScript em um único arquivo quando a complexidade justificar a separação.

## 4. HTML5

### 4.1. HTML semântico

Utilizar HTML5 semântico como padrão.

Elementos deverão ser escolhidos conforme sua finalidade.

Utilizar adequadamente:

- `header`
- `nav`
- `main`
- `section`
- `article`
- `aside`
- `footer`
- `figure`
- `figcaption`
- `address`
- `button`
- `form`

Não utilizar elementos semânticos apenas por conveniência de estilização.

A estrutura deverá representar corretamente a organização e a hierarquia do conteúdo.

### 4.2. Estrutura de documentos

Todas as páginas deverão possuir:

- Declaração correta de HTML5.
- Atributo de idioma.
- Codificação UTF-8.
- Meta viewport.
- Título específico.
- Metadados adequados.
- Estrutura semântica.
- Referências corretas aos arquivos CSS e JavaScript.

Exemplo:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nome do Congresso</title>
</head>
<body>
  <header>
    <!-- Navegação -->
  </header>

  <main>
    <!-- Conteúdo principal -->
  </main>

  <footer>
    <!-- Rodapé -->
  </footer>
</body>
</html>
```

### 4.3. Hierarquia de títulos

Manter hierarquia lógica de títulos.

Regras:

- Um título principal identificável por página.
- Utilização coerente de H1, H2, H3 e demais níveis.
- Não escolher títulos apenas pelo tamanho visual.
- Não pular níveis sem justificativa estrutural.
- Não utilizar títulos para elementos que não sejam títulos.

A hierarquia deverá facilitar navegação, acessibilidade e compreensão do conteúdo.

### 4.4. Atributos e identificadores

Utilizar atributos HTML de maneira consistente.

Regras:

- IDs deverão ser únicos por documento.
- Classes deverão possuir nomes descritivos.
- Atributos ARIA deverão ser utilizados quando necessários.
- Não utilizar atributos obsoletos.
- Evitar elementos interativos aninhados de maneira inválida.
- Não utilizar elementos semânticos incorretamente.

### 4.5. Conteúdo e estrutura

Manter separação entre estrutura e conteúdo sempre que isso facilitar a manutenção.

Informações específicas de cada congresso não deverão ficar espalhadas desnecessariamente pelo código dos componentes compartilhados.

Datas, locais, nomes, links, preços, programação e informações operacionais deverão possuir uma organização clara.

Não inventar informações para preencher conteúdos ausentes.

## 5. CSS3

### 5.1. Princípios

O CSS deverá ser organizado, modular e previsível.

Priorizar:

- CSS moderno.
- Custom Properties.
- Flexbox.
- CSS Grid.
- Unidades relativas.
- Media Queries.
- Container Queries quando justificadas.
- Recursos nativos de responsividade.

Evitar soluções improvisadas, seletores excessivamente complexos e dependência de valores fixos.

### 5.2. CSS Custom Properties

Utilizar variáveis CSS para centralizar valores reutilizáveis.

Os tokens deverão seguir a estrutura estabelecida em `standards/design-system.md`.

Não espalhar cores, espaçamentos, raios, sombras e outros valores repetidos pelos arquivos.

Exemplo:

```css
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;

  --radius-small: 0.375rem;
  --radius-medium: 0.75rem;

  --transition-fast: 150ms;
  --transition-normal: 250ms;
}
```

Os valores apresentados são ilustrativos. A definição oficial deverá permanecer centralizada nos tokens.

### 5.3. Organização dos estilos

Separar estilos por responsabilidade.

Estrutura de referência:

```text
styles/
├── tokens/
├── base/
├── layout/
├── components/
├── sections/
├── utilities/
└── responsive/
```

A estrutura poderá variar conforme a complexidade do projeto, mas deverá manter separação lógica.

Não criar dezenas de arquivos sem necessidade.

Não concentrar toda a estilização em um arquivo monolítico quando isso dificultar a manutenção.

### 5.4. Nomenclatura

Utilizar classes com nomes claros e consistentes.

Exemplos:

```css
.hero {}
.hero__title {}
.hero__description {}
.hero__actions {}

.navigation {}
.navigation__item {}
.navigation__link {}

.publication-card {}
.publication-card__cover {}
.publication-card__title {}
```

Poderá ser utilizado um padrão inspirado em BEM.

O importante é manter uma convenção consistente dentro de todo o projeto.

Evitar nomes genéricos como:

- `.box`
- `.item`
- `.content`
- `.blue`
- `.section2`

Quando não houver contexto suficiente para compreender a finalidade da classe.

### 5.5. Escopo dos estilos

Os estilos deverão possuir escopo previsível.

Regras:

1. Evitar seletores globais que alterem componentes de forma inesperada.
2. Evitar dependência de estruturas profundas do HTML.
3. Não utilizar IDs como padrão de estilização.
4. Não utilizar `!important` como solução recorrente.
5. Não criar conflitos entre estilos compartilhados e locais.
6. Não aplicar estilos específicos de um congresso em outros projetos.
7. Evitar seletores excessivamente abrangentes.

O CSS compartilhado deverá funcionar sem impor a identidade visual de um projeto aos demais.

### 5.6. Responsividade

Desenvolver com abordagem mobile-first.

Utilizar layouts fluidos e breakpoints conforme `.cursor/rules/responsive-design.mdc`.

Evitar:

- Larguras rígidas desnecessárias.
- Alturas fixas que cortem conteúdo.
- Textos que ultrapassem contêineres.
- Elementos que provoquem rolagem horizontal involuntária.
- Dependência de dimensões específicas de uma única tela.

A responsividade deverá ser avaliada na página completa, não apenas em componentes isolados.

## 6. JavaScript

### 6.1. Padrão de linguagem

Utilizar JavaScript moderno (ES6+).

Priorizar:

- `const` e `let`.
- Arrow functions quando apropriadas.
- Template literals.
- Destructuring.
- Modules.
- Promises.
- Async/await.
- Métodos modernos de arrays.
- Recursos nativos do navegador.

Evitar padrões antigos quando houver alternativa moderna, segura e compatível.

### 6.2. Organização

O JavaScript deverá ser dividido conforme responsabilidade.

Estrutura de referência:

```text
scripts/
├── main.js
├── modules/
│   ├── navigation.js
│   ├── countdown.js
│   ├── modal.js
│   └── publications.js
├── utilities/
└── config/
```

Não concentrar todas as funcionalidades em um único arquivo principal.

O arquivo de inicialização deverá coordenar os módulos necessários.

### 6.3. Módulos ES

Utilizar módulos JavaScript quando apropriado.

Exemplo:

```javascript
// countdown.js

export function initializeCountdown(targetDate) {
  // Implementação do contador
}
```

```javascript
// main.js

import { initializeCountdown } from "./modules/countdown.js";

initializeCountdown(""); // Sem data oficial confirmada, não ligar a contagem.
```

Os caminhos deverão corresponder à estrutura real dos arquivos publicados.

### 6.4. Separação de responsabilidades

Cada módulo deverá possuir responsabilidade clara.

Exemplos:

- Navegação: abertura, fechamento e estados do menu.
- Contador: cálculo e atualização do tempo.
- Modal: abertura, fechamento e gerenciamento de foco.
- Publicações: apresentação e navegação dos arquivos.
- Formulários: validação e feedback.
- Animações: inicialização e controle de efeitos.

Evitar funções que misturem diversas responsabilidades sem necessidade.

### 6.5. Inicialização segura

Os scripts deverão ser inicializados de maneira previsível.

Regras:

- Não executar funcionalidades antes de os elementos necessários estarem disponíveis.
- Verificar a existência dos elementos antes de manipulá-los.
- Evitar erros quando um módulo não estiver presente em determinada página.
- Não registrar eventos repetidamente sem necessidade.
- Evitar variáveis globais desnecessárias.
- Prever tratamento de erros em operações assíncronas.

Um módulo compartilhado deverá funcionar apenas nas páginas em que seus elementos estiverem presentes.

### 6.6. Manipulação do DOM

Utilizar APIs nativas do navegador.

Priorizar:

- `querySelector`
- `querySelectorAll`
- `addEventListener`
- `classList`
- `createElement`
- `append`
- `remove`
- `dataset`

Evitar manipulações excessivas ou desnecessárias do DOM.

Não utilizar `innerHTML` com dados externos ou não confiáveis.

Quando for necessário inserir conteúdo dinâmico, utilizar métodos seguros e apropriados.

### 6.7. Eventos e interações

Os eventos deverão ser organizados e previsíveis.

Regras:

- Utilizar `addEventListener`.
- Evitar handlers inline no HTML.
- Remover listeners quando necessário.
- Evitar eventos duplicados.
- Garantir funcionamento por teclado.
- Prever estados de carregamento e erro quando aplicável.
- Não depender exclusivamente de eventos de mouse.

## 7. Componentes compartilhados

### 7.1. Princípio de reutilização

Os componentes compartilhados deverão ser desenvolvidos em:

`shared/components/`

Sua finalidade é reduzir duplicação de código e centralizar funcionalidades comuns.

Não deverão impor identidade visual ou conteúdo específico.

### 7.2. Responsabilidade

Um componente compartilhado deverá possuir:

- Responsabilidade clara.
- Estrutura previsível.
- Configuração independente.
- Estilos controlados.
- Comportamento documentado.
- Requisitos de acessibilidade.
- Compatibilidade com diferentes identidades.

### 7.3. Configuração

Sempre que necessário, componentes deverão receber dados e configurações externos.

Exemplos:

- Textos.
- Links.
- Imagens.
- Cores.
- Datas.
- Estados.
- Configurações de apresentação.
- Conteúdo específico.

Não inserir nomes de congressos, datas ou informações particulares diretamente em componentes compartilhados.

### 7.4. Variações visuais

Um componente poderá possuir diferentes apresentações visuais.

A reutilização não exige que todos os projetos apresentem o mesmo layout.

Quando as diferenças forem grandes, poderão existir variantes ou implementações específicas.

Não transformar um componente simples em uma estrutura excessivamente complexa para atender casos que não possuem relação funcional real.

### 7.5. Alterações

Uma alteração em componente compartilhado deverá considerar seus impactos nos 16 projetos.

Não presumir que uma alteração visual adequada ao CONEM será adequada automaticamente aos demais congressos ou ao institucional.

Toda mudança relevante deverá ser validada nos projetos afetados.

## 8. Componentes específicos

Os componentes específicos deverão permanecer dentro do diretório do projeto correspondente.

Utilizar essa abordagem quando:

- A funcionalidade for exclusiva.
- A estrutura não tiver potencial real de reutilização.
- A apresentação depender de características particulares.
- A generalização aumentar desnecessariamente a complexidade.

Não compartilhar componentes apenas para reduzir a quantidade de arquivos.

O critério deverá ser a coerência arquitetural e a manutenção futura.

## 9. Conteúdo e configurações

### 9.1. Separação entre conteúdo e código

Sempre que possível, manter informações específicas separadas da estrutura dos componentes.

Exemplos:

- Nome do congresso.
- Data.
- Local.
- Descrição.
- Palestrantes.
- Programação.
- Preços.
- Links.
- Informações de hotel.
- Publicações científicas.

A organização poderá utilizar arquivos JavaScript, JSON ou HTML conforme a natureza dos dados e a arquitetura escolhida.

### 9.2. Informações oficiais

Não inventar informações.

Quando algum dado estiver pendente:

- Utilizar indicação de informação indisponível.
- Não criar valores fictícios.
- Não inventar links.
- Não presumir datas.
- Não utilizar dados de edições anteriores como se fossem atuais.

### 9.3. Dados compartilhados

Conteúdos que pertencem a todos os projetos deverão possuir uma fonte centralizada.

Exemplo:

- Conteúdo jurídico compartilhado.
- Configurações globais.
- Componentes comuns.

Conteúdos específicos deverão permanecer no projeto correspondente.

Exemplo:

- Publicações do CONEM.
- Programação do CAMED.
- Palestrantes do CTEM.

## 10. Funcionalidades importantes da plataforma

### 10.1. Navegação

Os menus deverão possuir:

- Estrutura semântica.
- Estados visuais.
- Funcionamento por teclado.
- Adaptação mobile.
- Links válidos.
- Indicação da página atual quando apropriado.

A navegação dos congressos deverá seguir o padrão definido em `standards/design-system.md`.

### 10.2. Contador regressivo

O contador deverá:

- Utilizar data e horário configurados.
- Calcular o tempo corretamente.
- Atualizar sem recarregar a página.
- Tratar eventos iniciados ou encerrados.
- Funcionar em dispositivos móveis.
- Evitar intervalos duplicados.
- Apresentar informações acessíveis.

Não utilizar datas fictícias ou valores fixos para simular a contagem.

### 10.3. Anais e publicações

A página de Anais deverá permitir:

- Apresentação da edição atual.
- Exibição da capa.
- Identificação da publicação.
- Download da edição atual.
- Listagem de edições anteriores.
- Download individual de cada edição.

Os arquivos deverão ficar organizados dentro do projeto correspondente.

Os links deverão apontar para arquivos efetivamente disponíveis.

Não apresentar botões de download funcionais quando o arquivo ainda não tiver sido fornecido.

### 10.4. Modal jurídico

O `LegalModal` deverá ser compartilhado entre os congressos.

O conteúdo jurídico deverá possuir uma única fonte oficial.

O componente deverá:

- Abrir sem recarregar a página.
- Controlar foco.
- Permitir fechamento por teclado.
- Bloquear a rolagem do fundo.
- Apresentar o documento completo.
- Funcionar em dispositivos móveis.

Não duplicar o conteúdo jurídico nos diretórios individuais.

### 10.5. Formulários

Os formulários deverão apresentar:

- Rótulos claros.
- Validação.
- Mensagens de erro.
- Estados de carregamento.
- Feedback de sucesso.
- Proteção contra envios acidentais.

Integrações externas deverão ser identificadas e documentadas.

Não simular envio bem-sucedido quando não existir integração funcional.

## 11. Segurança frontend

A segurança deverá ser considerada durante todo o desenvolvimento.

Regras:

1. Não inserir chaves secretas em arquivos frontend.
2. Não armazenar credenciais em JavaScript público.
3. Não inserir informações sensíveis em código-fonte.
4. Validar e tratar dados recebidos de fontes externas.
5. Evitar inserção insegura de HTML.
6. Utilizar HTTPS nas integrações.
7. Avaliar a segurança de bibliotecas externas.
8. Não carregar scripts de fontes desconhecidas.
9. Não expor dados pessoais desnecessariamente.
10. Não confiar exclusivamente na validação realizada pelo navegador.

Qualquer funcionalidade que exija credenciais secretas ou processamento protegido deverá utilizar um serviço externo apropriado, sem expor segredos no frontend.

## 12. Performance

O código deverá priorizar carregamento rápido e execução eficiente.

Regras:

- Evitar JavaScript desnecessário.
- Minimizar dependências.
- Carregar recursos de forma apropriada.
- Evitar bloqueios de renderização.
- Otimizar imagens.
- Utilizar fontes com carregamento eficiente.
- Evitar animações pesadas.
- Reduzir operações excessivas no DOM.
- Aplicar lazy loading quando apropriado.
- Evitar scripts de terceiros sem necessidade.

Os requisitos detalhados deverão seguir `standards/performance.md`.

## 13. Acessibilidade

Todos os projetos deverão incorporar acessibilidade desde o desenvolvimento.

Requisitos:

- HTML semântico.
- Contraste adequado.
- Navegação por teclado.
- Foco visível.
- Textos alternativos.
- Formulários acessíveis.
- Identificação de erros.
- Compatibilidade com leitores de tela.
- Respeito a movimento reduzido.
- Estrutura correta de títulos.
- Modais acessíveis.

A referência será WCAG 2.2 nível AA.

Seguir o documento específico `standards/accessibility.md`.

## 14. URLs, caminhos e publicação

### 14.1. URLs permanentes

Cada congresso deverá possuir uma URL permanente.

Exemplos canônicos, com barra final:

- `/conem/`
- `/cmed/`
- `/cpmed/`
- `/ctem/`
- `/conem/anais/`

A versão sem barra final deve redirecionar de forma permanente para a versão com barra.

Não incluir o ano da edição na URL.

Cada congresso é uma landing page. A página de Anais é a única página adicional e preserva downloads de edições anteriores, sem criar URL por ano. Não criar páginas próprias para Local, Hotel, Minicursos, Científico, Visão, Área do Congressista ou Ingresso. Área do Congressista permanece somente como botão do backend externo.

As páginas deverão ser atualizadas conforme a edição vigente, preservando a URL permanente.

### 14.2. Caminhos relativos e absolutos

Os caminhos de arquivos deverão considerar a localização real da página e a estrutura de publicação.

Não presumir que todos os projetos serão publicados na raiz do domínio.

Os recursos compartilhados deverão possuir referências compatíveis com os caminhos finais de publicação.

Testar os caminhos no ambiente de produção ou em uma simulação equivalente.

### 14.3. Publicação estática

A publicação deverá funcionar na infraestrutura de hospedagem definida para o projeto.

Considerar:

- Caminhos de recursos.
- Rotas.
- Arquivos de entrada.
- Redirecionamentos.
- HTTPS.
- Cache.
- MIME types.
- Links internos.
- Arquivos de download.

Não depender de comportamentos específicos do ambiente local.

## 15. Compatibilidade

Os projetos deverão funcionar nas versões atuais dos principais navegadores:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari.

Considerar especialmente as diferenças de renderização entre navegadores e dispositivos móveis.

Não utilizar recursos experimentais sem necessidade ou sem alternativa compatível.

Quando um recurso avançado for essencial à direção de arte, avaliar fallback adequado.

## 16. Qualidade e legibilidade do código

O código deverá ser escrito para facilitar leitura, manutenção e evolução.

Regras:

- Nomes descritivos.
- Funções com responsabilidades claras.
- Evitar duplicação.
- Evitar abstrações desnecessárias.
- Comentários apenas quando acrescentarem contexto.
- Indentação consistente.
- Organização lógica.
- Tratamento de erros.
- Ausência de código morto.
- Ausência de dependências não utilizadas.

Não escrever código excessivamente compacto apenas para reduzir linhas.

Não utilizar comentários para substituir uma implementação bem organizada.

## 17. Validação técnica

Toda implementação deverá passar por verificações adequadas.

Verificar:

- Erros de console.
- Erros de carregamento.
- HTML inválido.
- CSS quebrado.
- JavaScript com falhas.
- Links incorretos.
- Caminhos de arquivos.
- Funcionamento dos módulos.
- Responsividade.
- Acessibilidade.
- Compatibilidade.
- Performance.

A validação deverá ocorrer durante o desenvolvimento e antes da publicação.

## 18. Processo de desenvolvimento

O desenvolvimento deverá seguir um fluxo organizado.

### Etapa 1 — Entendimento

Analisar os requisitos, a documentação e o escopo da funcionalidade.

### Etapa 2 — Planejamento

Identificar arquivos, componentes, dependências e impactos.

### Etapa 3 — Implementação

Desenvolver seguindo os padrões de arquitetura e código.

### Etapa 4 — Verificação

Executar verificações funcionais e técnicas.

### Etapa 5 — Revisão

Avaliar legibilidade, manutenção, segurança e desempenho.

### Etapa 6 — Validação

Validar a funcionalidade na experiência final.

### Etapa 7 — Documentação

Atualizar a documentação quando houver mudanças arquiteturais ou funcionais relevantes.

Não realizar alterações amplas sem compreender os impactos sobre os demais projetos.

## 19. Critérios de qualidade

Uma implementação será considerada tecnicamente adequada quando:

- Respeitar a arquitetura estática.
- Utilizar HTML semântico.
- Possuir CSS organizado.
- Utilizar JavaScript modular quando apropriado.
- Evitar dependências desnecessárias.
- Manter separação entre conteúdo, estrutura e identidade.
- Reutilizar componentes de maneira coerente.
- Preservar a independência dos projetos.
- Atender aos requisitos de segurança.
- Atender aos requisitos de acessibilidade.
- Apresentar desempenho adequado.
- Funcionar em diferentes dispositivos e navegadores.
- Não apresentar erros técnicos relevantes.
- Possuir código legível e sustentável.

## 20. Princípio fundamental

O frontend da Medassina deverá ser tecnicamente consistente, leve, organizado e sustentável.

A arquitetura compartilhada deverá facilitar o desenvolvimento das 16 experiências, sem comprometer sua independência visual ou funcional.

A simplicidade técnica deverá ser priorizada sempre que atender aos requisitos.

A complexidade deverá existir somente quando houver uma necessidade real.

O código deverá ser desenvolvido para funcionar hoje e permanecer compreensível e sustentável nas próximas edições dos congressos.
