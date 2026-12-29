# Serviços externos e proteção entre os sites

Os 16 sites dividem o domínio `medassina.com.br`. Para o navegador, são um só site: um script inseguro em um congresso alcança os outros 15. Este guia aplica `standards/security.md` e `standards/integrations.md`.

## Regras

1. O `.htaccess` da raiz define a Content-Security-Policy, que bloqueia todo recurso de fora do domínio.
2. Nenhum script, fonte, mapa, vídeo, formulário ou pixel externo entra sem aprovação do usuário e registro na tabela abaixo.
3. Login, pagamento e Área do Congressista ficam em outro domínio, abertos por link. Links comuns, como o do WhatsApp, não precisam de liberação.
4. Dados salvos no navegador usam nome próprio por site, como `conem:aviso-cookies`. O nome evita mistura, mas não impede leitura pelos outros sites.
5. Dado pessoal, senha ou token nunca é salvo no navegador.

`npm run test:shared` e os testes de cada projeto reprovam script externo, script embutido e gravação no navegador sem autorização.

## Serviços autorizados

| Serviço | Sites | Finalidade | Endereços liberados | Aprovação |
|---|---|---|---|---|
| Nenhum | | | | |

## Liberar um serviço

1. Peça a aprovação do usuário, com finalidade, dados coletados e sites que vão usar.
2. Se houver rastreamento ou publicidade, o aviso de consentimento precisa existir antes. Ele ainda não existe.
3. Consulte na documentação do fornecedor os endereços exigidos.
4. Libere somente esses endereços e somente no congresso que usa o serviço, com um bloco depois da regra geral do `.htaccess`:

   ```apache
   <If "%{REQUEST_URI} =~ m#^/conem/#">
     Header always set Content-Security-Policy "política geral completa, com o endereço novo na diretiva certa"
   </If>
   ```

   Não use `*`, `https:` nem `'unsafe-inline'` ou `'unsafe-eval'` em `script-src`.
5. Registre o serviço na tabela, teste na homologação com o console aberto e publique o `.htaccess` pelo procedimento do site institucional.

Para autorizar gravação no navegador, inclua o arquivo em `APPROVED_STORAGE_FILES`, em `scripts/security-check.mjs`.

## Limite desta proteção

Ela reduz muito o risco, mas não separa os sites por completo. Um serviço liberado em um congresso continua no mesmo domínio dos demais. Por isso, libere o mínimo. Separação maior exigiria um subdomínio por congresso, alternativa descartada em 2026-12-29.
