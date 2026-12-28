# INTEGRATION STANDARDS
## Padrões de Integração da Plataforma Digital Medassina

**Versão:** 1.0  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os padrões para integração dos 16 projetos da plataforma Medassina com serviços, ferramentas e plataformas externas.

O objetivo é permitir que os sites ofereçam funcionalidades completas sem comprometer a arquitetura estática, a segurança, o desempenho ou a autonomia dos congressos.

As integrações deverão ser:

- Seguras.
- Documentadas.
- Justificadas.
- Independentes quando necessário.
- Fáceis de substituir.
- Compatíveis com dispositivos móveis.
- Coerentes com a identidade de cada projeto.
- Compatíveis com os padrões de privacidade.

## 2. Princípios fundamentais

### 2.1. Arquitetura estática preservada

As integrações não poderão transformar os sites em aplicações dependentes de backend próprio.

O resultado final continuará sendo composto por HTML, CSS e JavaScript estáticos.

Quando uma funcionalidade exigir processamento, autenticação, armazenamento ou transações, deverá utilizar um serviço externo especializado.

### 2.2. Independência dos fornecedores

Nenhum fornecedor externo deverá ser considerado parte permanente e obrigatória da arquitetura.

As integrações deverão permitir substituição quando houver necessidade comercial, técnica ou operacional.

### 2.3. Integração mínima

Não adicionar ferramentas externas sem necessidade comprovada.

Cada integração deverá possuir finalidade clara e benefício identificável.

### 2.4. Isolamento entre projetos

Uma integração específica de um congresso não deverá afetar automaticamente os outros projetos.

Os 15 congressos poderão utilizar fornecedores diferentes, conforme suas necessidades.

### 2.5. Experiência consistente

Embora os fornecedores possam variar, a experiência de navegação deverá permanecer coerente com a identidade visual e os padrões de usabilidade de cada projeto.

## 3. Categorias de integração

A plataforma poderá utilizar integrações nas seguintes categorias:

| Categoria | Finalidade |
|---|---|
| Inscrições | Cadastro de participantes |
| Pagamentos | Processamento financeiro |
| Científico | Submissão e avaliação de trabalhos |
| Autenticação | Acesso à área do congressista |
| Comunicação | WhatsApp e e-mail |
| Analytics | Métricas e comportamento |
| Marketing | Pixels e campanhas |
| Vídeos | Reprodução de conteúdo |
| Mapas | Localização e acesso |
| Formulários | Coleta de informações |
| Hospedagem | Reservas de hotéis |
| Documentos | Distribuição de arquivos |

A utilização de cada categoria dependerá da necessidade real do projeto.

## 4. Inscrições e pagamentos

Inscrições e pagamentos deverão ser realizados em plataformas externas especializadas.

Os sites da Medassina serão responsáveis pela apresentação dos eventos, lotes, valores, condições e chamadas para ação.

### 4.1. Responsabilidade externa

A plataforma externa será responsável pelo processamento da inscrição e do pagamento, incluindo as operações necessárias à transação.

Não desenvolver:

- Checkout próprio.
- Processamento próprio de cartões.
- Armazenamento de cartões.
- Banco de dados próprio de inscritos.
- Sistema próprio de confirmação financeira.

### 4.2. Links de inscrição

Cada congresso deverá possuir seus links oficiais de inscrição.

Os links deverão ser organizados em configuração centralizada dentro do projeto correspondente.

Exemplos de destinos:

- Inscrição individual.
- Inscrição em grupo.
- Compra de minicursos.
- Compra de lotes especiais.
- Pagamento de atividades adicionais.

Não cadastrar o mesmo link em diversos componentes independentes quando houver possibilidade de reutilização.

### 4.3. Informações comerciais

Valores, lotes, descontos, prazos e condições deverão ser confirmados antes da publicação.

O conteúdo exibido no site deverá corresponder às condições praticadas na plataforma de inscrição.

Se houver divergência, a publicação deverá ser corrigida antes de continuar promovendo a oferta.

### 4.4. Abertura de links

A navegação deverá indicar claramente quando o usuário será direcionado a um domínio externo.

Quando necessário, utilizar abertura em nova aba com os atributos de segurança adequados.

Não simular um checkout interno quando o processamento ocorrer em outro serviço.

