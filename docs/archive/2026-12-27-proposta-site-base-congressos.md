# Proposta técnica — site-base dos congressos

> **Arquivada em 2026-12-28. Não usar como orientação.** O documento mistura situações já superadas. Consulte `docs/projetos.md`, `docs/architecture/` e `docs/decisions/`.

**Versão:** 1.5  
**Status:** Revisada após landing page única e Área do Congressista como botão  
**Data:** 2026-12-27  
**Referência:** `docs/references/site-base-original.html`  
**Escopo:** Arquitetura do site-base dos 15 congressos. Não autoriza publicação.

---

## 1. Resumo executivo

O HTML original é uma página única do CONEM 2026, com HTML, CSS compilado do Tailwind, estilos próprios e JavaScript no mesmo documento. A experiência é editorial, escura, tipográfica e de alto contraste visual. Essa qualidade deve orientar a estrutura e a força da experiência, sem ser copiada como template único dos 15 congressos.

A arquitetura definitiva deve separar apresentação, configuração, conteúdo e ativos. O CONEM será o piloto técnico. Sua identidade visual não será aplicada aos demais congressos. As paletas oficiais continuam em `standards/design-system.md`.

A referência é uma landing page única. A arquitetura aprovada agora confirma esse modelo: cada congresso permanece em um único `index.html`, com seções na mesma página. A única página HTML adicional é Anais. Permanecem outros conflitos da referência: ausência de Anais; contador dentro do Hero, depois da chamada, em vez de imediatamente abaixo da navegação; três modais jurídicos copiados no HTML, em vez do `LegalModal` alimentado por `shared/content/legal/politicas.md`; cores e fundo do arquivo diferentes da paleta oficial do CONEM; e dados comerciais de setembro de 2026 que não podem ser republicados como informação vigente.

As revisões de arquitetura, direção visual, SEO, acessibilidade e performance confirmam que o arquivo é referência histórica, não base publicável. Lighthouse, Core Web Vitals, teclado, leitor de tela e contraste renderizado não foram medidos.

Esta proposta não declara a estrutura implementada. A implementação no CONEM só começa após aprovação explícita.

## 2. Mapeamento das seções

A página tem um único `h1`. As seções seguintes usam `h2` ou, nos patrocinadores e nos modais, `h3`.

| Ordem | Região | Identificador | Título principal | Papel |
|---|---|---|---|---|
| 1 | Navegação fixa | `#navbar` | Logomarca | Menu desktop, menu mobile e ações |
| 2 | Hero | sem `id` | `A REVOLUÇÃO DA MEDICINA` | Abertura, data, chamada e contador |
| 3 | Apresentação | `#visao` | `NÃO É APENAS UM CONGRESSO` | Texto e quatro diferenciais |
| 4 | Local | `#local` | `SOFISTICAÇÃO NO CORAÇÃO DE RECIFE` | Local e data |
| 5 | Ingressos | `#oferta` | `OBRIGADO, RECIFE!` | Estado de esgotamento e benefícios do passe |
| 6 | Hotel | `#hotel` | `HOTEL PARCEIRO` | Foto, promocode e duas condições |
| 7 | Minicursos | `#minicursos` | `DOMINE A TÉCNICA` | Três cartões de documentos e formulário |
| 8 | Científico | `#cientifico` | `CIÊNCIA E RECONHECIMENTO` | Submissão, documentos e três passos |
| 9 | Depoimentos | sem `id` | `VIVÊNCIAS QUE TRANSFORMAM` | Três vídeos verticais |
| 10 | Patrocinadores | sem `id` | Realização, Master e Diamante | Logomarcas de parceiros |
| 11 | Rodapé | `footer` | Nome textual do congresso | Navegação, contato, Instagram e jurídico |
| 12 | Modais jurídicos | três `div` | Privacidade, dados e cancelamento | Texto jurídico embutido |
| 13 | WhatsApp flutuante | sem `id` | Sem texto visível | Atalho fixo |

Não há formulário nativo, seção de palestrantes, grade de programação renderizada, nem página ou seção de Anais.

## 3. Inventário de componentes

### Navegação

