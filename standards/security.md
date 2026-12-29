# SECURITY STANDARDS
## Padrões de Segurança da Plataforma Digital Medassina

**Versão:** 1.1  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os requisitos de segurança para desenvolvimento, manutenção e publicação dos 16 projetos da plataforma digital Medassina.

O objetivo é reduzir riscos relacionados a:

- Exposição de informações.
- Vulnerabilidades no frontend.
- Manipulação de formulários.
- Integrações externas.
- Arquivos e downloads.
- Dependências de terceiros.
- Configurações de hospedagem.
- Publicação de código.
- Proteção de dados pessoais.
- Comprometimento de credenciais.

A segurança deverá ser considerada desde a arquitetura inicial e durante todo o ciclo de vida dos projetos.

## 2. Princípios fundamentais

### 2.1. Segurança desde a arquitetura

Toda implementação deverá considerar os riscos de segurança antes da publicação.

Não deixar a segurança exclusivamente para uma etapa posterior de auditoria.

### 2.2. Menor privilégio

Cada ferramenta, serviço ou integração deverá possuir apenas as permissões necessárias para executar sua função.

Não conceder acessos desnecessários a arquivos, repositórios, contas ou serviços.

### 2.3. Minimização de dados

A plataforma deverá coletar e expor apenas os dados necessários para sua finalidade.

Não armazenar informações pessoais sem necessidade.

Não utilizar dados de congressistas em áreas públicas.

### 2.4. Transparência

O funcionamento de formulários, integrações e serviços externos deverá ser compreensível para o usuário.

As informações sobre coleta e tratamento de dados deverão respeitar os documentos jurídicos aprovados.

### 2.5. Segurança sem comprometimento da experiência

Os mecanismos de segurança deverão ser implementados sem prejudicar desnecessariamente a navegação, a acessibilidade e o desempenho.

## 3. Limites da arquitetura estática

A plataforma utilizará HTML5, CSS3 e JavaScript moderno, com resultado final estático.

Não haverá backend próprio, banco de dados ou sistema próprio de autenticação.

Essa decisão deverá ser respeitada durante a implementação.

### 3.1. Informações que não podem ser armazenadas no frontend

Nunca inserir nos arquivos públicos:

- Senhas.
- Tokens privados.
- Chaves secretas de API.
- Credenciais administrativas.
- Credenciais de hospedagem.
- Chaves privadas criptográficas.
- Segredos de integração.
- Dados pessoais confidenciais.
- Informações de acesso a serviços privados.

Qualquer informação presente no HTML, CSS, JavaScript ou arquivos públicos deverá ser considerada acessível ao usuário.

### 3.2. Chaves públicas

Alguns serviços utilizam identificadores ou chaves públicas destinadas ao frontend.

Essas chaves poderão ser utilizadas somente quando o fornecedor documentar expressamente seu uso público e oferecer controles de segurança apropriados.

Sempre que possível:

- Restringir domínios autorizados.
- Limitar permissões.
- Aplicar cotas.
- Monitorar utilização.
- Evitar exposição de recursos administrativos.

Uma chave não deverá ser considerada segura apenas porque recebeu o nome de public key.

### 3.3. Serviços externos

Quando uma funcionalidade exigir processamento, armazenamento ou autenticação, deverá utilizar um serviço externo adequado.

A integração deverá respeitar os limites da arquitetura e possuir aprovação técnica.

Não criar backend improvisado em arquivos públicos.

## 4. Proteção de credenciais

Credenciais deverão ser mantidas fora do repositório público e dos arquivos distribuídos ao navegador.

Regras:

- Não inserir senhas em código.
- Não enviar tokens privados em commits.
- Não armazenar credenciais em arquivos públicos.
- Não registrar segredos em logs.
- Não compartilhar credenciais em documentação.
- Não incluir credenciais em capturas de tela.
- Utilizar mecanismos seguros de armazenamento fornecidos pelos serviços envolvidos.

Arquivos de ambiente deverão possuir proteção adequada.

Arquivos como `.env`, `.env.local` e equivalentes não deverão ser publicados quando contiverem informações sensíveis.

O `.gitignore` deverá contemplar arquivos locais e credenciais.

