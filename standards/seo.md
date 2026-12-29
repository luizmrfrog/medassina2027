# SEO STANDARDS
## Padrões de SEO da Plataforma Digital Medassina

**Versão:** 1.4  
**Status:** Finalizado
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os padrões técnicos e operacionais de SEO para os 16 projetos da plataforma digital Medassina.

O objetivo é garantir que os sites sejam facilmente encontrados, rastreados, compreendidos e indexados pelos mecanismos de busca, especialmente pelo Google.

A estratégia deverá considerar dois níveis:

1. O site institucional da Medassina, responsável pela presença digital da empresa e pela apresentação de seu portfólio.
2. Os 15 sites de congressos, responsáveis por atrair públicos interessados em cada evento, suas atividades, inscrições e conteúdos científicos.

O SEO deverá ser planejado desde a estrutura inicial dos projetos, não apenas aplicado após a implementação.

## 2. Estratégia de SEO da plataforma

### 2.1. Site institucional

O projeto `site/medassina/` deverá posicionar a Medassina como empresa responsável pela organização e realização de congressos e experiências educacionais.

Sua estratégia de SEO deverá contemplar:

- Marca Medassina.
- Organização de congressos médicos.
- Educação médica.
- Eventos científicos.
- Formação e atualização profissional.
- Portfólio de congressos.
- Informações institucionais.
- Contatos e relacionamento.

O site deverá funcionar como portal central de descoberta dos 15 congressos.

Cada congresso deverá possuir uma página ou seção de apresentação no site institucional, com informações essenciais e link para sua experiência digital independente.

### 2.2. Sites dos congressos

Cada congresso deverá possuir estratégia própria de SEO.

O conteúdo deverá contemplar:

- Nome e identidade do congresso.
- Especialidade ou área médica relacionada.
- Público-alvo.
- Local de realização.
- Programação.
- Palestrantes.
- Minicursos.
- Submissão científica.
- Anais.
- Inscrições.
- Hospedagem.
- Informações para congressistas.

As palavras-chave deverão refletir a intenção de busca do público de cada evento.

Não utilizar uma estratégia genérica e idêntica para os 15 congressos.

### 2.3. Independência e complementaridade

O site institucional e os sites dos congressos deverão possuir identidades e conteúdos próprios.

Não duplicar integralmente textos institucionais ou páginas entre os projetos.

A relação entre eles deverá ocorrer por meio de links contextualizados e informações complementares.

O site institucional apresenta a Medassina e seu portfólio. Os sites dos congressos aprofundam as informações específicas de cada evento.

## 3. URLs e estrutura permanente

### 3.1. Regra fundamental

Cada congresso terá uma URL permanente, independente do ano ou da edição.

Não criar URLs diferentes para cada edição.

A forma canônica de todas as páginas dos congressos usa HTTPS e barra final.

Exemplos:

- `https://medassina.com.br/conem/`
- `https://medassina.com.br/cmed/`
- `https://medassina.com.br/cpmed/`
- `https://medassina.com.br/cgmed/`
- `https://medassina.com.br/camed/`
- `https://medassina.com.br/ctem/`

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

As URLs não deverão conter anos como 2026, 2027 ou 2028.

### 3.2. Atualização das edições

A página permanente de cada congresso deverá ser atualizada integralmente para representar a edição vigente.

A atualização deverá contemplar:

- Datas.
- Local.
- Programação.
- Palestrantes.
- Minicursos.
- Inscrições.
- Hospedagem.
- Submissão científica.
- Imagens.
- Metadados.
- Open Graph.
- Dados estruturados.

Não manter informações desatualizadas como se fossem válidas para a edição atual.

Não criar páginas históricas por edição como padrão.

Exceção dos Anais: cada congresso possui uma página permanente de Anais, por exemplo `https://medassina.com.br/conem/anais/`. Essa página destaca a edição vigente e preserva o arquivo histórico, com capa e download das publicações anteriores. Os congressistas precisam baixar documentos de edições anteriores. Essa preservação ocorre na página permanente de Anais e não transforma cada edição em uma nova página principal do congresso.

### 3.3. Landing page e página de Anais

Cada congresso é uma landing page. A URL canônica da experiência principal é a rota permanente do congresso, por exemplo `/conem/`.