- Barra fixa que muda fundo e altura após 60 px de rolagem.
- Logomarca `logoconem.png`.
- Links de âncora: Visão, Local, Minicursos, Científico.
- Ação secundária: Área do Congressista, em link externo.
- Ação principal: texto `Esgotado`, apontando para `#oferta`.
- Menu mobile com botão, ícones de abrir e fechar, e fechamento ao escolher um link.

### Hero e contador

- Fundo fotográfico em escala de cinza, com degradê da cor de fundo.
- Selo de cidade e data.
- Título em escala muito grande, com trecho em degradê animado.
- Parágrafo de apoio.
- Chamada `INGRESSOS ESGOTADOS`.
- Contador com dias, horas, minutos e segundos.
- Dois borrões decorativos em movimento.

O contador usa `2026-09-18T00:00:00-03:00`. Depois do horário, permanece em `00` e não comunica início ou encerramento.

### Cartões e seções

- Quatro cartões de diferenciais: Visão Mercado, Autoridade, Conexões e Inovação.
- Local com dois marcos: Shopping RioMar Recife e a data.
- Cartão `CONEM FULL PASS`, com três benefícios, recado da organização e carimbo de esgotado.
- Barra animada de 100% vendido.
- Hotel: foto com fallback, promocode, tarifa fixa e desconto de 30%.
- Minicursos: três cartões-link.
- Científico: taxa, quatro documentos e três etapas.
- Depoimentos: três capas verticais que abrem YouTube no próprio card.
- Patrocinadores: três níveis, com cartões de logomarca.

### Rodapé e jurídico

O rodapé tem quatro colunas: identidade textual, navegação, contato e Instagram. A faixa inferior traz direitos e três botões: Política de Privacidade, Proteção de Dados e Cancelamento. Cada botão abre um painel próprio, sem `<dialog>`.

### Interações JavaScript

- Lucide para ícones.
- Menu mobile.
- `IntersectionObserver` para `.reveal`.
- Efeito de rolagem da barra.
- Contador.
- Reprodução inline de YouTube.
- Funções `playVideo` e `closeVideo` para um `#videoModal` que não existe no HTML.
- Abertura e fechamento dos três painéis jurídicos, inclusive com Escape.
- Animação da barra de ingressos vendidos.

## 4. Inventário de ativos

### Arquivos locais citados e ausentes neste repositório

A pasta original contém somente o HTML. Os caminhos abaixo não estão em `congressos/conem/`:

- `logoconem.png`
- `recife.webp`
- `transamerica-fit-recife.webp`
- `medassina.webp`
- `medgrupo-branco.webp`
- `dasaeducabranco.png`
- `smartb.webp`
- `c1b.webp`
- `edital.pdf`
- `EDITALPCONEM.pdf`
- `editalconem2026.pdf`
- `template_conem_power_point.pptx`

O CONEM já possui apenas `LOGO_CONEM.svg`, `LOGO_CONEM_BRANCA.svg` e `LOGO_CONEM_PRETA.svg`.

### Remotos

- Unsplash: fotografia de fundo do local, com `alt="RioMar"`.
- Capas do YouTube: `0AI6CkSJseU`, `vka3EP2vq64`, `BPNQfWm57XY`.
- Textura `transparenttextures.com/patterns/p6.png`.
- Ruído `grainy-gradients.vercel.app/noise.svg`.

### Ícones

Lucide, carregado de `unpkg.com/lucide@latest`, usado em menu, benefícios, local, hotel, documentos, depoimentos, contato e WhatsApp.

## 5. Dependências externas

| Recurso | Uso | Observação |
|---|---|---|
| Tailwind CSS 3.4.17 | CSS compilado e embutido | Não é dependência do monorepo |
| Google Fonts | Inter 300–800 e Montserrat 400–900 | Não são tipografia oficial documentada |
| Lucide `@latest` | Ícones | Versão não fixada |
| Google Tag Manager | `GTM-KCXGMZF2` | Rastreamento |
| Meta Pixel | `2140546260075228` | Rastreamento |
| Unsplash | Fundo do local | Imagem de terceiros |
| YouTube | Capas e iframes com autoplay | Depoimentos |
| WhatsApp | `wa.me/5562981901910` | Contato e suporte |
| Plataforma externa da edição de 2026 | Área do congressista e submissão | Integração externa |
| Jotform | Proposta de minicurso | Integração externa |
| Letsbook / Atlantica | Reserva do hotel | Link comercial |
| Google Docs | Escala de apresentações | Documento externo |
| transparenttextures e grainy-gradients | Texturas | Recursos decorativos remotos |