### 4.1. Exposição acidental

Se uma credencial for publicada acidentalmente:

1. Considerar a credencial comprometida.
2. Revogar ou rotacionar imediatamente.
3. Identificar os serviços afetados.
4. Verificar possíveis acessos indevidos.
5. Corrigir a origem da exposição.
6. Registrar o incidente.

Apagar a credencial do código atual não elimina sua exposição no histórico do Git.

## 5. Segurança de HTML, CSS e JavaScript

O código deverá ser implementado de maneira a reduzir vulnerabilidades no navegador.

### 5.1. XSS

Evitar inserir conteúdo não confiável diretamente no HTML.

Não utilizar `innerHTML` com informações recebidas de usuários ou serviços externos sem sanitização apropriada.

Preferir:

- `textContent`.
- APIs seguras do DOM.
- Criação controlada de elementos.
- Validação de dados.
- Sanitização quando houver necessidade real de interpretar HTML.

Não confiar em dados apenas porque foram recebidos de uma API conhecida.

### 5.2. Avaliação dinâmica

Evitar:

- `eval()`.
- `new Function()`.
- Execução dinâmica de código.
- Scripts construídos a partir de entradas externas.
- Manipulação insegura de atributos HTML.

Não utilizar essas técnicas para facilitar implementações que poderiam ser realizadas de maneira segura.

### 5.3. Manipulação de URLs

Validar URLs antes de utilizá-las em links, redirecionamentos ou carregamentos externos.

Não permitir que entradas arbitrárias determinem destinos de navegação sem validação.

Links externos deverão ser tratados de forma segura.

Quando um link abrir uma nova aba, utilizar os atributos apropriados, como `rel="noopener noreferrer"` quando aplicável.

### 5.4. Dados recebidos externamente

Dados de APIs, formulários, arquivos e integrações deverão ser considerados não confiáveis até serem validados.

Verificar:

- Tipo.
- Formato.
- Tamanho.
- Estrutura.
- Campos esperados.
- Valores permitidos.

## 6. Formulários e coleta de informações

Os formulários deverão ser implementados considerando segurança e privacidade.

A validação no navegador melhora a experiência, mas não substitui a validação no serviço que recebe os dados.

### 6.1. Validação

Verificar:

- Campos obrigatórios.
- Formatos.
- Comprimentos máximos.
- Tipos de dados.
- Valores permitidos.
- Dados inesperados.

Não confiar exclusivamente na validação HTML ou JavaScript.

O serviço externo responsável pelo processamento deverá realizar suas próprias validações.

### 6.2. Dados pessoais

Coletar apenas os dados necessários.

Não solicitar informações pessoais sem finalidade definida.

Evitar incluir dados sensíveis em URLs, parâmetros, logs ou mensagens de erro.

Não expor respostas de formulários ou dados enviados por usuários em páginas públicas.

### 6.3. Proteção contra abuso

Formulários públicos deverão utilizar mecanismos de proteção adequados ao serviço de destino.

Considerar:

- Rate limiting.
- CAPTCHA ou mecanismos equivalentes, quando necessários.
- Proteção contra automação abusiva.
- Validação no servidor do fornecedor.
- Monitoramento de envios anormais.

Não implementar mecanismos improvisados que transmitam falsa sensação de segurança.

### 6.4. Mensagens de erro

As mensagens deverão ser claras, sem revelar informações internas.

Não exibir:

- Stack traces.
- Credenciais.
- Tokens.
- Estrutura interna de serviços.
- Dados de outros usuários.
- Detalhes técnicos desnecessários.

## 7. Integrações externas

As integrações deverão ser avaliadas antes de sua utilização.

Exemplos:

- Plataformas de inscrição.
- Serviços de pagamento.
- WhatsApp.
- Ferramentas de analytics.
- Plataformas de vídeo.
- Mapas.
- Serviços de e-mail.
- Ferramentas de marketing.
- Serviços de formulários.

### 7.1. Avaliação de fornecedores

Considerar:

- Reputação.
- Finalidade.
- Segurança.
- Política de privacidade.
- Tratamento de dados.
- Permissões.
- Disponibilidade.
- Dependências técnicas.
- Impacto no desempenho.