Visão, Local, Minicursos, Científico, Hotel e Ingresso são seções da landing page. A navegação desses itens utiliza âncoras na própria landing, por exemplo `/conem/#local` e `/conem/#cientifico`. Área do Congressista não é seção nem página: permanece na navegação como botão do serviço externo de backend, sem URL própria.

Não criar páginas, pastas ou URLs separadas para essas seções.

A única página adicional de cada congresso é Anais, com URL permanente e barra final, por exemplo `/conem/anais/`.

Evitar:

- URLs com parâmetros desnecessários.
- Identificadores sem significado.
- Nomes excessivamente longos.
- Caracteres especiais.
- Duplicidade de caminhos para o mesmo conteúdo.
- Páginas próprias para seções da landing page.

Utilizar letras minúsculas e hífens como separadores.

### 3.4. Canonical

Cada página indexável deverá possuir uma URL canônica corretamente definida.

A canonical deverá apontar para a versão preferencial da própria página.

Não permitir que páginas de congressos diferentes apontem para uma única canonical.

A URL canônica das páginas dos congressos utiliza HTTPS e barra final.

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

Evitar duplicidade entre versões com e sem barra final, parâmetros ou variações de domínio.

## 4. Pesquisa e organização de palavras-chave

Cada projeto deverá possuir um planejamento de palavras-chave.

### 4.1. Intenção de busca

Identificar a intenção predominante de cada pesquisa:

- Informacional.
- Navegacional.
- Comercial.
- Transacional.

Exemplos:

| Intenção | Exemplo |
|---|---|
| Informacional | Como funciona a submissão de trabalhos científicos |
| Navegacional | CONEM Medassina |
| Comercial | Congresso médico em Recife |
| Transacional | Inscrição CONEM |

### 4.2. Palavras-chave principais

Cada página deverá possuir uma palavra-chave ou tema principal.

O tema deverá aparecer naturalmente em:

- Title.
- H1.
- Introdução.
- Conteúdo principal.
- Meta description, quando pertinente.
- URL, quando aplicável.
- Textos alternativos de imagens, quando descritivos.

Não forçar repetições artificiais.

### 4.3. Palavras-chave secundárias

Utilizar termos relacionados para ampliar a compreensão temática da página.

Considerar:

- Especialidade médica.
- Nome do evento.
- Cidade.
- Congresso científico.
- Educação médica.
- Programação.
- Palestrantes.
- Minicursos.
- Trabalhos científicos.
- Anais.
- Inscrição.

A escolha deverá respeitar a realidade de cada congresso.

Não inventar especialidades, temas ou características para atender a uma estratégia de SEO.

## 5. Titles e meta descriptions

### 5.1. Title

Toda página indexável deverá possuir um título próprio.

O title deverá:

- Identificar claramente o conteúdo.
- Priorizar o tema principal.
- Diferenciar a landing page e a página de Anais de um mesmo congresso.
- Evitar repetições desnecessárias.
- Ser compreensível nos resultados de busca.

Exemplo:

`CONEM | Congresso Nordestino de Estudantes de Medicina`

Para a página de Anais:

`Anais | CONEM – Medassina`

Os exemplos deverão ser adaptados ao nome oficial e ao posicionamento de cada projeto.

### 5.2. Meta description

Toda página indexável deverá possuir meta description própria.

A descrição deverá:

- Resumir o conteúdo.
- Comunicar seu valor.
- Utilizar termos relevantes naturalmente.
- Incentivar o clique.
- Evitar promessas não comprovadas.

Não utilizar uma única meta description em todas as páginas.

A meta description deverá refletir a edição vigente quando apresentar informações temporais.

## 6. Hierarquia de conteúdo

A estrutura de títulos deverá seguir uma hierarquia lógica.

### 6.1. H1

Cada página deverá possuir um H1 principal, identificando seu assunto.

Não utilizar H1 apenas para aumentar o tamanho de um texto.

### 6.2. H2 e H3

Utilizar H2 para as principais seções e H3 para subdivisões.

A hierarquia deverá refletir a organização real do conteúdo.

Não escolher níveis de título apenas por conveniência visual.

### 6.3. Conteúdo textual

O conteúdo deverá ser original, claro e relevante.

Evitar:

- Textos genéricos.
- Repetições artificiais de palavras-chave.
- Conteúdo criado apenas para mecanismos de busca.
- Páginas com pouco conteúdo útil.
- Textos duplicados entre congressos.
- Informações desatualizadas.