Não há React, Vue nem backend próprio. Também não há formulário interno.

## 6. Arquitetura de apresentação

A apresentação fica em HTML semântico, CSS do projeto e JavaScript modular. O Tailwind embutido não deve ser reproduzido. A linguagem visual — escala tipográfica, vidro, profundidade, revelação e hierarquia — será recriada com tokens do congresso.

Estrutura permanente, descoberta pelo Vite como entradas HTML:

```text
congressos/<slug>/
├── index.html
└── anais/index.html
```

A landing page preserva a sequência visual da referência: navegação, Hero com contador, apresentação, local, ingressos, hotel, minicursos, científico, depoimentos, patrocinadores e rodapé. Visão, Local, Minicursos, Científico, Hotel e Ingresso são seções dessa landing. Não criar páginas próprias para essas áreas.

A Área do Congressista entra na navegação oficial somente como botão. No original é um destino externo de backend. Não criar seção na landing, página HTML nem URL própria. Sem link oficial enviado, o botão permanece visível e sem destino. Não inventar URL.

O contador, quando implementado, fica no Hero imediatamente abaixo da navegação, conforme a arquitetura aprovada. No original ele aparece depois da chamada principal. A posição obrigatória prevalece; a força visual do bloco pode ser mantida.

## 7. Conteúdo e configuração

```text
congressos/<slug>/
├── config/
│   └── congress.js
├── content/
│   ├── home.mjs
│   ├── local.mjs
│   ├── minicursos.mjs
│   ├── cientifico.mjs
│   ├── anais.mjs
│   ├── ingressos.mjs
│   ├── hotel.mjs
│   ├── depoimentos.mjs
│   └── patrocinadores.mjs
├── assets/
│   ├── images/
│   ├── logos/
│   ├── fonts/
│   └── publications/
│       ├── covers/
│       └── files/
├── styles/
│   ├── theme.css
│   └── main.css
└── scripts/
    └── main.js
```

`config/congress.js` guarda identidade, navegação, fuso, estado de ingressos, links e contatos. `content/` guarda textos e listas. A página não deve precisar ser reescrita para trocar uma fotografia, um link ou um texto. O piloto atual do CONEM usa `config/congress.js`.

Exemplo de configuração, sem dados oficiais preenchidos:

```js
export const congress = {
  slug: 'conem',
  name: '',
  editionLabel: '',
  timezone: 'America/Recife',
  startsAt: '',
  endsAt: '',
  registration: {
    status: 'available',
    href: '',
  },
  navigation: [
    { id: 'visao', label: 'Visão', href: '/conem/#visao' },
    { id: 'local', label: 'Local', href: '/conem/#local' },
    { id: 'minicursos', label: 'Minicursos', href: '/conem/#minicursos' },
    { id: 'cientifico', label: 'Científico', href: '/conem/#cientifico' },
    { id: 'anais', label: 'Anais', href: '/conem/anais/' },
    { id: 'congressista', label: 'Área do Congressista', href: '' },
    { id: 'ingresso', label: 'Ingresso', href: '/conem/#ingresso' },
  ],
};
```

Campos vazios permanecem pendentes. O estado inicial da estrutura é `available`, mas nenhum texto comercial entra em publicação sem confirmação.

## 8. Componentes candidatos a `shared/`

Compartilhar comportamento, não a composição visual do CONEM.

| Candidato | Motivo | Limite |
|---|---|---|
| Cabeçalho e navegação | Estrutura, menu mobile, foco e ordem oficial | Aparência por tokens do projeto |
| Hero estrutural | Região, hierarquia e espaço do contador | Composição e arte locais |
| Contador | Data, fuso, quatro unidades e estados | Ainda não implementado |
| Estado de ingressos | Um estado controla todas as chamadas | Textos e links do congresso |
| Botão | Ação, foco e estados | Estilo local |
| Cartão estrutural | Título, texto, mídia e link | Não obrigar o mesmo raio ou grade |
| Rodapé | Estrutura obrigatória comum | Dados por configuração |
| `LegalModal` | Já existe e usa `politicas.md` | Não duplicar o texto |
| `PublicationCard` | Já existe para Anais | Sem dados bibliográficos inventados |
| Diálogo e skip link | Já existem | Reutilizar |