## 5. Submissão científica

A submissão e avaliação de trabalhos científicos deverão ocorrer em plataformas externas especializadas.

Os sites deverão apresentar:

- Regulamento.
- Edital.
- Modalidades.
- Eixos temáticos.
- Prazos.
- Taxas.
- Templates.
- Orientações.
- Link oficial de submissão.

A plataforma externa será responsável pelo recebimento, armazenamento, gestão e processamento dos trabalhos.

Não criar formulários próprios que recebam e armazenem arquivos científicos como substitutos do sistema oficial.

### 5.1. Links científicos

Os links de submissão deverão possuir configuração centralizada.

Quando houver alteração de prazo ou plataforma, revisar todos os pontos de acesso.

### 5.2. Informações oficiais

Editais, prazos, modalidades e taxas deverão passar por aprovação humana antes da publicação.

## 6. Área do Congressista e autenticação

A área do congressista poderá utilizar uma plataforma externa de acesso.

O site deverá funcionar como ponto de entrada e orientação.

Não implementar autenticação própria baseada apenas em JavaScript, cookies ou armazenamento local.

Não armazenar senhas ou credenciais de participantes.

### 6.1. Links de acesso

O destino da área do congressista deverá ser configurável individualmente por projeto.

A Área do Congressista aparece no site somente como botão. O botão deverá direcionar para o serviço correto quando o link oficial for enviado. Sem link, o botão permanece sem destino. Não inventar URL. Não criar página HTML própria.

### 6.2. Conteúdo restrito

Conteúdo privado deverá permanecer protegido pela plataforma responsável pela autenticação.

Não considerar uma página oculta, um botão escondido ou uma verificação em JavaScript como mecanismo de segurança.

## 7. WhatsApp e comunicação

Os sites poderão utilizar o WhatsApp como canal de comunicação.

Aplicações possíveis:

- Atendimento.
- Dúvidas sobre inscrições.
- Informações gerais.
- Suporte aos congressistas.
- Comunicação com a organização.

### 7.1. Links

Utilizar links oficiais do WhatsApp, com números e destinos confirmados.

Mensagens pré-preenchidas poderão ser utilizadas quando fizerem sentido.

Não expor números pessoais sem autorização.

### 7.2. Separação por projeto

Cada congresso poderá possuir seu próprio canal de atendimento.

O site institucional poderá possuir um canal geral da Medassina.

Não reutilizar automaticamente números ou links entre os projetos.

## 8. E-mail e comunicação institucional

Os sites poderão utilizar serviços externos para direcionar contatos por e-mail.

Exemplos:

- Contato institucional.
- Suporte ao congressista.
- Informações científicas.
- Patrocínio.
- Atendimento comercial.

Os endereços deverão ser confirmados.

Não inventar endereços ou apresentar caixas de e-mail inexistentes.

Quando forem utilizados formulários externos de contato, deverão ser avaliados os requisitos de privacidade e segurança.

## 9. Analytics e monitoramento

Os projetos poderão utilizar ferramentas externas de análise de tráfego e desempenho.

A implementação deverá considerar:

- Google Analytics.
- Google Search Console.
- Ferramentas de análise de comportamento.
- Ferramentas de monitoramento de erros.
- Ferramentas de desempenho.

A escolha dependerá da necessidade de cada projeto.

### 9.1. Separação dos dados

Sempre que possível, os dados deverão permitir identificar o desempenho individual dos 16 projetos.

Evitar misturar métricas institucionais e métricas dos congressos sem uma estrutura clara.

### 9.2. Eventos de conversão

Poderão ser monitoradas ações como:

- Clique em inscrição.
- Clique em submissão científica.
- Clique em minicurso.
- Clique em WhatsApp.
- Download de edital.
- Download de Anais.
- Clique em reserva de hotel.

Não enviar dados pessoais identificáveis desnecessários para ferramentas de analytics.

### 9.3. Privacidade

Ferramentas de monitoramento deverão respeitar as políticas de privacidade, consentimento e proteção de dados.

Não instalar pixels ou scripts de rastreamento sem avaliação prévia.

## 10. Pixels e ferramentas de marketing

Quando houver campanhas de mídia paga, poderão ser utilizadas ferramentas de mensuração de conversões.

