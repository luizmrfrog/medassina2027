# CONTENT MANAGEMENT STANDARDS
## Padrões de Gerenciamento de Conteúdo da Plataforma Medassina

**Versão:** 1.2  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os padrões de organização, produção, atualização, validação e publicação dos conteúdos dos 16 projetos da plataforma digital Medassina.

O objetivo é garantir:

- Consistência das informações.
- Organização editorial.
- Facilidade de atualização.
- Integridade dos dados.
- Preservação de informações históricas.
- Separação entre conteúdo e apresentação visual.
- Redução de erros durante a troca de edições.
- Autonomia editorial dos diferentes congressos.

O gerenciamento de conteúdo deverá ser planejado para permitir que cada congresso atualize suas informações sem comprometer os demais projetos.

## 2. Princípios fundamentais

### 2.1. Separação entre conteúdo e apresentação

O conteúdo deverá ser organizado de maneira independente da estrutura visual sempre que tecnicamente possível.

Alterar uma data, um palestrante, um preço ou uma informação de programação não deverá exigir alterações desnecessárias no layout.

Da mesma forma, mudanças na identidade visual não deverão comprometer o conteúdo cadastrado.

### 2.2. Fonte única da informação

Cada informação deverá possuir uma fonte oficial identificável.

Evitar cadastrar o mesmo dado em diferentes arquivos quando houver possibilidade de reutilização.

Quando uma informação precisar aparecer em diferentes áreas, deverá ser consumida de uma fonte centralizada.

Exemplo: a data oficial do congresso não deverá ser cadastrada independentemente no Hero, no contador, na seção de inscrição da landing page e nos metadados.

### 2.3. Integridade das informações

Nenhuma informação deverá ser inventada para preencher espaços ou completar uma página.

O agente de desenvolvimento deverá distinguir:

- Informação confirmada.
- Informação pendente.
- Informação não aplicável.
- Informação histórica.
- Informação desatualizada.

Quando um dado não estiver disponível, utilizar uma indicação apropriada, como:

"Informações em breve."

Não substituir informações ausentes por dados fictícios.

### 2.4. Independência dos projetos

O site institucional e os 15 congressos deverão possuir conteúdos próprios.

O compartilhamento de componentes técnicos não significa compartilhamento automático de informações editoriais.

Uma alteração no conteúdo de um congresso não deverá modificar os demais.

## 3. Organização dos conteúdos

### 3.1. Site institucional

Os conteúdos institucionais deverão permanecer em:

`site/medassina/`

Deverão contemplar:

- Apresentação da Medassina.
- História e posicionamento.
- Serviços e atuação.
- Portfólio de congressos.
- Informações institucionais.
- Contatos.
- Conteúdos institucionais.
- Políticas e informações legais aplicáveis.

Os textos institucionais deverão possuir aprovação própria e não deverão ser substituídos automaticamente por conteúdos dos congressos.

### 3.2. Congressos

Cada congresso deverá manter seus conteúdos dentro de seu respectivo diretório.

Exemplos:

- `congressos/conem/`
- `congressos/cmed/`
- `congressos/cpmed/`
- `congressos/cgmed/`

Os conteúdos deverão ser organizados de maneira que facilite a identificação de cada área.

Categorias principais:

- Informações gerais.
- Edição vigente.
- Local.
- Programação.
- Palestrantes.
- Minicursos.
- Científico.
- Anais.
- Hospedagem.
- Inscrições.
- Patrocinadores.
- Contato.

A organização poderá variar conforme as necessidades de cada congresso.

### 3.3. Conteúdos compartilhados

Conteúdos efetivamente comuns aos projetos poderão permanecer em `shared/`.

Exemplos:

- Políticas jurídicas compartilhadas.
- Textos institucionais reutilizáveis.
- Configurações gerais.
- Informações de contato comuns.
- Estruturas de conteúdo reutilizáveis.

Não utilizar `shared/` como depósito genérico de conteúdos específicos de congressos.

## 4. Estrutura de dados editoriais

Os conteúdos deverão ser organizados em formatos compatíveis com a arquitetura estática.

Priorizar estruturas simples, legíveis e fáceis de manter.

Poderão ser utilizados:

- JSON.
- JavaScript modules.
- Markdown.
- HTML.
- Outros formatos estáticos, quando tecnicamente justificados.