Hotel, depoimentos, patrocinadores e minicursos podem ter comportamento compartilhado depois, se a variação visual continuar possível. Nesta etapa, a composição desses blocos permanece do projeto.

Não compartilhar: paleta, tipografia, fotografias, textos, patrocinadores, depoimentos e links comerciais.

## 9. O que permanece exclusivo de cada congresso

- Paleta oficial do projeto.
- Logomarca e fotografias.
- Tipografia, quando oficialmente definida.
- Direção de arte e composição das seções.
- Textos, benefícios, local, programação e científico.
- Hotel, tarifas, cupom e link de reserva, somente quando confirmados.
- Patrocinadores e depoimentos.
- Estado e link de inscrição.
- Área do congressista, submissão e documentos.
- Anais: capas e arquivos em `assets/publications/`.

## 10. Controle de ingressos

Um único campo `registration.status` controla Hero, botões, seção de ingressos, avisos e chamadas.

| Estado | Comunicação | Link |
|---|---|---|
| `available` | Inscrições disponíveis | Link oficial daquele congresso |
| `sold-out` | Ingressos esgotados | Sem destino de compra |
| `closed` | Inscrições encerradas | Sem destino de compra |
| `coming-soon` | Inscrições em breve | Sem destino de compra |

O estado inicial da estrutura-base é `available`. Sem `href` confirmado, o botão não aponta para um link inventado nem para a plataforma da edição de 2026.

O original mistura `Esgotado` e `Inscrições encerradas` no mesmo fluxo. Na arquitetura, esses são estados distintos. O CONEM 2026 da referência não define automaticamente o estado do piloto.

`standards/content-management.md` também cita “último lote”. Esse estado não entra nesta proposta. Se for necessário depois, exige decisão explícita.

## 11. Navegação da landing page e Anais

Navegação do original:

1. Visão
2. Local
3. Minicursos
4. Científico
5. Área do Congressista, como botão externo
6. Esgotado, como botão para `#oferta`

Navegação obrigatória:

1. Visão
2. Local
3. Minicursos
4. Científico
5. Anais
6. Área do Congressista
7. Ingresso

Adaptações:

- Incluir Anais em URL permanente, por exemplo `https://medassina.com.br/conem/anais/`.
- Trocar o rótulo `Esgotado` por `Ingresso`. O estado de disponibilidade muda a mensagem, não o nome do item.
- Manter Área do Congressista na posição oficial, somente como botão. O destino externo só é usado quando o link oficial for enviado.
- Manter âncoras na landing page para Visão, Local, Minicursos, Científico e Ingresso.
- Hotel, depoimentos e patrocinadores continuam na experiência, sem virar itens obrigatórios do menu.
- O rodapé repete a navegação oficial, não a lista reduzida do original.

## 12. Rodapé compartilhado

Um componente em `shared/components/site-footer/` atende os 15 congressos. A organização visual segue o original: identidade, navegação, contato, redes e faixa jurídica.

Dados configuráveis:

- Nome do congresso.
- Logomarca, quando houver arquivo oficial.
- Texto institucional curto do evento.
- Links de navegação.
- Telefone, e-mail e redes, somente se confirmados.
- Acionamento do `LegalModal`.

O texto do acionamento aprovado é **Políticas, privacidade, proteção de dados e cancelamento**. Os três botões do original não devem duplicar o documento jurídico. O modal oficial já contém privacidade, proteção de dados e cancelamento.

O componente não inclui cores do CONEM. Cada projeto define aparência por tokens. A hierarquia das colunas permanece a mesma.

## 13. Adaptação ao Vite