Exemplos:

- Meta Pixel.
- Google Ads.
- Outras plataformas de publicidade.

A instalação deverá ser justificada e aprovada.

### 10.1. Organização

Cada projeto deverá possuir identificação clara dos pixels utilizados.

Não instalar o mesmo pixel em projetos diferentes sem compreender os impactos na coleta de dados.

### 10.2. Consentimento

A ativação de tecnologias de rastreamento deverá respeitar as exigências legais aplicáveis.

A implementação deverá estar alinhada à política de privacidade e ao mecanismo de consentimento adotado.

## 11. Vídeos e conteúdos incorporados

Os sites poderão incorporar conteúdos de plataformas externas de vídeo.

Exemplos:

- YouTube.
- Vimeo.
- Outras plataformas especializadas.

A incorporação deverá considerar:

- Responsividade.
- Desempenho.
- Privacidade.
- Carregamento sob demanda.
- Poster.
- Alternativa visual.
- Acessibilidade.

Evitar carregar players externos desnecessariamente durante a renderização inicial.

Quando possível, utilizar carregamento sob demanda.

## 12. Mapas e localização

Os projetos poderão utilizar serviços externos de mapas.

Aplicações:

- Local do congresso.
- Hotéis parceiros.
- Rotas.
- Pontos de referência.
- Orientações de acesso.

A integração deverá ser utilizada quando agregar valor real.

Não inserir mapas pesados em páginas que poderiam resolver a necessidade com um endereço e um link de navegação.

Endereços e locais deverão ser confirmados antes da publicação.

## 13. Hospedagem e reservas

Quando houver hotel parceiro, o site poderá direcionar o usuário para a plataforma de reservas ou para o canal oficial do estabelecimento.

Os links deverão ser confirmados.

As informações apresentadas deverão corresponder às condições vigentes.

Não desenvolver sistema próprio de reserva.

Não armazenar informações de hóspedes.

Tarifas, disponibilidade e condições deverão passar por aprovação humana.

## 14. Formulários externos

Formulários de pesquisa, contato ou outras finalidades poderão utilizar serviços externos.

Antes da utilização, avaliar:

- Finalidade.
- Dados coletados.
- Armazenamento.
- Segurança.
- Privacidade.
- Acessibilidade.
- Experiência mobile.
- Possibilidade de exportação.
- Dependência do fornecedor.

Não coletar informações desnecessárias.

Não apresentar formulários como seguros apenas porque são exibidos dentro do domínio Medassina.

## 15. Configuração das integrações

As integrações deverão possuir configuração organizada por projeto.

Não espalhar URLs, identificadores e parâmetros de fornecedores por diferentes arquivos sem necessidade.

Priorizar uma estrutura centralizada de configuração.

Exemplo conceitual:

```javascript
export const integrations = {
  registration: {
    url: "URL_OFICIAL_DE_INSCRICAO"
  },
  scientific: {
    url: "URL_OFICIAL_DE_SUBMISSAO"
  },
  congressistArea: {
    url: "URL_OFICIAL_DA_AREA_DO_CONGRESSISTA"
  },
  whatsapp: {
    url: "LINK_OFICIAL_DO_WHATSAPP"
  }
};
```

Os valores acima são ilustrativos e deverão ser substituídos por destinos confirmados.

### 15.1. Separação por ambiente

Quando houver ambientes de desenvolvimento, homologação e produção, as configurações deverão evitar que links de teste sejam publicados em produção.

Não misturar destinos de homologação e produção.

### 15.2. Identificação

Cada integração deverá possuir:

- Nome.
- Projeto responsável.
- Categoria.
- Fornecedor.
- Finalidade.
- URL ou identificador.
- Responsável pelo fornecimento.
- Data de validação.
- Status.
- Observações relevantes.

## 16. Documentação de fornecedores

Cada integração relevante deverá ser documentada.

Registrar:

- Nome do fornecedor.
- Serviço utilizado.
- Projeto ou projetos atendidos.
- Responsabilidade do fornecedor.
- Dados envolvidos.
- Forma de integração.
- Dependências.
- Restrições.
- Custos, quando relevantes.
- Responsável interno.
- Procedimento de substituição.

Não depender de conhecimento informal para manter integrações críticas.