### 7.2. Compartilhamento de dados

Não compartilhar informações de usuários com terceiros sem finalidade legítima e base legal apropriada.

O compartilhamento deverá ser transparente e compatível com os documentos jurídicos aprovados.

### 7.3. Scripts externos

Scripts de terceiros deverão ser limitados ao necessário.

Evitar a inclusão de scripts desconhecidos ou sem justificativa.

Avaliar:

- Origem.
- Integridade.
- Permissões.
- Impacto no desempenho.
- Riscos de alteração pelo fornecedor.

Quando aplicável, utilizar Subresource Integrity (SRI).

Os 16 sites dividem o mesmo domínio. Um script inseguro em um deles alcança os demais. Por isso:

- Todo serviço externo exige aprovação do usuário e registro em `docs/operations/servicos-externos.md`.
- A Content-Security-Policy da raiz libera somente o próprio domínio e os serviços registrados.
- Dados salvos no navegador usam nome próprio por site.
- Dados pessoais, senhas e tokens não são salvos no navegador.

## 8. Segurança de arquivos e downloads

Arquivos disponibilizados publicamente deverão ser verificados antes da publicação.

Considerar:

- Origem.
- Integridade.
- Tipo de arquivo.
- Tamanho.
- Nome.
- Conteúdo.
- Destino do link.

Não disponibilizar arquivos internos, documentos administrativos ou informações confidenciais.

### 8.1. PDFs e documentos

Antes de publicar editais, templates, Anais e outros materiais:

- Confirmar a versão correta.
- Verificar o conteúdo.
- Remover informações internas desnecessárias.
- Verificar metadados quando houver risco de exposição.
- Validar o arquivo.
- Testar o download.

### 8.2. Arquivos enviados por usuários

Caso algum serviço externo receba arquivos de usuários, a validação e o tratamento deverão ser realizados pelo serviço responsável.

O frontend não deverá ser considerado mecanismo suficiente de proteção contra arquivos maliciosos.

## 9. Segurança de dependências

Bibliotecas e ferramentas deverão ser avaliadas antes de serem incorporadas.

Regras:

- Preferir dependências mantidas.
- Verificar procedência.
- Avaliar vulnerabilidades conhecidas.
- Evitar dependências desnecessárias.
- Atualizar versões de maneira controlada.
- Remover pacotes sem utilização.
- Verificar dependências transitivas.

O projeto deverá possuir processo de identificação e correção de vulnerabilidades.

Não atualizar automaticamente dependências críticas sem avaliar compatibilidade e possíveis efeitos colaterais.

## 10. Segurança do GitHub e do repositório

O monorepo deverá possuir controles adequados de acesso.

Recomendações:

- Utilizar autenticação multifator.
- Limitar permissões de colaboradores.
- Evitar compartilhamento de contas.
- Proteger branches importantes.
- Revisar alterações antes da publicação.
- Monitorar alertas de segurança.
- Utilizar ferramentas de detecção de segredos.
- Evitar commits de arquivos confidenciais.

### 10.1. Pull requests

Alterações relevantes deverão passar por revisão antes de serem incorporadas à branch de publicação.

A revisão deverá considerar:

- Código.
- Conteúdo.
- Dependências.
- Segurança.
- Integridade dos arquivos.
- Impacto nos projetos compartilhados.

### 10.2. Histórico

O histórico do Git deverá ser considerado parte do ambiente de exposição do repositório.

Credenciais ou informações sensíveis não poderão ser consideradas removidas apenas porque foram apagadas da versão atual.

## 11. Segurança da hospedagem e publicação

A hospedagem inicial será realizada na Hostinger.

A configuração deverá contemplar:

- HTTPS.
- Certificado TLS válido.
- Redirecionamento HTTP para HTTPS.
- Configurações de domínio corretas.
- Permissões adequadas de arquivos.
- Proteção de arquivos internos.
- Configuração de cache.
- Cabeçalhos de segurança quando suportados.
- Monitoramento de disponibilidade.

Não publicar arquivos de desenvolvimento ou configurações administrativas desnecessárias.

### 11.1. Diretórios e arquivos

Não disponibilizar publicamente:

- `.git/`.
- `.env`.
- Arquivos de configuração interna.
- Backups.
- Logs.
- Arquivos temporários.
- Credenciais.
- Documentação operacional confidencial.

A configuração da hospedagem deverá impedir acesso indevido a esses recursos.

### 11.2. Cabeçalhos de segurança

Avaliar e configurar, quando suportados:

- Content-Security-Policy.
- Strict-Transport-Security.
- X-Content-Type-Options.
- Referrer-Policy.
- Permissions-Policy.
- Proteção contra incorporação indevida em frames.

A política deverá ser compatível com os serviços realmente utilizados.

Não aplicar uma Content Security Policy genérica que quebre funcionalidades legítimas.

A política vigente está em `site/medassina/.htaccess` e é aplicada com bloqueio. Mudanças que liberem serviços devem ser validadas na homologação antes da produção.

## 12. Cookies, rastreamento e privacidade

A utilização de cookies e tecnologias de rastreamento deverá respeitar a legislação aplicável, especialmente a LGPD.

Regras:

- Identificar tecnologias utilizadas.
- Conhecer a finalidade de cada uma.
- Evitar rastreamento desnecessário.
- Respeitar as escolhas do usuário.
- Utilizar mecanismos de consentimento quando exigidos.
- Não utilizar consentimento presumido quando a legislação exigir manifestação específica.
- Evitar coleta excessiva.

A implementação deverá ser coerente com a política de privacidade aprovada.

Não instalar ferramentas de rastreamento sem avaliar seus impactos.

## 13. LGPD e proteção de dados

Os projetos deverão observar os princípios e requisitos da Lei Geral de Proteção de Dados Pessoais.

Considerar:

- Finalidade.
- Adequação.
- Necessidade.
- Livre acesso.
- Qualidade dos dados.
- Transparência.
- Segurança.
- Prevenção.
- Não discriminação.
- Responsabilização.

### 13.1. Minimização

Coletar apenas os dados necessários para a finalidade informada.

### 13.2. Transparência

Informar de maneira clara como os dados são utilizados, conforme os documentos jurídicos aprovados.

### 13.3. Serviços externos

Quando um fornecedor receber ou tratar dados pessoais, avaliar suas responsabilidades e condições de tratamento.

### 13.4. Dados sensíveis

Evitar coleta de dados pessoais sensíveis pela plataforma, salvo quando houver necessidade legítima, definição jurídica e estrutura adequada de proteção.

### 13.5. Direitos dos titulares

Os canais e procedimentos para exercício dos direitos dos titulares deverão estar alinhados às políticas e responsabilidades institucionais da Medassina.

O frontend não deverá prometer procedimentos que a organização não esteja preparada para cumprir.

## 14. Área do Congressista e autenticação externa

A plataforma poderá apresentar links ou interfaces de acesso a serviços externos de congressistas.

A autenticação deverá permanecer sob responsabilidade do serviço externo contratado, quando essa for a solução adotada.

Não criar mecanismos próprios de autenticação utilizando apenas JavaScript, armazenamento local ou arquivos estáticos.

Não armazenar senhas ou tokens privados no navegador de maneira insegura.

Páginas que apresentem informações privadas deverão ser protegidas pelo serviço responsável, não apenas ocultadas visualmente pelo frontend.

## 15. Tratamento de incidentes

Todo incidente de segurança identificado deverá ser tratado de maneira organizada.

Exemplos:

- Exposição de credenciais.
- Acesso indevido.
- Alteração não autorizada de conteúdo.
- Arquivos maliciosos.
- Vazamento de dados.
- Scripts comprometidos.
- Indisponibilidade provocada por ataque.
- Integração externa comprometida.

Processo recomendado:

1. Identificar o incidente.
2. Avaliar seu impacto.
3. Conter o problema.
4. Revogar acessos ou credenciais comprometidos.
5. Corrigir a vulnerabilidade.
6. Verificar possíveis exposições.
7. Registrar as ações realizadas.
8. Avaliar a necessidade de comunicação às partes afetadas e às autoridades competentes, conforme as obrigações legais aplicáveis.

Não ocultar incidentes ou presumir que a remoção de um arquivo encerra o problema.