A escolha deverá considerar a natureza do conteúdo e sua forma de utilização.

### 4.1. Dados estruturados

Informações recorrentes deverão possuir estruturas organizadas.

Exemplos:

- Identificação do congresso.
- Edição vigente.
- Datas.
- Local.
- Endereço.
- Inscrições.
- Programação.
- Palestrantes.
- Minicursos.
- Hotel parceiro.
- Contatos.
- Links externos.

Evitar estruturas excessivamente complexas para informações simples.

### 4.2. Identificação de conteúdos

Quando aplicável, cada conteúdo deverá possuir identificador estável.

Isso será especialmente importante para:

- Palestrantes.
- Minicursos.
- Sessões científicas.
- Publicações.
- Patrocinadores.
- Itens de programação.

Identificadores não deverão depender de posições em listas ou de informações que podem mudar.

### 4.3. Campos obrigatórios e opcionais

Cada estrutura deverá distinguir campos obrigatórios de opcionais.

Campos essenciais não deverão ser preenchidos com valores fictícios apenas para satisfazer uma validação.

Quando uma informação for opcional, sua ausência deverá ser tratada corretamente pela interface.

Quando uma informação for obrigatória para determinada funcionalidade, a publicação deverá ser bloqueada até sua confirmação ou receber uma indicação de pendência, conforme a natureza do dado.

## 5. Conteúdo da edição vigente

Cada congresso deverá possuir uma referência central para sua edição vigente.

Essa referência deverá permitir identificar claramente:

- Nome oficial do congresso.
- Número ou identificação da edição, quando aplicável.
- Ano.
- Data de início.
- Data de encerramento.
- Cidade.
- Estado.
- País.
- Local.
- Situação das inscrições.
- Data de atualização.

Esses dados deverão alimentar as áreas correspondentes do site.

### 5.1. Datas e contador regressivo

As datas deverão possuir formato consistente e ser armazenadas de maneira que permita tratamento correto de fuso horário.

O contador regressivo obrigatório no Hero deverá consumir a data oficial da edição vigente.

Não cadastrar datas independentes no contador.

Quando a edição estiver encerrada, o contador deverá assumir um estado apropriado, sem continuar apresentando uma contagem negativa.

### 5.2. Situação das inscrições

A situação das inscrições deverá ser controlada por informação estruturada.

Os estados oficiais são cinco:

| Estado | Valor em `registration.status` | Permite compra |
|---|---|---|
| Em breve | `coming-soon` | Não |
| Abertas | `available` | Sim, com link oficial |
| Último lote | `last-batch` | Sim, com link oficial |
| Esgotadas | `sold-out` | Não |
| Encerradas | `closed` | Não |

A interface deverá apresentar o estado correspondente.

Não exibir inscrições abertas quando o período estiver encerrado.

Não inventar vagas, lotes, descontos ou prazos.

### 5.3. Atualização das informações

Toda alteração de edição deverá ser acompanhada de uma revisão das informações dependentes.

A atualização não poderá se limitar à troca do ano ou da data no Hero.

Deverão ser revisados os demais conteúdos, imagens, links, arquivos e metadados relacionados à edição.

## 6. Gerenciamento de palestrantes

Os palestrantes deverão possuir cadastro organizado e individual.

Quando aplicável, armazenar:

- Nome completo.
- Nome de apresentação.
- Cargo ou função.
- Instituição.
- Especialidade.
- Biografia.
- Fotografia oficial.
- Links profissionais.
- Participações na programação.

As informações deverão ser verificadas antes da publicação.

### 6.1. Fotografias

Utilizar fotografias oficiais fornecidas ou autorizadas.

Não alterar fotografias oficiais de pessoas sem autorização.

Não utilizar imagens geradas por IA como se fossem fotografias reais de palestrantes.

Quando uma fotografia estiver pendente, utilizar uma solução visual adequada sem inventar a aparência da pessoa.

### 6.2. Reutilização

Um palestrante poderá participar de diferentes atividades.

Quando possível, reutilizar seu cadastro em vez de duplicar informações.

Alterações em um cadastro deverão ser avaliadas quanto ao impacto nas demais apresentações.

## 7. Gerenciamento da programação

