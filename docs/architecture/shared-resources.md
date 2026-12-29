# SHARED RESOURCES
## Arquitetura de Recursos Compartilhados da Plataforma Medassina

**Versão:** 1.4  
**Status:** Aprovado  
**Localização:** `docs/architecture/shared-resources.md`  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os princípios, critérios, responsabilidades e regras para compartilhamento de recursos técnicos entre os 16 projetos da plataforma Medassina.

O objetivo é reduzir duplicações, facilitar manutenção e promover consistência técnica sem comprometer:

- Identidade visual.
- Direção de arte.
- Autonomia funcional.
- Estrutura de páginas.
- Conteúdo editorial.
- Independência de desenvolvimento.
- Publicação individual.

O compartilhamento deverá ser uma decisão técnica justificada, nunca uma obrigação indiscriminada.

Este documento detalha a arquitetura de recursos compartilhados. Ele não cria decisões arquiteturais independentes e deverá respeitar `ENGINEERING.md`, `standards/` e `docs/architecture/monorepo-structure.md`.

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

`docs/architecture/overview.md` detalha a arquitetura geral. `docs/architecture/monorepo-structure.md` detalha a organização física do repositório. `docs/architecture/static-architecture.md` detalha a incorporação dos recursos compartilhados no resultado publicado. Este documento detalha o compartilhamento de recursos. Nenhum deles pode contrariar `ENGINEERING.md` ou `standards/`.

## 3. Princípio fundamental

A plataforma Medassina deverá compartilhar infraestrutura e comportamentos quando houver benefício técnico real, preservando a liberdade de apresentação e implementação de cada projeto.

O compartilhamento não poderá impor:

- Uma identidade visual única.
- Uma estrutura de página obrigatória.
- Uma hierarquia visual padronizada.
- Uma linguagem de animação uniforme.
- Uma composição visual comum.
- Uma experiência editorial idêntica.

Os recursos compartilhados deverão ser suficientemente desacoplados para permitir implementações distintas.

## 4. Localização dos recursos compartilhados

Os recursos reutilizáveis deverão permanecer em:

`shared/`

Estrutura de referência:

```text
shared/
├── components/
├── styles/
├── scripts/
├── assets/
│   └── logos/
├── utilities/
└── content/
    └── legal/
        └── politicas.md
```

Cada diretório possui responsabilidade específica.

Não utilizar `shared/` como depósito genérico de arquivos ou como substituto da organização dos projetos individuais.

Neste momento, o repositório já possui as logomarcas institucionais em `shared/assets/logos/`, o texto jurídico em `shared/content/legal/politicas.md`, tokens técnicos em `shared/styles/`, componentes compartilhados `LegalModal`, `PublicationCard`, diálogo, skip link, cabeçalho de congresso, rodapé, contador e estado de ingresso, além de utilitários JavaScript em `shared/utilities/`. O CONEM consome esses recursos no piloto técnico. Os demais projetos ainda são stubs.

Não criar arquivos vazios apenas para reproduzir a árvore.

## 5. Critérios para compartilhamento

Um recurso poderá ser compartilhado quando atender a uma ou mais das seguintes condições:

- É utilizado por mais de um projeto.
- Possui comportamento técnico comum.
- Sua manutenção centralizada reduz duplicação.
- Sua atualização pode ser controlada com segurança.
- Pode ser configurado sem impor identidade visual.
- Sua reutilização não cria acoplamento excessivo.

Antes de compartilhar um recurso, avaliar:

1. Quais projetos realmente precisam dele?
2. O comportamento é suficientemente comum?
3. O recurso depende de identidade visual específica?
4. É possível personalizá-lo por projeto?
5. Quais projetos serão afetados por alterações?
6. O custo de manutenção compartilhada é inferior ao da implementação individual?

Não compartilhar um recurso apenas porque dois projetos apresentam elementos visualmente semelhantes.

## 6. Componentes compartilhados

Localização:

`shared/components/`

Os componentes deverão encapsular comportamentos reutilizáveis, mantendo flexibilidade de apresentação.

Os requisitos de implementação deverão respeitar `standards/design-system.md` e `standards/frontend-standards.md`.

### 6.1. Responsabilidades

Um componente compartilhado deverá:

- Ter responsabilidade claramente definida.
- Possuir interface de utilização documentada.
- Receber configurações explícitas.
- Evitar dependências de projetos específicos.
- Permitir personalização visual.
- Possuir comportamento previsível.
- Ser testável de forma independente.
- Evitar efeitos colaterais em outros componentes.
- Não conter cores fixas de uma marca.
- Não conter informações específicas de um congresso.

### 6.2. Separação entre comportamento e apresentação

Sempre que tecnicamente apropriado, separar:

- Estrutura HTML.
- Comportamento JavaScript.
- Estilos CSS.
- Conteúdo.
- Configurações visuais.

O componente não deverá assumir que todos os projetos utilizam as mesmas cores, fontes, espaçamentos ou composições.

A aparência poderá ser controlada por configurações, tokens e estilos definidos pelo projeto consumidor.

### 6.3. Componentes compartilhados obrigatórios

A plataforma possui componentes cuja reutilização já foi aprovada.

#### LegalModal

Responsabilidade:

Apresentar o conteúdo jurídico oficial compartilhado.

Fonte do conteúdo:

`shared/content/legal/politicas.md`

Regras:

- Presença obrigatória no rodapé dos 15 congressos.
- Utilização do mesmo conteúdo jurídico oficial.
- Adaptação visual à identidade de cada congresso.
- Comportamento acessível.
- Navegação por teclado.
- Fechamento previsível.
- Responsividade.
- Preservação integral do conteúdo jurídico.
- Alterações no texto exigem aprovação humana explícita.

O componente poderá ser utilizado pelo site institucional quando aplicável.

A aparência não deverá ser idêntica entre os projetos.

O texto de referência do link no rodapé é: **Políticas, privacidade, proteção de dados e cancelamento**.

#### PublicationCard

Responsabilidade:

Apresentar publicações científicas e arquivos disponíveis na seção de Anais.

Regras:

- Utilização compartilhada pelos congressos.
- Apresentação da capa da publicação.
- Exibição dos dados bibliográficos disponíveis.
- Acesso ao download correspondente.
- Suporte a publicações atuais e históricas.
- Adaptação visual à identidade de cada congresso.
- Tratamento adequado de arquivos indisponíveis.

Os dados e arquivos deverão permanecer organizados por congresso.

Os arquivos de publicação deverão permanecer em `congressos/<slug>/assets/publications/`, conforme `standards/design-system.md` e `docs/architecture/monorepo-structure.md`.

O componente não poderá conter informações específicas de uma edição diretamente em seu código.

Não inventar capas, títulos, dados bibliográficos ou links de download.

## 7. Estilos compartilhados

Localização:

`shared/styles/`

Os estilos compartilhados deverão atender necessidades técnicas ou funcionais comuns.

Exemplos:

- Normalizações CSS.
- Estilos estruturais de componentes compartilhados.
- Utilitários técnicos.
- Recursos de acessibilidade.
- Tokens primitivos quando realmente compartilháveis.
- Estilos necessários ao funcionamento de elementos comuns.

### 7.1. Limites

Não centralizar em um único arquivo obrigatório:

- Todas as paletas dos congressos.
- Todas as tipografias.
- Todas as direções de arte.
- Todas as regras de composição.
- Todos os estilos de páginas.
- Todas as animações específicas.

Cada projeto deverá preservar controle sobre seus próprios estilos.

As paletas oficiais institucionais e dos 15 congressos deverão seguir `standards/design-system.md`.

A logomarca institucional aprovada é `shared/assets/logos/LOGO_MEDASSINA.webp`. As quatro cores institucionais aprovadas são `#4E5A62`, `#48887B`, `#EC504A` e `#FFCC29`. A tipografia institucional permanece em aberto. A direção de arte institucional permanece em aberto.

### 7.2. Tokens

O sistema de design deverá respeitar as camadas definidas em `standards/design-system.md`.

Os tokens deverão distinguir:

- Valores técnicos compartilháveis.
- Tokens semânticos da identidade institucional.
- Tokens específicos da identidade de cada congresso.
- Tokens de componentes.

A reutilização de uma estrutura de tokens não obriga projetos diferentes a utilizar os mesmos valores.

O núcleo compartilhado deverá consumir variáveis, sem depender de códigos hexadecimais específicos de um congresso.

## 8. Scripts compartilhados

Localização:

`shared/components/<nome>/`, junto do componente, ou `shared/utilities/`. Não existe `shared/scripts/`.

Deverão conter comportamentos JavaScript reutilizáveis.

Exemplos:

- Inicialização de componentes compartilhados.
- Comportamentos de modais.
- Funções comuns de navegação.
- Manipulação de elementos reutilizáveis.
- Comportamentos funcionais independentes da identidade visual.

### 8.1. Requisitos

Os scripts deverão:

- Utilizar módulos ES quando apropriado.
- Evitar variáveis globais desnecessárias.
- Evitar dependências de estruturas HTML específicas de um congresso.
- Permitir inicialização controlada.
- Evitar executar funcionalidades que o projeto não utiliza.
- Tratar erros sem comprometer a página inteira.
- Respeitar acessibilidade.
- Evitar conflitos entre múltiplas instâncias.
- Respeitar `prefers-reduced-motion`.

Um projeto não deverá carregar indiscriminadamente todos os scripts compartilhados.

Deverá importar somente o que efetivamente utiliza.

## 9. Assets compartilhados

Localização:

`shared/assets/`

Armazena recursos que pertencem à plataforma ou que são efetivamente utilizados por múltiplos projetos.

Exemplos:

- Logomarca institucional.
- Ícones comuns.
- Recursos gráficos institucionais.
- Materiais de uso transversal.

A logomarca oficial Medassina deverá permanecer em:

`shared/assets/logos/LOGO_MEDASSINA.webp`

As demais logomarcas institucionais da Medassina também ficam em `shared/assets/logos/`.

Fotografias, logomarcas, imagens de patrocinadores e materiais exclusivos dos congressos deverão permanecer nos diretórios dos respectivos projetos. As logomarcas de cada congresso ficam em `congressos/<slug>/assets/logos/`.

Não mover assets para `shared/` apenas para centralizar armazenamento.

## 10. Utilities compartilhadas

Localização:

`shared/utilities/`

Armazena funções auxiliares independentes da interface.

Exemplos:

- Formatação de datas.
- Formatação numérica.
- Validações.
- Funções de manipulação de dados.
- Operações auxiliares.
- Tratamento de informações.

As utilities deverão possuir entradas e saídas previsíveis.

Não deverão depender de elementos visuais ou de estruturas HTML específicas.

Evitar abstrações genéricas sem necessidade concreta.

## 11. Conteúdos compartilhados

Localização:

`shared/content/`

Deverá conter apenas conteúdos cuja utilização seja realmente transversal.

### 11.1. Conteúdo jurídico

Arquivo oficial:

`shared/content/legal/politicas.md`

Regras:

- O arquivo é a fonte oficial do conteúdo jurídico compartilhado.
- O conteúdo deverá ser preservado integralmente.
- Alterações exigem aprovação humana explícita.
- O `LegalModal` deverá apresentar o conteúdo sem modificar seu significado.
- Os projetos poderão adaptar a apresentação visual, mas não o conteúdo jurídico aprovado.

### 11.2. Conteúdos exclusivos

Não armazenar em `shared/content/`:

- Programações específicas.
- Listas de palestrantes.
- Editais de congressos.
- Preços.
- Datas.
- Informações de hospedagem específicas.
- Patrocinadores.
- Documentos científicos específicos.
- Comunicados de uma edição.
- Capas e arquivos de Anais de um congresso.

Essas informações deverão permanecer no projeto correspondente.

## 12. Configuração dos recursos compartilhados

Os recursos deverão aceitar configurações explícitas quando necessário.

Exemplos:

- Classes CSS.
- Tokens de identidade visual.
- Conteúdo.
- Identificadores.
- Estados.
- Opções de comportamento.
- Configurações de acessibilidade.

Evitar componentes que dependam de identificar automaticamente qual congresso está sendo executado para assumir comportamentos implícitos.

A configuração deverá ser explícita e documentada.

Um componente compartilhado não poderá alterar a identidade visual de um projeto por conta própria.

## 13. Dependências e acoplamento

O compartilhamento deverá preservar baixo acoplamento.

Regras:

- Um congresso não poderá importar arquivos internos de outro congresso.
- O site institucional não poderá depender da estrutura interna de um congresso.
- Recursos compartilhados não poderão depender de conteúdos exclusivos.
- Componentes compartilhados não poderão assumir configurações específicas de um projeto.
- Dependências deverão possuir responsabilidades claras.
- Não criar dependências circulares.
- Evitar abstrações que obriguem alterações simultâneas em vários projetos.

