# DEPLOYMENT STANDARDS
## Padrões de Publicação e Implantação da Plataforma Medassina

**Versão:** 1.3  
**Status:** Finalizado  
**Escopo:** Site institucional Medassina + 15 sites de congressos

---

## 1. Objetivo

Este documento estabelece os padrões técnicos e operacionais para construção, publicação, atualização e manutenção dos 16 projetos da plataforma digital Medassina.

O objetivo é garantir que cada experiência digital possa ser publicada de maneira independente, segura, previsível e rastreável.

O processo deverá contemplar:

- Versionamento no GitHub.
- Preparação dos arquivos de produção.
- Validação antes da publicação.
- Integração com a hospedagem Hostinger.
- Configuração de domínios e caminhos.
- Atualizações independentes.
- Controle de versões.
- Recuperação de versões anteriores.
- Monitoramento após publicação.

## 2. Arquitetura de publicação

A plataforma será mantida em um único monorepo GitHub, mas terá 16 experiências digitais independentes.

Os projetos são:

- 1 site institucional: `site/medassina/`.
- 15 sites de congressos: `congressos/<slug>/`.

A publicação deverá respeitar essa separação.

### 2.1. Domínio principal

O domínio principal será:

`https://medassina.com.br/`

O site institucional deverá ser publicado na raiz do domínio.

Exemplo:

`https://medassina.com.br/`

### 2.2. Congressos

Cada congresso deverá ser publicado em um caminho permanente dentro do domínio.

A forma canônica usa HTTPS e barra final.

Exemplos:

- `https://medassina.com.br/conem/`
- `https://medassina.com.br/cmed/`
- `https://medassina.com.br/cpmed/`
- `https://medassina.com.br/cgmed/`
- `https://medassina.com.br/camed/`

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

Não criar domínios independentes para cada congresso, salvo decisão arquitetural futura expressamente aprovada.

Não utilizar anos ou números de edição nas URLs principais.

### 2.3. Independência de publicação

Cada projeto deverá possuir seu próprio processo de publicação.

Uma alteração em `congressos/conem/` não deverá exigir a republicação dos outros 14 congressos ou do site institucional.

Alterações em `shared/` deverão ser avaliadas quanto ao impacto nos projetos que utilizam os recursos modificados.

## 3. Ambiente de desenvolvimento e produção

A plataforma deverá distinguir claramente os ambientes de desenvolvimento, validação e produção.

### 3.1. Desenvolvimento

Ambiente utilizado para:

- Implementação.
- Testes.
- Experimentação visual.
- Desenvolvimento de funcionalidades.
- Correções.
- Integrações.
- Revisões técnicas.

O ambiente de desenvolvimento não deverá ser tratado como versão oficial.

### 3.2. Homologação

Ambiente utilizado para validar as alterações antes da publicação oficial.

Deverá permitir:

- Inspeção visual.
- Testes funcionais.
- Validação responsiva.
- Testes de acessibilidade.
- Verificação de desempenho.
- Conferência de conteúdo.
- Aprovação humana.

Utilizar `https://homologacao.medassina.com.br/`, com pasta própria fora da raiz de produção, os mesmos caminhos dos projetos e acesso por senha.

A homologação não deverá ser indexada como versão oficial pelos mecanismos de busca.

### 3.3. Produção

Ambiente público e oficial.

Somente versões aprovadas deverão ser publicadas.

A produção deverá utilizar HTTPS, domínio oficial e configurações próprias.

Não publicar diretamente alterações experimentais ou não validadas.

## 4. GitHub e versionamento

O GitHub será a fonte central do código e dos arquivos da plataforma.

O repositório deverá manter o histórico de alterações e permitir identificar a origem de cada publicação.

### 4.1. Branch principal

A branch principal deverá representar uma versão estável do monorepo.

Recomenda-se utilizar:

- `main`: versão estável.
- Branches de funcionalidade: desenvolvimento de novas funcionalidades.
- Branches de correção: ajustes pontuais.
- Branches de preparação: validação de alterações relevantes, quando necessário.

Os nomes deverão ser claros e consistentes.

Exemplos:

- `feature/conem-hero`
- `fix/cmed-mobile-menu`
- `content/cgmed-speakers`
- `refactor/shared-navigation`

### 4.2. Commits

Os commits deverão identificar claramente a natureza da alteração.

Exemplos:

- `feat(conem): implementa novo hero`
- `fix(cmed): corrige menu mobile`
- `content(cgmed): atualiza programação`
- `style(medassina): ajusta identidade institucional`
- `refactor(shared): otimiza componente de navegação`

Evitar mensagens genéricas como:

- `ajustes`
- `alterações`
- `finalizado`
- `teste`

### 4.3. Pull requests

Alterações relevantes deverão ser revisadas antes de serem incorporadas à branch principal.

A revisão deverá considerar:

- Escopo da mudança.
- Integridade do projeto.
- Impacto nos componentes compartilhados.
- Segurança.
- Responsividade.
- Conteúdo.
- Testes.
- Critérios de aprovação.

Alterações oficiais de conteúdo deverão respeitar o processo de aprovação humana definido em `standards/content-management.md`.

## 5. Preparação dos arquivos de produção

O resultado publicado deverá ser estático.

A preparação dos arquivos deverá gerar os recursos necessários para execução em hospedagem estática.

### 5.1. Build

O monorepo utilizará um processo leve de build para preparar os arquivos estáticos de cada projeto, conforme `docs/architecture/static-architecture.md`.

O desenvolvimento, o build e os testes utilizam Node.js, npm, Vite e comandos padronizados por projeto.

A ferramenta oficial de build é o Vite. Cada projeto gera sua saída estática em `dist/<projeto>/`.

O processo deverá:

- Gerar HTML, CSS e JavaScript finais.
- Organizar os arquivos públicos.
- Otimizar recursos.
- Remover arquivos desnecessários.
- Validar referências.
- Preservar caminhos de publicação.
- Gerar uma estrutura adequada à hospedagem.

O build não poderá introduzir dependência de backend próprio.

### 5.2. Diretório de saída

Cada projeto deverá possuir uma saída de produção identificável.

O diretório gerado deverá conter somente os arquivos necessários à publicação.

Não enviar automaticamente todo o conteúdo do monorepo para a hospedagem.

Não publicar:

- Código-fonte desnecessário.
- Arquivos de desenvolvimento.
- Dependências de desenvolvimento.
- Credenciais.
- Arquivos temporários.
- Backups internos.
- Documentação privada.

### 5.3. Reprodutibilidade

O mesmo código e as mesmas configurações deverão produzir resultados equivalentes de build.

Registrar as versões relevantes das ferramentas utilizadas.

Evitar dependências de configurações locais não documentadas.

## 6. Publicação independente dos projetos

A arquitetura deverá permitir publicar individualmente cada uma das 16 experiências.

Exemplos:

- Atualizar o site institucional sem alterar os congressos.
- Publicar uma nova versão do CONEM sem modificar o CAMED.
- Corrigir o menu do CTEM sem republicar os demais projetos.
- Atualizar os conteúdos científicos do CPMED sem alterar a estrutura institucional.

### 6.1. Escopo de publicação

Cada publicação deverá identificar:

- Projeto.
- Arquivos modificados.
- Dependências compartilhadas afetadas.
- Versão do código.
- Data.
- Responsável.
- Resultado dos testes.
- Aprovação.

### 6.2. Recursos compartilhados

Alterações em `shared/` deverão ser avaliadas antes da publicação.

Quando um componente compartilhado for modificado:

1. Identificar os projetos que utilizam o componente.
2. Avaliar o impacto.
3. Testar os projetos afetados.
4. Preparar os arquivos de produção necessários.
5. Publicar somente os projetos que precisarem receber a atualização.
6. Registrar as versões publicadas.

Uma mudança em `shared/` não deverá provocar atualização automática e não validada dos 16 sites.

## 7. Hostinger e hospedagem

A hospedagem inicial será realizada na Hostinger.

A configuração deverá respeitar a arquitetura de domínio e caminhos estabelecida no `ENGINEERING.md`.

### 7.1. Organização da hospedagem

A estrutura publicada deverá separar claramente:

- Site institucional na raiz.
- Diretórios públicos dos congressos.
- Recursos compartilhados necessários à execução.
- Arquivos estáticos de cada projeto.

A organização física e o passo a passo de publicação e recuperação estão em `docs/operations/publicacao-hostinger.md`.

Como os congressos ficam em subpastas da raiz ocupada pelo site institucional, nenhuma publicação poderá limpar, substituir ou sincronizar com exclusão o diretório raiz da hospedagem.

Não presumir que a estrutura do monorepo deverá ser copiada diretamente para o diretório público.

### 7.2. Domínio e HTTPS

O domínio principal deverá utilizar HTTPS.