A programação deverá ser organizada por dia, horário, atividade e local, quando aplicável.

Cada atividade poderá conter:

- Título.
- Descrição.
- Data.
- Horário de início.
- Horário de encerramento.
- Palestrantes.
- Moderadores.
- Local.
- Categoria.
- Informações complementares.

A programação deverá ser validada quanto à consistência temporal.

Evitar:

- Horários invertidos.
- Atividades duplicadas.
- Datas incorretas.
- Palestrantes associados à atividade errada.
- Informações de edição anterior.
- Conflitos não documentados.

Alterações na programação deverão ser refletidas em todas as áreas que apresentem a mesma informação.

## 8. Minicursos

Cada minicurso deverá possuir conteúdo próprio.

Quando aplicável, armazenar:

- Nome.
- Descrição.
- Instrutor.
- Fotografia.
- Carga horária.
- Data.
- Horário.
- Local.
- Público-alvo.
- Pré-requisitos.
- Capacidade.
- Valor.
- Situação das inscrições.
- Link de inscrição.

Não apresentar informações pendentes como confirmadas.

A ausência de um dado deverá ser tratada de acordo com sua relevância para a inscrição e para a compreensão da atividade.

## 9. Conteúdo científico

A área científica deverá possuir gerenciamento independente das demais áreas do congresso.

Organizar informações como:

- Edital.
- Regulamento.
- Eixos temáticos.
- Modalidades de trabalho.
- Prazos.
- Taxas.
- Templates.
- Orientações.
- Resultados.
- Apresentações.
- Certificados, quando aplicável.

Os documentos deverão possuir identificação clara e corresponder à edição vigente.

### 9.1. Arquivos

Os arquivos deverão ser armazenados de maneira organizada.

Utilizar nomes descritivos e formatos adequados.

Exemplos:

- `edital-submissao.pdf`
- `template-resumo.docx`
- `orientacoes-apresentacao.pdf`

Não substituir documentos sem verificar se a versão publicada é a correta.

### 9.2. Prazos

Prazos científicos deverão possuir informações centralizadas sempre que forem exibidos em mais de uma área.

Quando um prazo for alterado, revisar:

- Seção científica da landing page.
- Edital.
- Chamadas.
- Comunicados.
- Banners.
- Metadados, quando aplicável.

Não manter datas antigas em peças ou arquivos apresentados como atuais.

## 10. Gerenciamento dos Anais

Os Anais deverão possuir uma organização editorial própria.

A página permanente de Anais deverá apresentar a edição atual em destaque e preservar o histórico das edições anteriores.

### 10.1. Edição atual

Armazenar, quando disponíveis:

- Título oficial.
- Edição.
- Ano.
- Capa.
- Dados bibliográficos.
- Identificadores de publicação, quando existentes.
- Arquivo para download.
- Informações complementares.

Não inventar ISBN, DOI, ISSN ou outros identificadores bibliográficos.

### 10.2. Histórico

As edições anteriores deverão ser preservadas com:

- Identificação da edição.
- Ano.
- Capa.
- Dados bibliográficos disponíveis.
- Arquivo correspondente.

Os arquivos históricos não deverão ser substituídos quando uma nova edição for publicada.

A URL da página principal de Anais permanecerá estável, na forma canônica com barra final, por exemplo `/conem/anais/`.

Os congressistas precisam baixar documentos de edições anteriores. O histórico permanece nessa página permanente e não cria URL por ano.

### 10.3. Integridade dos arquivos

Antes de publicar um arquivo:

- Verificar se corresponde à edição correta.
- Conferir se abre normalmente.
- Verificar seu conteúdo.
- Confirmar que o link funciona.
- Conferir o nome do arquivo.
- Garantir que não substituiu acidentalmente uma publicação histórica.

## 11. Hotel parceiro e hospedagem

Todos os sites de congressos deverão possuir a seção ou módulo de hotel parceiro, conforme estabelecido no Design System.

Quando as informações estiverem pendentes, apresentar:

"Informações sobre hospedagem em breve"

Quando confirmadas, poderão ser cadastrados:

- Nome do hotel.
- Endereço.
- Fotografias.
- Distância do local do congresso.
- Tarifas.
- Categorias de quartos.
- Condições.
- Código promocional.
- Período de validade.
- Link de reserva.
- Contato.