A dependência deverá ocorrer preferencialmente dos projetos para os recursos compartilhados, nunca entre projetos independentes.

## 14. Atualizações e impactos

Uma alteração em `shared/` poderá afetar vários projetos.

Por isso, toda alteração deverá considerar seus consumidores.

Antes de modificar um recurso compartilhado:

1. Identificar os projetos que o utilizam.
2. Avaliar o impacto funcional.
3. Avaliar o impacto visual.
4. Verificar compatibilidade.
5. Executar testes correspondentes.
6. Verificar possíveis regressões.
7. Registrar mudanças relevantes.

Alterações incompatíveis deverão ser comunicadas e tratadas de forma controlada.

Não modificar um recurso compartilhado sem avaliar os efeitos nos projetos dependentes.

As alterações em componentes compartilhados deverão respeitar `standards/testing.md` e `standards/frontend-standards.md`.

## 15. Testes dos recursos compartilhados

Os recursos compartilhados deverão possuir testes próprios quando tecnicamente apropriado.

Os testes deverão considerar:

- Comportamento funcional.
- Acessibilidade.
- Responsividade.
- Compatibilidade entre navegadores.
- Tratamento de erros.
- Configurações.
- Personalização visual.
- Regressões.

Além dos testes isolados, componentes compartilhados deverão ser validados nos projetos consumidores.

Um teste bem-sucedido no componente isolado não substitui a validação da experiência real em cada projeto afetado.

A aprovação de um componente compartilhado não significa aprovação automática de sua aplicação em todos os projetos.

Os testes deverão respeitar `standards/testing.md`, `standards/accessibility.md` e `standards/browser-compatibility.md`.

## 16. Publicação e dependências

Os recursos compartilhados deverão ser disponibilizados no resultado estático de cada projeto que os utilizar, durante o build ou a preparação da publicação definidos em `docs/architecture/static-architecture.md`.

A publicação de um projeto deverá incluir os recursos compartilhados necessários ao seu funcionamento.

Não criar dependência de carregamento em tempo de execução de arquivos de desenvolvimento que não estejam disponíveis no ambiente publicado.

Alterações compartilhadas deverão respeitar os procedimentos de publicação e aprovação definidos em `standards/deployment.md`.

## 17. Quando não compartilhar

Manter implementação local quando:

- O comportamento for específico.
- A direção de arte exigir estrutura própria.
- O compartilhamento introduzir complexidade desnecessária.
- O componente depender fortemente de conteúdo exclusivo.
- A manutenção centralizada reduzir a autonomia do projeto.
- A abstração tornar o código mais difícil de compreender.
- Não houver benefício real de reutilização.

Duplicar uma pequena quantidade de código poderá ser preferível a criar uma abstração excessivamente complexa.

## 18. Documentação dos recursos

Recursos compartilhados relevantes deverão possuir documentação suficiente para permitir manutenção e utilização segura.

Documentar:

- Nome.
- Responsabilidade.
- Localização.
- Projetos consumidores.
- Configurações disponíveis.
- Dependências.
- Comportamento esperado.
- Limitações.
- Procedimentos de teste.
- Impactos de atualização.

Não é necessário documentar individualmente funções triviais cujo funcionamento seja evidente pelo código.

## 19. Critérios de conformidade

Um recurso compartilhado estará em conformidade quando:

- Possuir responsabilidade definida.
- Possuir benefício real de reutilização.
- Não impor identidade visual.
- Não depender de conteúdo exclusivo.
- Possuir configuração explícita quando necessária.
- Evitar acoplamento entre projetos.
- Ser testável.
- Possuir documentação adequada.
- Ter seus consumidores identificados.
- Permitir atualização controlada.

## 20. Princípio fundamental

Os recursos compartilhados existem para facilitar a evolução técnica da plataforma Medassina.

Não existem para transformar os 16 projetos em uma única aplicação visual ou funcional.

O compartilhamento deverá preservar a independência, a identidade e a liberdade criativa de cada experiência digital.

A melhor arquitetura será aquela que elimina duplicações desnecessárias sem criar dependências desnecessárias.
