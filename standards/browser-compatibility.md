# BROWSER COMPATIBILITY STANDARDS
## Padrões de Compatibilidade entre Navegadores da Plataforma Medassina

**Versão:** 1.1  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Estabelecer requisitos de compatibilidade entre navegadores, sistemas operacionais e dispositivos para os 16 projetos da plataforma digital Medassina.

Garantir uma experiência consistente, funcional e visualmente adequada, independentemente do navegador ou dispositivo utilizado.

A página de Anais, acessível pela navegação ANAIS, deverá permitir a leitura e o download da edição vigente e das edições anteriores nos navegadores suportados.

## 2. Princípios fundamentais

### 2.1. Navegadores modernos

Priorizar navegadores modernos, atualizados e com suporte ativo.

Não será necessário oferecer suporte a navegadores obsoletos ou versões que não recebem mais atualizações de segurança.

### 2.2. Experiência consistente

A experiência deverá preservar funcionalidade, legibilidade, navegação, identidade visual, hierarquia de conteúdo, responsividade e acessibilidade.

Pequenas diferenças de renderização são aceitáveis quando não comprometem a experiência.

### 2.3. Progressive enhancement

Implementações deverão priorizar uma experiência funcional básica e aprimorá-la quando os recursos do navegador permitirem.

O conteúdo essencial não poderá depender exclusivamente de efeitos visuais ou APIs avançadas.

### 2.4. Graceful degradation

Quando um recurso não for suportado, deverá existir uma alternativa adequada sempre que possível.

Exemplos:
- Vídeo com poster estático.
- Animação com apresentação sem movimento.
- Fonte personalizada com fallback.
- Efeitos visuais com alternativa simplificada.

## 3. Navegadores suportados

### 3.1. Desktop

| Navegador | Plataforma |
|---|---|
| Google Chrome | Windows e macOS |
| Microsoft Edge | Windows e macOS |
| Mozilla Firefox | Windows e macOS |
| Safari | macOS |

### 3.2. Mobile

| Navegador | Plataforma |
|---|---|
| Safari | iPhone e iPad |
| Google Chrome | Android |
| Google Chrome | iOS |
| Samsung Internet | Android |

### 3.3. Política de versões

A plataforma deverá suportar:

- A versão estável atual do navegador.
- As duas versões principais imediatamente anteriores.

Essa política será aplicada aos navegadores prioritários definidos neste documento, desde que as versões consideradas ainda recebam atualizações de segurança.

Versões sem suporte de segurança serão excluídas da matriz obrigatória.

A matriz deverá ser revisada periodicamente para acompanhar atualizações dos navegadores e mudanças no suporte dos fabricantes.

## 4. Sistemas operacionais

Priorizar compatibilidade com:

- Windows 10 e versões posteriores ainda suportadas.
- macOS em versões ainda suportadas.
- iOS em versões ainda suportadas.
- iPadOS em versões ainda suportadas.
- Android em versões ainda suportadas.

Evitar dependência de recursos exclusivos de um único sistema operacional.

## 5. Recursos HTML5

Utilizar HTML5 semântico e compatível com navegadores modernos.