Tarifas, descontos e condições deverão ser conferidos antes da publicação.

Não reutilizar automaticamente informações de hospedagem de edições anteriores.

## 12. Patrocinadores e parceiros

Os patrocinadores deverão ser cadastrados com informações confirmadas.

Quando aplicável:

- Nome oficial.
- Logomarca.
- Categoria de patrocínio.
- Link.
- Descrição.
- Ordem de apresentação.

As logomarcas deverão ser preservadas integralmente.

Não modificar proporções, cores ou elementos das marcas sem autorização.

Não apresentar empresas como patrocinadoras ou parceiras sem confirmação.

## 13. Links e chamadas para ação

Todos os links deverão possuir finalidade e destino definidos.

Exemplos:

- Inscrição.
- Submissão científica.
- Download de edital.
- Download de template.
- Reserva de hotel.
- Contato.
- Área do congressista.
- WhatsApp.

Cada link deverá ser validado antes da publicação.

Não utilizar links fictícios, temporários ou não confirmados em páginas oficiais.

Quando um destino ainda não estiver disponível, utilizar uma indicação apropriada ou ocultar a ação até que esteja pronta.

Não apresentar botões que aparentem funcionar, mas não possuam destino funcional.

Exceção aprovada pelo usuário: o botão da Área do Congressista permanece visível mesmo sem link oficial. Nesse caso, deverá usar `aria-disabled="true"`, aparência de indisponível e nome acessível que informe a pendência, como "Área do Congressista. Link ainda não confirmado." Quando o link oficial for enviado, o controle passa a ser um link comum.

## 14. Conteúdos legais e institucionais

As políticas compartilhadas deverão seguir as definições do Design System.

O documento jurídico único deverá permanecer em:

`shared/content/legal/politicas.md`

O conteúdo deverá preservar integralmente o texto aprovado.

Não resumir, reescrever ou alterar documentos jurídicos sem autorização expressa.

O uso desse conteúdo nos congressos deverá respeitar a implementação do `LegalModal` compartilhado.

Conteúdos institucionais deverão possuir aprovação própria e não deverão ser alterados automaticamente por mudanças nos congressos.

## 15. Conteúdos temporários e pendências

Informações pendentes deverão possuir tratamento claro.

Exemplos:

- Programação em breve.
- Palestrantes em breve.
- Informações sobre hospedagem em breve
- Inscrições em breve.

A indicação de pendência deverá ser visualmente coerente com a identidade do projeto.

Não criar informações provisórias com aparência de confirmação oficial.

Quando um conteúdo deixar de ser válido, deverá ser atualizado, removido ou identificado como histórico, conforme sua finalidade.

## 16. Processo editorial de atualização

Cada alteração relevante deverá seguir um processo de atualização.

### Etapa 1 — Identificação

Identificar o projeto, a edição e a área que será atualizada.

### Etapa 2 — Fonte

Localizar a fonte oficial da informação.

### Etapa 3 — Conferência

Verificar se a informação está confirmada e atualizada.

### Etapa 4 — Preparação

O agente poderá organizar, cadastrar, estruturar, revisar tecnicamente e preparar o conteúdo para publicação.

Também poderá identificar inconsistências, erros, informações ausentes e possíveis conflitos com conteúdos já existentes.

### Etapa 5 — Aprovação humana

Informações oficiais deverão receber aprovação humana explícita antes da publicação.

Essa exigência se aplica especialmente a:

- Datas e horários.
- Local e endereço.
- Preços, lotes e condições comerciais.
- Quantidade de vagas.
- Palestrantes e suas informações profissionais.
- Programação.
- Minicursos.
- Editais e regulamentos.
- Prazos científicos.
- Taxas e condições de submissão.
- Informações de hospedagem.
- Patrocinadores e parceiros.
- Comunicados institucionais.
- Políticas e documentos jurídicos.

A aprovação deverá ocorrer sobre o conteúdo efetivamente preparado para publicação.

O agente não poderá interpretar silêncio, ausência de resposta ou aprovação de uma versão anterior como autorização para publicar uma nova alteração.

### Etapa 6 — Publicação

Somente após a aprovação humana, o conteúdo oficial poderá ser publicado.