A linguagem deverá preservar a identidade e o posicionamento de cada congresso.

## 7. SEO de imagens

As imagens deverão ser preparadas para indexação e acessibilidade.

Regras:

- Utilizar nomes de arquivos descritivos.
- Preferir formatos otimizados.
- Definir dimensões adequadas.
- Utilizar textos alternativos pertinentes.
- Evitar nomes genéricos como `IMG_001.jpg`.
- Não inserir palavras-chave artificialmente no atributo alt.

O texto alternativo deverá descrever a imagem quando ela transmitir informação.

Imagens puramente decorativas deverão utilizar alt vazio.

Fotografias de palestrantes, locais e acontecimentos deverão representar registros reais.

Imagens geradas por IA não poderão ser apresentadas como registros reais de pessoas, palestrantes, locais ou acontecimentos.

## 8. Dados estruturados

Os projetos deverão utilizar Schema.org quando houver correspondência real entre o conteúdo e os tipos disponíveis.

Priorizar JSON-LD.

### 8.1. Site institucional

Avaliar a utilização de:

- Organization.
- WebSite.
- BreadcrumbList.

Os dados deverão representar corretamente a empresa e sua presença digital.

### 8.2. Congressos

Avaliar a utilização de:

- Event.
- Organization.
- WebSite.
- BreadcrumbList.
- Person, quando aplicável.
- Place, quando aplicável.

O tipo Event deverá ser utilizado somente quando a página representar efetivamente um evento.

Informações como nome, datas, local, organizador e situação do evento deverão estar corretas e atualizadas.

Não utilizar dados estruturados para informações que não estejam visíveis ou comprovadas no conteúdo da página.

Não inventar preços, datas, endereços, palestrantes ou disponibilidade.

### 8.3. Anais e publicações

As páginas de Anais deverão possuir estrutura semântica e metadados adequados ao conteúdo editorial.

Avaliar tipos de dados estruturados relacionados a publicações, documentos e coleções, conforme a natureza efetiva do material.

Não classificar automaticamente todos os arquivos como artigos científicos.

## 9. Open Graph e compartilhamento

Todas as páginas relevantes deverão possuir metadados para compartilhamento em redes sociais e aplicativos de mensagens.

Implementar:

- `og:title`
- `og:description`
- `og:image`
- `og:url`
- `og:type`
- `og:site_name`

Quando aplicável, incluir metadados do Twitter Cards.

Cada congresso deverá possuir imagem de compartilhamento própria.

As imagens deverão respeitar a identidade visual do projeto e apresentar boa leitura em formatos de compartilhamento.

As informações de Open Graph deverão ser atualizadas junto com a edição vigente.

## 10. Sitemap e robots.txt

### 10.1. Sitemap XML

A plataforma deverá possuir sitemap XML atualizado.

O sitemap deverá contemplar as páginas públicas e indexáveis de cada projeto. Nos congressos, isso inclui a landing page e a página de Anais. Não incluir URLs próprias para seções da landing page.

Regras:

- Incluir URLs canônicas.
- Excluir páginas não indexáveis.
- Excluir páginas inexistentes.
- Atualizar quando houver mudanças relevantes.
- Evitar URLs duplicadas.
- Informar a localização correta do sitemap.

Cada projeto terá seu próprio sitemap, por exemplo `https://medassina.com.br/conem/sitemap.xml`. O `robots.txt` da raiz lista os sitemaps dos projetos publicados.

### 10.2. Robots.txt

Deverá existir um único `robots.txt`, na raiz do domínio, mantido em `site/medassina/robots.txt`. Buscadores ignoram esse arquivo em subpastas, portanto os congressos não deverão possuir `robots.txt` próprio.

O sitemap de cada congresso será criado quando o desenvolvimento da página for autorizado e incluído no `robots.txt` da raiz quando o site for publicado.

O arquivo deverá permitir o rastreamento dos conteúdos públicos relevantes.

Não bloquear acidentalmente:

- CSS.
- JavaScript.
- Imagens.
- Recursos necessários à renderização.

Áreas restritas, páginas de confirmação e conteúdos que não devam aparecer nos resultados de busca deverão receber tratamento adequado.

Robots.txt não deverá ser utilizado como substituto de autenticação ou proteção de informações privadas.

### 10.3. Ambiente de desenvolvimento

Ambientes de desenvolvimento, homologação e testes não deverão ser indexados como se fossem versões oficiais.