- A landing page e a página de Anais são HTMLs de entrada. O Vite já descobre HTML do projeto. Não criar HTML adicional para as seções da landing.
- `base` do congresso continua `/<slug>/`.
- CSS e JS entram por `styles/main.css` e `scripts/main.js`, com módulos ES.
- Recursos de `@shared` são incorporados no build. O publicado não depende da pasta `shared/`.
- Imagens do congresso ficam em `congressos/<slug>/assets/` e são copiadas para `dist/<slug>/`.
- Fontes, se aprovadas, devem ser arquivos locais com `font-display` adequado. Google Fonts não entra como dependência automática.
- Tailwind não será adicionado nesta proposta. A aprovação de uma nova dependência é decisão separada.
- Ícones devem ter estratégia local ou SVG próprio. `lucide@latest` não deve ir para produção.
- GTM e Pixel só entram com decisão de privacidade e consentimento. Não fazem parte da estrutura visual.
- YouTube deve carregar sob demanda, sem autoplay antes da ação do usuário.
- O conteúdo do Hero permanece visível no HTML. A revelação por rolagem não pode começar em `opacity: 0` no título, no selo e na chamada principal.
- Imagens abaixo da dobra recebem `loading="lazy"`, `decoding="async"` e dimensões ou proporção reservada. A imagem de LCP, se existir, não usa lazy loading e pode receber `fetchpriority="high"`.
- Texturas de grão e areia, se aprovadas na direção de arte, ficam locais. Não dependem de `transparenttextures.com` nem de `grainy-gradients.vercel.app`.
- O ouvinte de rolagem da barra, se existir, deve ser passivo ou substituído por `IntersectionObserver`.

## 14. Referência e arquitetura aprovada

| Tema | Original | Arquitetura aprovada | Proposta |
|---|---|---|---|
| Documento | Um HTML | Landing page única + Anais | Landing page única, Anais separado, módulos organizados |
| Navegação | Quatro âncoras e dois botões | Sete itens, com Anais | Sete itens configuráveis |
| Contador | Depois da chamada, data fixa | Abaixo da navegação, estados oficiais | Procedimento já aprovado; componente ainda inexistente |
| Hotel | Dados completos do CONEM 2026 | Seção obrigatória, mesmo pendente | Estrutura sim; dados só se confirmados |
| Jurídico | Três painéis com texto copiado | `LegalModal` e `politicas.md` | Reutilizar o componente oficial |
| Anais | Ausente | Página permanente e `PublicationCard` | Incluir, sem inventar publicações |
| Cores do CONEM | `#002846`, `#E23100`, `#FF9311`, `#16607C` | `#0D324E`, `#D74019`, `#E99329`, `#27657E` | Em 2026-12-28 o usuário aprovou a identidade escura do protótipo para o site CONEM |
| Fundo do CONEM | Azul escuro | Fundo documentado `#F1F8FD` | Direção escura exige aprovação |
| Tipografia | Inter e Montserrat | Sem tipografia oficial única | Não promover essas fontes a oficiais |
| Ingressos | Textos de esgotado espalhados | Conteúdo confirmado | Estado central, inicial `available` |
| Rastreamento | GTM e Meta Pixel | Privacidade e consentimento | Fora da estrutura-base até decisão |
| SEO | Título `CONEM 2026 \| A Revolução da Medicina`; sem description, canonical, Open Graph ou JSON-LD | Metadados únicos por URL permanente | Não reutilizar o título de 2026; JSON-LD só com dados vigentes confirmados |
| Landmarks | Sem `header` nem `main` | HTML semântico | Incluir landmarks e skip link já existente em `shared/` |
| `h1` | Slogan `A REVOLUÇÃO DA MEDICINA` | `h1` identifica o assunto da página | O slogan pode permanecer como apoio; o `h1` nomeia o congresso e a página |

## 15. Pendências

Não confirmar como vigentes, porque pertencem à referência do CONEM 2026 ou não têm arquivo:

- Datas 18, 19 e 20 de setembro de 2026 e horários de hotel em agosto e setembro de 2026.
- Local Shopping RioMar Recife como dado republicável.
- Preços R$ 260, R$ 305, ISS de 5%, desconto de 30% e promocode `CONEM26`.
- Taxa de submissão R$ 55,00.
- Links da plataforma de 2026, Jotform, Letsbook, Google Docs e WhatsApp.
- Telefones divergentes: `(63) 99242-1841` no rodapé e `+55 (62) 98190-1910` nos links.
- E-mails de contato aparecem no arquivo; o uso público depende da fonte oficial já aprovada em `politicas.md`, sem reescrevê-la.
- Instagram sem URL.
- Nomes Kleyviany, Amanda e Lucas, instituições e vídeos.
- Patrocinadores MedGrupo, Dasa Educa, Smart e o arquivo `c1b.webp`.
- Todos os arquivos locais listados na seção 4.
- Estado real de inscrições do piloto.
- Tipografia do CONEM e dos demais congressos.
- Direção de arte institucional, que permanece em aberto e está fora desta análise.
- A composição escura do CONEM foi aprovada pelo usuário em 2026-12-28. Ver `docs/decisions/2026-12-28-conem-identidade-conteudo.md`.
- Superlativos da referência, como “maior encontro médico do Nordeste” e “maior evento médico do Nordeste”, sem evidência neste arquivo.
- Metadados de SEO: description, canonical, Open Graph e dados estruturados, todos ausentes no original.
- Link para o site institucional `https://medassina.com.br/`, ausente na referência.

Enquanto isso, hotel sem dados confirmados usa exatamente: `Informações sobre hospedagem em breve`.

## 16. Riscos e recomendações