### Etapa 7 — Validação final

Verificar o conteúdo no ambiente publicado, incluindo textos, datas, links, arquivos, imagens e apresentação visual.

### 16.1. Autonomia do agente

O agente possui autonomia para:

- Organizar arquivos e estruturas de conteúdo.
- Preparar novos cadastros.
- Revisar ortografia e formatação sem alterar o significado.
- Identificar inconsistências.
- Validar links e arquivos.
- Verificar campos obrigatórios.
- Preparar atualizações.
- Apontar informações pendentes.
- Realizar testes técnicos.
- Produzir relatórios de validação.

O agente não possui autonomia para:

- Inventar informações oficiais.
- Alterar preços ou condições comerciais por iniciativa própria.
- Modificar datas oficiais sem confirmação.
- Confirmar palestrantes ou patrocinadores.
- Alterar programação oficial sem aprovação.
- Modificar editais ou documentos jurídicos sem autorização.
- Publicar informações oficiais sem aprovação humana.

A aprovação humana é uma etapa obrigatória do processo editorial, não uma recomendação opcional.

## 17. Controle de versões e histórico

O GitHub será utilizado como mecanismo de versionamento dos conteúdos.

Alterações deverão ser rastreáveis.

Sempre que possível, os commits deverão identificar:

- Projeto.
- Área alterada.
- Natureza da mudança.

Exemplos:

- `content(conem): atualiza datas da edição vigente`
- `content(cmed): adiciona palestrantes`
- `content(medassina): revisa apresentação institucional`

O histórico de alterações deverá permitir identificar o que mudou e quando.

O versionamento do código não substitui a preservação dos documentos históricos dos Anais.

## 18. Revisão e controle de qualidade editorial

Antes da publicação, verificar:

- Ortografia.
- Gramática.
- Clareza.
- Consistência terminológica.
- Datas.
- Horários.
- Nomes próprios.
- Cargos.
- Instituições.
- Valores.
- Links.
- Arquivos.
- Fotografias.
- Informações científicas.
- Dados de hospedagem.
- Informações de inscrição.
- Correspondência com a edição vigente.

Conteúdos técnicos, científicos, financeiros e jurídicos deverão receber atenção especial.

Não corrigir ou reinterpretar informações oficiais sem validação quando a alteração puder modificar seu significado.

## 19. Atualização entre edições

A transição entre edições deverá possuir um processo próprio.

Não realizar uma simples substituição de datas.

Revisar integralmente:

- Identificação da edição.
- Datas.
- Local.
- Programação.
- Palestrantes.
- Minicursos.
- Científico.
- Anais.
- Hospedagem.
- Inscrições.
- Patrocinadores.
- Imagens.
- Textos.
- Links.
- SEO.
- Dados estruturados.
- Open Graph.
- Contador regressivo.

Os materiais históricos deverão ser preservados quando tiverem valor documental.

Informações que não forem mais válidas não deverão continuar aparecendo como atuais.

Todas as novas informações oficiais deverão passar pelo processo de aprovação humana antes da publicação.

## 20. Validação independente dos 16 projetos

Cada projeto deverá possuir processo editorial próprio.

A matriz de acompanhamento deverá registrar:

- Projeto.
- Edição vigente.
- Data da última atualização.
- Áreas atualizadas.
- Informações pendentes.
- Arquivos revisados.
- Links validados.
- Responsável pela aprovação.
- Status da aprovação humana.
- Aprovação técnica.
- Pendências.
- Status de publicação.

A atualização de um congresso não deverá ser considerada concluída apenas porque os arquivos foram alterados.

A aprovação deverá considerar o conteúdo publicado e sua apresentação final.

Os projetos poderão ser atualizados e publicados individualmente.

## 21. Princípio fundamental

O conteúdo é uma parte central da experiência digital da Medassina.

A plataforma deverá permitir que cada congresso mantenha sua identidade, suas informações e sua autonomia editorial, preservando consistência técnica e confiabilidade.

Nenhuma melhoria visual ou técnica deverá comprometer a integridade das informações.

O agente poderá preparar e validar o trabalho, mas a responsabilidade pela aprovação de informações oficiais permanecerá humana.

A prioridade será sempre publicar conteúdo correto, atualizado, organizado e devidamente aprovado.