A configuração de publicação deverá evitar que versões temporárias concorram com os domínios oficiais.

## 11. Links internos e navegação

A estrutura de links deverá facilitar a navegação de usuários e mecanismos de busca.

### 11.1. Site institucional

O site institucional deverá apresentar links claros para os 15 congressos.

### 11.2. Sites dos congressos

Os sites deverão possuir navegação interna coerente entre suas áreas.

Exemplos:

- Visão.
- Local.
- Minicursos.
- Científico.
- Anais.
- Área do Congressista, como botão do serviço externo, sem URL própria.
- Ingresso.

Os links deverão possuir textos descritivos.

Evitar excesso de links repetidos ou elementos sem destino funcional.

### 11.3. Links entre projetos

Os links entre Medassina e os congressos deverão ser contextuais.

Não criar redes artificiais de links apenas para manipular posicionamento.

## 12. SEO local

Quando o congresso possuir local físico confirmado, suas informações deverão ser apresentadas de maneira consistente.

Considerar:

- Nome do local.
- Endereço completo.
- Cidade.
- Estado.
- País.
- Informações de acesso.
- Mapa, quando aplicável.

As informações deverão ser atualizadas para a edição vigente.

Não utilizar endereços ou locais de edições anteriores como se fossem atuais.

Quando houver hospedagem parceira, apresentar as informações confirmadas.

Se os dados ainda estiverem pendentes, utilizar a indicação:

“Informações sobre hospedagem em breve”

Nunca inventar dados de hotéis, tarifas ou condições de reserva.

## 13. Landing page e Anais

### 13.1. Landing page

A landing page deverá apresentar o congresso, seu posicionamento, informações essenciais e chamadas para ação.

O conteúdo deverá ser suficientemente claro para que usuários e mecanismos de busca compreendam a finalidade do evento.

Visão, Local, Minicursos, Científico, Hotel e Ingresso permanecem seções dessa landing page. Área do Congressista permanece somente como botão de navegação para o backend externo.

### 13.2. Científico

A seção científica da landing page deverá apresentar informações sobre submissões, editais, templates, prazos e apresentações, conforme a edição vigente.

Informações temporais deverão ser revisadas a cada edição.

### 13.3. Anais

A página de Anais deverá possuir URL permanente e independente da seção Científico da landing page.

Exemplo:

`https://medassina.com.br/conem/anais/`

A página deverá apresentar:

- Edição atual em destaque.
- Capa da publicação.
- Dados bibliográficos disponíveis.
- Botão de download.
- Arquivo histórico de edições anteriores, com suas respectivas capas e downloads.

A edição vigente deverá receber destaque visual e informacional.

Os documentos históricos poderão ser preservados sem criar novas páginas principais por ano.

### 13.4. Minicursos

A seção de minicursos da landing page deverá apresentar informações específicas de cada atividade.

Quando houver informações disponíveis, incluir:

- Nome.
- Descrição.
- Instrutor.
- Carga horária.
- Data e horário.
- Local.
- Requisitos.
- Informações de inscrição.

Não publicar dados não confirmados.

### 13.5. Área do Congressista

A Área do Congressista não possui página pública no site do congresso. O acesso ocorre pelo serviço externo de backend, acionado pelo botão da navegação.

Não criar URL indexável, pasta ou página HTML para essa área. Enquanto o link oficial não for enviado, o botão permanece sem destino.

Conteúdo privado, restrito ou de acesso individual do serviço externo não deverá ser indexado pelo site estático.

## 14. Performance e SEO técnico

O SEO deverá estar integrado aos padrões definidos em `standards/performance.md`.

Priorizar:

- Carregamento rápido.
- HTML semântico.
- Renderização correta.
- Imagens otimizadas.
- Links funcionais.
- Mobile-first.
- Core Web Vitals.
- HTTPS.
- Ausência de erros técnicos.

Não utilizar recursos visuais ou scripts que impeçam a indexação do conteúdo essencial.

O conteúdo principal deverá estar disponível no HTML renderizado, evitando dependência desnecessária de execução complexa de JavaScript.

## 15. Indexação e ferramentas de acompanhamento

Utilizar ferramentas adequadas para acompanhar a presença orgânica dos projetos.

Ferramentas de referência:

- Google Search Console.
- Google Analytics, quando utilizado.
- PageSpeed Insights.
- Lighthouse.
- Rich Results Test.
- Schema Markup Validator.