## 16. Segurança no desenvolvimento

Durante o desenvolvimento, os agentes deverão:

- Consultar os documentos técnicos.
- Evitar introduzir dependências sem necessidade.
- Não inserir credenciais em código.
- Validar entradas e saídas.
- Utilizar APIs seguras.
- Revisar scripts externos.
- Identificar vulnerabilidades conhecidas.
- Testar formulários.
- Verificar permissões.
- Preservar os arquivos de configuração.
- Documentar integrações relevantes.

Nenhuma implementação deverá reduzir deliberadamente a segurança de um projeto para facilitar uma solução rápida.

## 17. Segurança em alterações compartilhadas

Alterações em `shared/` poderão afetar todos os 16 projetos.

Por isso, mudanças em componentes compartilhados deverão receber avaliação especial.

Verificar:

- Impacto em todos os projetos.
- Compatibilidade.
- Dependências.
- Permissões.
- Dados processados.
- Comportamento dos formulários.
- Integrações.
- Possíveis vulnerabilidades introduzidas.

Uma alteração compartilhada deverá ser validada nos projetos afetados antes da publicação.

## 18. Processo de validação

Cada projeto deverá passar por validação de segurança.

### Etapa 1 — Código

Verificar vulnerabilidades no HTML, CSS e JavaScript.

### Etapa 2 — Credenciais

Verificar exposição de senhas, tokens e chaves privadas.

### Etapa 3 — Formulários

Testar validação, tratamento de entradas e integração com o serviço responsável.

### Etapa 4 — Dependências

Verificar pacotes e bibliotecas utilizados.

### Etapa 5 — Integrações

Revisar serviços externos e dados compartilhados.

### Etapa 6 — Arquivos

Verificar downloads, documentos e arquivos públicos.

### Etapa 7 — Hospedagem

Verificar HTTPS, permissões, diretórios e cabeçalhos.

### Etapa 8 — Privacidade

Verificar coleta, rastreamento, consentimento e exposição de dados.

### Etapa 9 — Aprovação

Registrar problemas, correções, riscos residuais e aprovação final.

## 19. Critérios de aprovação

Um projeto deverá ser considerado aprovado em segurança quando:

- Não possuir credenciais privadas expostas.
- Não possuir vulnerabilidades críticas conhecidas sem tratamento.
- Possuir validação adequada de entradas.
- Utilizar manipulação segura do DOM.
- Não executar código externo sem justificativa.
- Possuir dependências avaliadas.
- Utilizar integrações autorizadas.
- Não expor informações confidenciais.
- Possuir formulários compatíveis com a política de privacidade.
- Disponibilizar apenas arquivos autorizados.
- Utilizar HTTPS.
- Possuir configuração adequada de hospedagem.
- Não expor diretórios internos.
- Respeitar os princípios da LGPD.
- Não possuir mecanismos frágeis de autenticação.
- Ter eventuais exceções de risco documentadas e aprovadas.

Problemas críticos de segurança deverão impedir a publicação até que sejam corrigidos. Problemas críticos sempre bloqueiam a publicação em produção.

## 20. Validação independente dos 16 projetos

O site institucional e os 15 congressos deverão possuir validação individual de segurança.

A matriz de acompanhamento deverá registrar:

- Projeto.
- Data da avaliação.
- Credenciais.
- Código.
- Dependências.
- Formulários.
- Integrações.
- Arquivos.
- Hospedagem.
- Privacidade.
- Vulnerabilidades identificadas.
- Correções realizadas.
- Riscos residuais.
- Pendências.
- Aprovação final.

A aprovação de um projeto não aprova automaticamente os demais.

Alterações compartilhadas deverão ser avaliadas em todos os projetos afetados.

Os projetos poderão ser publicados individualmente quando estiverem aprovados.

## 21. Princípio fundamental

A plataforma Medassina deverá ser segura por arquitetura, implementação e operação.

A ausência de backend próprio reduz determinadas superfícies de ataque, mas não elimina os riscos relacionados a navegadores, integrações, formulários, arquivos, hospedagem e dados pessoais.

A segurança deverá acompanhar todas as etapas do desenvolvimento e permanecer como requisito contínuo após a publicação.