## 17. Falhas e indisponibilidade

As integrações externas poderão apresentar indisponibilidade.

Os sites deverão lidar adequadamente com essas situações.

Regras:

- Não deixar páginas inteiras inutilizáveis por falha de um serviço externo.
- Apresentar mensagens claras.
- Manter alternativas de contato quando disponíveis.
- Evitar estados de carregamento infinitos.
- Não apresentar confirmações falsas.
- Não informar que uma inscrição foi concluída sem confirmação do fornecedor.

Quando uma integração falhar, a página principal do congresso deverá continuar acessível sempre que possível.

## 18. Substituição de fornecedores

A arquitetura deverá permitir substituir um fornecedor sem reconstruir desnecessariamente todo o site.

Para isso:

- Manter URLs centralizadas.
- Isolar configurações.
- Evitar dependência direta de componentes visuais em APIs específicas.
- Documentar parâmetros.
- Evitar duplicação de lógica.
- Separar apresentação e integração.

A substituição deverá ser testada antes da publicação.

## 19. Segurança e privacidade

Todas as integrações deverão respeitar `standards/security.md`.

Regras:

- Não expor credenciais privadas.
- Não compartilhar dados sem finalidade adequada.
- Validar destinos.
- Avaliar fornecedores.
- Revisar permissões.
- Respeitar a LGPD.
- Controlar scripts externos.
- Evitar dependências desnecessárias.
- Documentar dados compartilhados.

A utilização de um serviço externo não elimina a responsabilidade da Medassina pela avaliação de sua adequação.

## 20. Desempenho e acessibilidade

As integrações deverão respeitar os padrões de desempenho e acessibilidade.

Considerar:

- Carregamento sob demanda.
- Impacto no LCP.
- Impacto no INP.
- Estabilidade visual.
- Responsividade.
- Navegação por teclado.
- Rótulos acessíveis.
- Alternativas quando o serviço externo estiver indisponível.

Um serviço externo não deverá comprometer a experiência principal do site.

## 21. Processo de aprovação de integrações

Toda nova integração relevante deverá passar pelas seguintes etapas:

1. Identificação da necessidade.
2. Escolha do fornecedor.
3. Avaliação técnica.
4. Avaliação de segurança.
5. Avaliação de privacidade.
6. Avaliação de desempenho.
7. Definição dos dados envolvidos.
8. Configuração.
9. Testes.
10. Aprovação humana.
11. Publicação.
12. Monitoramento.

O agente poderá pesquisar, avaliar, documentar e preparar a integração.

A aprovação humana será obrigatória antes da publicação de novas integrações que envolvam serviços, dados pessoais, pagamentos, comunicação oficial ou custos.

## 22. Validação independente dos 16 projetos

Cada projeto deverá possuir registro próprio de integrações.

A matriz deverá contemplar:

- Projeto.
- Serviço.
- Fornecedor.
- Categoria.
- URL.
- Dados envolvidos.
- Status.
- Data da última validação.
- Segurança.
- Privacidade.
- Desempenho.
- Responsável.
- Pendências.
- Aprovação.

A integração utilizada por um congresso não deverá ser automaticamente replicada nos demais.

Alterações em componentes compartilhados deverão ser validadas nos projetos afetados.

## 23. Critérios de aprovação

Uma integração será considerada aprovada quando:

- Possuir finalidade clara.
- Utilizar fornecedor identificado.
- Estiver documentada.
- Possuir destino validado.
- Não expuser credenciais privadas.
- Respeitar a arquitetura estática.
- Respeitar os padrões de segurança.
- Respeitar a LGPD.
- Apresentar comportamento adequado em caso de falha.
- Não comprometer o desempenho.
- Possuir acessibilidade adequada.
- Ter sido testada.
- Possuir aprovação humana quando exigida.

## 24. Princípio fundamental

A plataforma Medassina deverá integrar serviços externos de maneira organizada, segura e independente.

Os sites serão responsáveis pela experiência digital, apresentação das informações e direcionamento dos usuários.

Os serviços especializados serão responsáveis pelas operações que exigem processamento, autenticação, armazenamento ou transações.

A arquitetura deverá permitir evolução, substituição de fornecedores e manutenção sem comprometer os 16 projetos.