Quando aplicável, cada projeto deverá possuir propriedade e acompanhamento próprios no Search Console.

A configuração deverá considerar os domínios e caminhos efetivamente publicados.

Monitorar:

- Páginas indexadas.
- Erros de rastreamento.
- Problemas de canonical.
- Consultas de pesquisa.
- Impressões.
- Cliques.
- CTR.
- Posição média.
- Core Web Vitals.
- Resultados enriquecidos.

A análise deverá considerar o desempenho individual dos projetos.

## 16. Atualização entre edições

A atualização de cada congresso deverá incluir uma revisão completa de SEO.

Checklist obrigatório:

- Title.
- Meta description.
- H1.
- Conteúdo principal.
- Datas.
- Local.
- Programação.
- Palestrantes.
- Minicursos.
- Inscrições.
- Hospedagem.
- Dados estruturados.
- Open Graph.
- Imagens.
- Canonical.
- Sitemap.
- Links internos.
- Informações científicas.
- Anais.

Não deixar informações da edição anterior em metadados, imagens de compartilhamento ou dados estruturados.

A URL permanente deverá continuar a mesma.

## 17. LGPD e privacidade

O SEO deverá respeitar as regras de privacidade e proteção de dados.

Não indexar informações pessoais ou conteúdos restritos.

Formulários e ferramentas de terceiros deverão respeitar as políticas de privacidade e consentimento aplicáveis.

Não expor dados de congressistas, inscritos, autores ou participantes em páginas públicas.

A política jurídica compartilhada deverá seguir as diretrizes estabelecidas no Design System.

## 18. Processo de validação

Cada projeto deverá passar por validação própria.

### Etapa 1 — Estrutura

Verificar URLs, hierarquia de páginas e navegação.

### Etapa 2 — Conteúdo

Verificar títulos, headings, textos e palavras-chave.

### Etapa 3 — Metadados

Verificar title, description, canonical e Open Graph.

### Etapa 4 — Imagens

Verificar formatos, dimensões, nomes e atributos alternativos.

### Etapa 5 — Dados estruturados

Validar Schema.org e JSON-LD.

### Etapa 6 — Indexação

Verificar sitemap, robots.txt e indexabilidade.

### Etapa 7 — Performance

Verificar integração com os padrões de desempenho.

### Etapa 8 — Revisão final

Identificar problemas, corrigir pendências e registrar a aprovação.

## 19. Critérios de aprovação

Um projeto deverá ser considerado aprovado em SEO quando:

- Possuir estrutura de URLs consistente.
- Utilizar URLs permanentes.
- Não possuir divisão desnecessária por ano ou edição.
- Possuir títulos e descrições próprios.
- Apresentar hierarquia semântica correta.
- Possuir conteúdo relevante e atualizado.
- Possuir canonical adequada.
- Possuir Open Graph configurado.
- Possuir sitemap válido.
- Estar listado no robots.txt da raiz, quando publicado.
- Possuir dados estruturados quando aplicáveis.
- Apresentar links internos funcionais.
- Não apresentar problemas graves de indexação.
- Não expor informações restritas.
- Não apresentar informações desatualizadas da edição anterior.

## 20. Validação independente dos 16 projetos

O site institucional e os 15 congressos deverão possuir validação individual de SEO.

A matriz de acompanhamento deverá registrar:

- Projeto.
- URL oficial.
- Data da avaliação.
- Estado de indexação.
- Title e description.
- Canonical.
- Sitemap.
- Robots.txt.
- Open Graph.
- Dados estruturados.
- Problemas encontrados.
- Correções realizadas.
- Pendências.
- Aprovação final.

A aprovação do CONEM não aprova automaticamente os demais congressos.

A aprovação de um componente compartilhado também não substitui a validação de sua aplicação em cada projeto.

Os projetos poderão ser publicados individualmente quando estiverem aprovados.

## 21. Princípio fundamental

O SEO da Medassina deverá ser construído a partir de conteúdo relevante, estrutura técnica consistente e experiência de qualidade.

O objetivo não é criar páginas para mecanismos de busca, mas tornar cada experiência digital facilmente encontrada por quem realmente procura seus conteúdos, eventos e atividades.

A plataforma deverá preservar a identidade e a autonomia dos 16 projetos, garantindo que cada um tenha uma presença orgânica própria, coerente e sustentável.