Priorizar elementos nativos como `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `button`, `form`, `dialog`, `picture` e `video`.

Verificar o comportamento dos elementos utilizados em diferentes navegadores.

Não depender de comportamentos específicos de um navegador quando houver alternativa interoperável.

## 6. Compatibilidade CSS

O CSS deverá utilizar recursos modernos considerando suporte dos navegadores-alvo.

Recursos permitidos após avaliação de compatibilidade:

- Flexbox.
- CSS Grid.
- Custom Properties.
- Media Queries.
- Container Queries.
- Aspect Ratio.
- Transitions.
- Transforms.
- Animations.
- Gradients.
- Backdrop Filter.

### 6.1. Fallbacks

Quando um recurso visual não for suportado, deverá existir alternativa adequada.

Exemplos:
- Gradiente complexo com cor de fundo alternativa.
- Efeito de blur com fundo sólido ou semitransparente.
- Container Queries com alternativa baseada em Media Queries.
- Filtros com composição visual equivalente.

Não utilizar fallbacks que descaracterizem a identidade visual.

### 6.2. Prefixos

Utilizar prefixos específicos apenas quando necessários para compatibilidade real.

Preferir ferramentas de build que gerenciem prefixos automaticamente quando fizer sentido.

## 7. Compatibilidade JavaScript

Utilizar JavaScript moderno, mantendo compatibilidade com os navegadores definidos.

Recursos como ES Modules, Async/Await, Fetch, Intersection Observer, Resize Observer, Mutation Observer, Local Storage, Session Storage e Web APIs modernas deverão ser utilizados considerando sua disponibilidade.

### 7.1. APIs

Antes de utilizar uma API que possa não estar disponível em todos os navegadores-alvo, verificar seu suporte.

Quando necessário, utilizar:
- Feature detection.
- Polyfills justificados.
- Alternativas nativas.
- Degradação controlada.

Não utilizar User-Agent sniffing como estratégia principal para detectar funcionalidades.

### 7.2. Falhas

A ausência de uma API não poderá provocar a quebra de toda a página.

Recursos não essenciais deverão possuir comportamento alternativo.

## 8. Tipografia

Verificar:
- Carregamento de fontes.
- Pesos.
- Espaçamentos.
- Altura de linha.
- Quebras.
- Caracteres especiais.
- Fontes alternativas.
- Renderização em telas de alta densidade.

A tipografia deverá preservar a identidade visual de cada projeto sem comprometer a legibilidade.

## 9. Imagens e mídia

### 9.1. Imagens

Priorizar AVIF e WebP, mantendo alternativas adequadas quando necessário.

Utilizar elementos e atributos apropriados para imagens responsivas.

### 9.2. Vídeos

Verificar formatos, autoplay, reprodução mobile, controles, poster, áudio e carregamento.

Não depender de autoplay com áudio para apresentar conteúdo essencial.

### 9.3. Áudio

Quando houver conteúdo em áudio, verificar controles, acessibilidade e comportamento entre navegadores.

## 10. Navegação e interações

Todos os elementos interativos deverão funcionar nos navegadores suportados.

Verificar:
- Menus.
- Dropdowns.
- Modais.
- Botões.
- Links.
- Formulários.
- Abas.
- Carrosséis.
- Contadores.
- Elementos expansíveis.
- Navegação por teclado.

Não depender exclusivamente de eventos de mouse. Considerar eventos de toque e teclado.

## 11. Compatibilidade mobile

A experiência mobile deverá receber prioridade.

Testar especialmente Safari no iPhone, Chrome no Android, Samsung Internet e Chrome no iOS.

Verificar:
- Viewport.
- Rolagem.
- Menus.
- Campos de formulário.
- Teclado virtual.
- Áreas seguras.
- Elementos fixos.
- Animações.
- Vídeos.
- Orientação da tela.
- Zoom.
- Navegação por toque.

Não utilizar comportamentos que impeçam o usuário de ampliar o conteúdo quando necessário.

### 11.1. Safari iOS

Atenção especial a unidades de viewport, rolagem, elementos `position: fixed`, formulários, autoplay, Backdrop Filter, fontes, áreas seguras e comportamento de menus.

### 11.2. Android

Verificar diferentes proporções de tela, densidade de pixels, desempenho em aparelhos intermediários, teclado virtual, rolagem, reprodução de mídia, fontes e menus.

## 12. Animações e efeitos

Os efeitos visuais deverão funcionar adequadamente nos navegadores-alvo.

Verificar:
- Transições.
- Scroll animations.
- Parallax.
- Transformações.
- Efeitos 3D.
- Canvas.
- WebGL.
- Vídeos de fundo.

Quando um recurso não estiver disponível ou apresentar desempenho inadequado, utilizar alternativa visual apropriada.

Respeitar `prefers-reduced-motion`.

Nenhum efeito poderá impedir navegação ou leitura em determinados navegadores.

## 13. Acessibilidade e compatibilidade

A compatibilidade deverá considerar também tecnologias assistivas.

Verificar:
- Navegação por teclado.
- Leitores de tela.
- Ordem de foco.
- Estados acessíveis.
- Rótulos.
- Contraste.
- Zoom.
- Movimento reduzido.

A compatibilidade visual não é suficiente para aprovação.

A validação deverá respeitar `standards/accessibility.md`.

## 14. Testes de compatibilidade

Os projetos deverão possuir uma matriz de testes.

### 14.1. Testes prioritários

A matriz deverá incluir:
- Chrome desktop.
- Edge desktop.
- Firefox desktop.
- Safari desktop.
- Safari iOS.
- Chrome iOS.
- Chrome Android.
- Samsung Internet Android.

Cada registro deverá informar navegador, versão, sistema operacional e dispositivo.

### 14.2. Testes funcionais

Executar testes das principais jornadas em navegadores diferentes.

### 14.3. Testes visuais

Comparar a apresentação de páginas importantes.

Diferenças de renderização deverão ser avaliadas quanto ao impacto real.

### 14.4. Testes responsivos

Verificar os principais breakpoints e dimensões definidos em `.cursor/rules/responsive-design.mdc` e `standards/testing.md`.

### 14.5. Automação

Utilizar ferramentas como Playwright para automatizar testes nos navegadores suportados.

Quando possível, executar testes em motores diferentes:
- Chromium.
- WebKit.
- Firefox.

A automação deverá ser complementada por testes em dispositivos reais.

## 15. Tratamento de incompatibilidades

Quando um problema for identificado:

1. Identificar navegador e versão.
2. Reproduzir o problema.
3. Identificar sua causa.
4. Avaliar o impacto.
5. Implementar correção ou alternativa.
6. Testar nos demais navegadores.
7. Registrar o resultado.

Não criar soluções específicas para um navegador sem verificar possíveis efeitos nos outros.

## 16. Dependências e bibliotecas

Bibliotecas utilizadas deverão possuir compatibilidade adequada com os navegadores-alvo.

Antes de adicionar uma dependência, verificar suporte, manutenção, compatibilidade mobile, peso, segurança e alternativas nativas.

Não incluir bibliotecas que exijam navegadores mais modernos do que aqueles definidos sem justificativa técnica e aprovação.

## 17. Critérios de aprovação

Um projeto será considerado aprovado em compatibilidade quando:

- Funcionar nos navegadores prioritários e nas versões abrangidas pela política.
- Apresentar navegação funcional.
- Manter legibilidade.
- Preservar a identidade visual.
- Possuir comportamento responsivo.
- Não apresentar falhas críticas.
- Tratar recursos incompatíveis adequadamente.
- Permitir navegação por teclado.
- Funcionar em dispositivos móveis.
- Apresentar mídia de forma adequada.
- Não depender de recursos exclusivos sem alternativa.
- Possuir resultados de testes registrados.

## 18. Validação independente dos 16 projetos

O site institucional e os 15 congressos deverão possuir validação individual de compatibilidade.

A matriz deverá registrar:
- Projeto.
- Navegador.
- Sistema operacional.
- Versão testada.
- Dispositivo.
- Funcionalidades verificadas.
- Problemas identificados.
- Correções realizadas.
- Pendências.
- Aprovação final.

A aprovação de um projeto não aprova automaticamente os demais.

Alterações em componentes compartilhados deverão ser avaliadas nos projetos afetados.

## 19. Revisão da matriz de compatibilidade

A matriz deverá ser revisada periodicamente.

Considerar:
- Atualizações dos navegadores.
- Mudanças de suporte.
- Evolução dos sistemas operacionais.
- Novas APIs.
- Alterações nas bibliotecas.
- Participação dos usuários por navegador.
- Problemas identificados em produção.

A política das duas versões principais anteriores deverá ser mantida enquanto for tecnicamente viável e segura.

## 20. Princípio fundamental

A plataforma Medassina deverá oferecer experiências digitais consistentes em navegadores modernos e dispositivos diversos.

A liberdade visual e tecnológica deverá coexistir com compatibilidade, acessibilidade, desempenho e estabilidade.

Nenhum recurso essencial poderá depender exclusivamente de uma implementação específica de navegador sem alternativa adequada.

Os 16 projetos deverão compartilhar a mesma política de compatibilidade, preservando suas identidades e características individuais.