Verificar:

- Certificado TLS.
- Redirecionamento HTTP para HTTPS.
- Redirecionamento permanente de `www` para `https://medassina.com.br/`, que é a versão canônica.
- Redirecionamentos.
- Resolução DNS.
- Acesso aos caminhos dos congressos.

Não alterar configurações DNS ou nameservers sem verificar previamente os serviços vinculados ao domínio.

### 7.3. Configuração do servidor

A hospedagem deverá estar configurada para:

- Servir arquivos estáticos corretamente.
- Entregar os tipos MIME adequados.
- Utilizar compressão quando disponível.
- Aplicar cache apropriado.
- Respeitar os caminhos permanentes.
- Não expor arquivos internos.
- Aplicar cabeçalhos de segurança compatíveis.
- Apresentar a página 404 da plataforma.

Essa configuração fica em um único arquivo, `site/medassina/.htaccess`, publicado na raiz do domínio e válido para os 16 projetos. Os congressos não deverão possuir `.htaccess` próprio.

### 7.4. Rotas e caminhos

Os caminhos dos congressos deverão funcionar diretamente quando acessados pelo navegador.

Exemplos canônicos, com HTTPS e barra final:

- `https://medassina.com.br/conem/`
- `https://medassina.com.br/cmed/`
- `https://medassina.com.br/conem/anais/`

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

Não exigir que o usuário acesse primeiro a página institucional para que a landing page ou a página de Anais funcionem.

A configuração de publicação deverá respeitar os caminhos absolutos e relativos de cada projeto.

## 8. Automação de publicação

A automação deverá ser introduzida de maneira controlada.

Poderão ser utilizados workflows do GitHub Actions ou ferramentas equivalentes.

### 8.1. Objetivos da automação

Automatizar tarefas como:

- Validação de arquivos.
- Verificação de links internos.
- Testes automatizados.
- Build.
- Otimização.
- Geração dos arquivos de produção.
- Publicação.
- Registro do resultado.

### 8.2. Publicação seletiva

Os workflows deverão reconhecer qual projeto foi modificado.

Uma alteração exclusiva em um congresso deverá executar o processo correspondente a esse projeto.

Alterações compartilhadas deverão acionar a validação dos projetos afetados.

### 8.3. Aprovação antes da publicação

A automação não deverá eliminar as aprovações exigidas.

Conteúdos oficiais deverão receber aprovação humana.

A publicação deverá respeitar os controles definidos para cada projeto.

### 8.4. Segredos de automação

Credenciais utilizadas pelos workflows deverão permanecer em mecanismos seguros de armazenamento de segredos.

Nunca inserir senhas ou tokens diretamente nos arquivos YAML dos workflows.

## 9. Processo de publicação

Cada publicação deverá seguir uma sequência previsível.

### Etapa 1 — Preparação

Identificar o projeto e as alterações que serão publicadas.

### Etapa 2 — Revisão

Verificar o código, conteúdo, integrações e dependências.

### Etapa 3 — Testes

Executar os testes aplicáveis ao projeto.

### Etapa 4 — Build

Gerar os arquivos finais de produção.

### Etapa 5 — Homologação

Publicar ou disponibilizar a versão para validação.

### Etapa 6 — Aprovação

Obter as aprovações humanas e técnicas necessárias.

### Etapa 7 — Publicação

Enviar os arquivos aprovados para o ambiente oficial.

### Etapa 8 — Verificação

Acessar o site publicado e verificar seu funcionamento.

### Etapa 9 — Registro

Registrar versão, data, projeto e resultado da publicação.

## 10. Atualizações de conteúdo

Atualizações editoriais deverão respeitar os padrões de `standards/content-management.md`.

Antes da publicação, verificar:

- Aprovação humana.
- Datas.
- Preços.
- Programação.
- Palestrantes.
- Editais.
- Links.
- Arquivos.
- Informações de hospedagem.
- Metadados.
- Dados estruturados.

Uma alteração de conteúdo não deverá ser considerada concluída apenas porque o arquivo foi atualizado no GitHub.

A versão pública deverá ser verificada.

## 11. Rollback e recuperação

Toda publicação deverá possuir uma possibilidade documentada de recuperação.

### 11.1. Histórico de versões

O GitHub deverá preservar o histórico necessário para identificar versões anteriores.

As publicações deverão ser associadas a commits ou identificadores de versão.

### 11.2. Recuperação

Quando uma publicação apresentar problemas:

1. Identificar a versão problemática.
2. Identificar a última versão estável.
3. Avaliar o escopo do problema.
4. Recuperar os arquivos anteriores ou reverter a alteração.
5. Republicar a versão estável.
6. Validar o funcionamento.
7. Registrar o incidente.

### 11.3. Independência do rollback

A recuperação deverá afetar somente o projeto com problema, sempre que tecnicamente possível.

Não reverter os 16 projetos por causa de uma falha isolada em um congresso.

### 11.4. Arquivos e dados históricos

O rollback não deverá apagar documentos históricos, arquivos de Anais ou conteúdos que precisem ser preservados.

## 12. Cache e atualização de arquivos

A publicação deverá considerar o comportamento de cache dos navegadores e da hospedagem.

Regras:

- Configurar cache de acordo com o tipo de arquivo.
- Evitar que HTML antigo continue apontando para recursos inexistentes.
- Utilizar versionamento de arquivos quando apropriado.
- Preservar recursos necessários durante atualizações.
- Verificar a atualização após publicação.
- Evitar cache excessivo de conteúdos que mudam frequentemente.

Quando houver arquivos com hash no nome, poderão receber políticas de cache mais longas.

O HTML deverá permitir atualização eficiente da versão publicada.

## 13. Domínios e redirecionamentos

O domínio principal deverá permanecer como endereço oficial da plataforma.

Os caminhos dos congressos deverão ser permanentes e canônicos com barra final.

A versão sem barra final deverá redirecionar de forma permanente para a versão com barra.

Redirecionamentos deverão ser documentados.

Não criar caminhos alternativos desnecessários.

Não permitir que páginas temporárias concorram com as URLs oficiais.

Qualquer alteração futura de domínio ou estrutura deverá considerar SEO, canonical, sitemap e redirecionamentos permanentes.

## 14. Monitoramento após publicação

Após cada publicação, verificar:

- Disponibilidade.
- Carregamento.
- Links.
- Imagens.
- Fontes.
- Formulários e integrações.
- Responsividade.
- Certificado HTTPS.
- Console do navegador.
- Recursos não encontrados.
- Metadados.
- Indexabilidade.

Quando houver ferramentas de monitoramento, registrar os resultados.

Problemas identificados deverão ser classificados e tratados conforme sua gravidade.

## 15. Segurança da publicação

O processo deverá respeitar integralmente `standards/security.md`.

Regras:

- Não publicar credenciais.
- Não expor arquivos internos.
- Utilizar conexões seguras.
- Proteger segredos de automação.
- Restringir permissões.
- Validar arquivos.
- Revisar dependências.
- Controlar acessos.
- Registrar alterações relevantes.

O processo de deploy deverá utilizar somente os arquivos necessários à produção.

## 16. Publicação individual dos 16 projetos

Cada projeto deverá possuir controle próprio de publicação.

A matriz deverá registrar:

- Nome do projeto.
- URL oficial.
- Diretório de origem.
- Versão.
- Commit.
- Data do deploy.
- Ambiente.
- Resultado do build.
- Resultado dos testes.
- Aprovação.
- Status da publicação.
- Pendências.
- Possibilidade de rollback.

A aprovação do CONEM não aprova automaticamente os outros projetos.

A publicação de um projeto não deverá depender da conclusão dos demais.

Os 16 projetos poderão evoluir e ser publicados de maneira independente.

## 17. Critérios de aprovação

Uma publicação será considerada concluída quando:

- O projeto estiver identificado.
- O código estiver versionado.
- O conteúdo oficial estiver aprovado.
- Os testes aplicáveis tiverem sido executados.
- O build estiver correto.
- Os arquivos publicados forem os esperados.
- A URL oficial estiver funcionando.
- O HTTPS estiver válido.
- Não houver erros críticos.
- Os links e integrações principais funcionarem.
- O resultado visual tiver sido verificado.
- A publicação estiver registrada.
- Existir procedimento de recuperação.

## 18. Princípio fundamental

O processo de publicação da Medassina deverá ser independente, rastreável, seguro e reversível.

Um único repositório não significa uma única publicação.

Os 16 projetos deverão compartilhar infraestrutura e padrões técnicos sem perder autonomia de desenvolvimento, validação e implantação.

A publicação de cada experiência deverá ser uma operação controlada, com escopo definido e possibilidade de recuperação.

Nenhuma publicação deverá ser considerada concluída sem validação da versão efetivamente disponibilizada ao público.