1. Copiar o HTML único reproduziria Tailwind, conteúdo vencido e ausência de Anais. A implementação deve partir da arquitetura de landing page, usando o original como referência visual, e acrescentar a página permanente de Anais.
2. Tratar setembro de 2026 como futuro está incorreto nesta data. O contador da referência também não tem estado de evento iniciado.
3. Em 2026-12-28 o usuário aprovou a identidade escura do protótipo para o site CONEM. A paleta vigente está em `standards/design-system.md` §6.1.1.
4. O fundo escuro do CONEM está aprovado. Os outros congressos continuam com suas próprias paletas e fundos.
5. Inter e Montserrat estão aprovadas como tipografia do CONEM. Não se aplicam automaticamente aos outros projetos.
6. `lucide@latest`, GTM, Pixel, Unsplash e texturas remotas aumentam dependência, privacidade e risco de performance.
7. O contador, a rolagem contínua, os borrões e o autoplay de YouTube precisam respeitar `prefers-reduced-motion`.
8. Há textos de 8 px a 11 px, `focus:outline-none` no menu e painéis jurídicos sem `<dialog>`. A implementação precisa corrigir isso, sem perder a hierarquia visual.
9. O botão de WhatsApp não tem nome acessível. O Instagram não tem destino.
10. Três modais repetem e adaptam o jurídico, com menções ao CONEM 2026. A fonte oficial continua `shared/content/legal/politicas.md`.
11. Não reutilizar links, preços, hotel ou patrocinadores do CONEM nos outros congressos.
12. O piloto técnico do CONEM já existe em landing page única. A aprovação visual e a publicação continuam pendentes. Os outros 14 congressos esperam autorização específica.
13. Na paleta do HTML, `white/20` sobre `#002846` fica em cerca de 1,86:1, `#16607C` como texto sobre o fundo em cerca de 2,15:1, e branco sobre o verde do WhatsApp em cerca de 1,98:1. Esses pares não atingem WCAG AA. A identidade escura do CONEM está aprovada; o contraste ainda precisa ser corrigido na implementação.
14. Os cartões de Visão permanecem em duas colunas no mobile, e a faixa de patrocinadores Diamante usa cartões `w-96` sem quebra. Isso é risco de overflow em 320 px.
15. O hover da logomarca aplica `scale-110` e `rotate-2`. Logomarcas oficiais não devem ser distorcidas nem rotacionadas.
16. Conteúdo com `.reveal { opacity: 0 }` fica invisível até o JavaScript. A estrutura futura deve manter o conteúdo essencial legível sem depender dessa revelação.
17. O original não tem `header`, `main`, skip link, `aria-expanded` no menu, nem `prefers-reduced-motion`. A implementação deve corrigir isso e preservar a hierarquia visual.
18. Vidro, grão, borrões e ritmo editorial são linguagem de qualidade da referência. Não devem ser copiados como aparência obrigatória dos outros 14 congressos.
19. Não alterar `scripts/vite.shared.mjs` só para acomodar o HTML de 2026. A descoberta de entradas HTML e o `base: '/<slug>/'` já cobrem o MPA.
20. A logomarca institucional permanece em `shared/assets/logos/LOGO_MEDASSINA.webp`. O arquivo `medassina.webp` da referência não a substitui.
21. A revisão estática de acessibilidade não aprovou o HTML original como base acessível. Não houve percurso por teclado, leitor de tela, zoom, axe nem medição de contraste renderizado.
22. O menu mobile fecha visualmente com `max-h-0` e `pointer-events-none`, mas os links fechados permanecem na ordem de tabulação. Faltam `aria-expanded`, `aria-controls`, rótulo que mude ao abrir, Escape e gestão de foco.
23. Os três painéis jurídicos não movem o foco, não o prendem, não o devolvem ao gatilho e têm botão de fechar sem nome acessível. A implementação futura usa o `LegalModal` compartilhado, que já resolve esse contrato com `<dialog>`.
24. Os depoimentos são `div` com `onclick`. A reprodução precisa ser um botão real, e o iframe do YouTube precisa de `title`.
25. A logomarca no original não é link. Os contatos do rodapé parecem clicáveis e são `div`. O Instagram não tem destino.
26. Só `#hotel` tem `scroll-margin-top`. Os demais alvos de âncora podem ficar sob a barra fixa. Isso não foi medido no navegador.
27. O botão de ingressos da seção de oferta usa `cursor: not-allowed`, mas continua sendo um link ativo para o WhatsApp.
28. Contrastes calculados na paleta do HTML, ainda sem medição renderizada: `white/40` sobre `#002846` cerca de 3,56:1; `white/30` cerca de 2,59:1; branco sobre `#E23100` no CTA de 12 px cerca de 4,49:1. `#FF9311` sobre `#002846` cerca de 6,78:1.
29. Textos alternativos fracos: fundo do Hero com `alt="Recife"`; local com `alt="RioMar"` em foto de banco; depoimentos com `alt="Depoimento 1/2/3"`; `c1b.webp` com `alt="Patrocinador Diamante"`. O `onerror` do hotel mostra texto de desenvolvedor.
30. Animações contínuas de borrão, pulso, bounce e listras de esgotado não têm pausa. WCAG 2.2.2 foi identificado no código e não confirmado em página em execução.
31. O HTML original pesa 157.928 bytes, ou 29.957 bytes em gzip local. O CSS inline tem 40.488 bytes, dos quais 33.129 bytes são Tailwind 3.4.17 compilado. O JavaScript inline tem 9.755 bytes.
32. Lucide em `unpkg.com/lucide@latest` bloqueia o parser no `<head>`, sem `defer`. Em 27 de dezembro de 2026 resolveu para `lucide@1.96.0`, com 121.855 bytes gzip e 531.336 bytes decodificados, para 22 ícones distintos e 45 instâncias.
33. Google Fonts carrega Inter 300–800 e Montserrat 400–900. O CSS remoto tem 24.622 bytes decodificados. As faces latin de Inter e Montserrat somam cerca de 149 KB; com latin-ext, cerca de 231 KB. Essas famílias continuam sem aprovação como tipografia oficial.
34. Transferências medidas em 27 de dezembro de 2026: Unsplash `w=2000` 322.684 bytes; três capas `maxresdefault.jpg` do YouTube 257.946 bytes; `gtm.js` 118.208 bytes; `fbevents.js` 101.917 bytes. A textura de grão em `grainy-gradients.vercel.app` respondeu HTTP 402.
35. Nenhuma imagem de conteúdo tem `loading="lazy"`, `width`, `height`, `srcset` ou `fetchpriority`. O LCP provável é o `h1` ou a foto do Hero, ambos atrasados por fontes, Lucide e `.reveal { opacity: 0 }`.
36. Há cerca de 22 usos de `glass-premium`, 25 de `backdrop-blur`, cerca de 21 borrões decorativos e um ouvinte de `scroll` não passivo. Esses custos não foram medidos em dispositivo.
37. Lighthouse, LCP, INP, CLS e TBT não foram medidos. Nenhuma nota de performance é declarada.

## Revisões especializadas já incorporadas

As revisões de arquitetura, direção visual, SEO, acessibilidade e performance do arquivo de referência foram incorporadas nesta versão. Nenhuma delas autoriza implementação, alteração do CONEM ou publicação.

## Próximo passo

A estrutura de landing page única, com Anais como única página adicional, está alinhada à decisão explícita do usuário. A implementação visual e a correção das páginas já criadas no CONEM aguardam autorização específica.
