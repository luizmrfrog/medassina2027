# Publicação e recuperação na Hostinger

Passo a passo para publicar um projeto sem afetar os outros 15. Aplica `standards/deployment.md`.

## A regra principal

O site institucional fica na raiz do domínio, e os congressos ficam em subpastas dessa mesma raiz. **Nunca limpe, substitua ou sincronize com exclusão a pasta `public_html/`.** Isso apagaria todos os congressos e os PDFs dos Anais.

```text
public_html/
├── .htaccess          institucional
├── index.html         institucional
├── 404.html           institucional
├── robots.txt         institucional
├── sitemap.xml        institucional
├── assets/            institucional
├── conem/             CONEM
│   ├── index.html
│   ├── sitemap.xml
│   ├── assets/
│   └── anais/
├── cmed/              CMED
└── ...
```

| Projeto | Origem | Destino | Pode alterar |
|---|---|---|---|
| Institucional | conteúdo de `dist/medassina/` | `public_html/` | Somente os seis itens marcados como institucional |
| Congresso | conteúdo de `dist/<slug>/` | `public_html/<slug>/` | Somente a própria pasta |

Não use na raiz:

- Importador de site, instalador ou publicação por Git que substitua o conteúdo de `public_html/`.
- `rsync --delete`, "espelhar" ou "sincronizar" do programa de FTP.
- "Excluir tudo" antes de enviar.

## Preparação única da hospedagem

1. Confirme no painel qual é a pasta raiz do domínio. Este guia supõe `public_html/`.
2. Verifique se já existe site, e-mail ou `.htaccess` em uso. Guarde uma cópia antes de qualquer envio.
3. Ative o certificado para `medassina.com.br` e `www.medassina.com.br`.
4. Crie o subdomínio `homologacao.medassina.com.br` com pasta própria, **fora** de `public_html/`.
5. Proteja essa pasta com senha pelo painel. O `.htaccess` já impede a indexação de endereços que começam com `homologacao.`.
6. Confirme se há backup automático no plano e como restaurar uma única pasta.

A homologação usa os mesmos caminhos da produção, por exemplo `https://homologacao.medassina.com.br/conem/`, porque o build de cada congresso depende de `/<slug>/`.

## Publicar um projeto

Os exemplos usam `conem`. Troque pelo projeto desejado.

### 1. Conferir

- [ ] O usuário aprovou a publicação deste projeto e desta versão.
- [ ] `docs/projetos.md` e `docs/qa/matriz-16-projetos.md` estão atualizados.
- [ ] Não há problema crítico ou alto aberto.
- [ ] Os dados são oficiais. `config/congress.js` está com `prototype: false` e nenhuma página contém "protótipo", "exemplo" ou valor fictício.
- [ ] Todas as alterações estão em commit.

### 2. Gerar

```bash
npm ci
npm run test:shared
npm run test:conem
```

O teste também gera `dist/conem/`. Se `shared/` mudou, teste os demais projetos que serão republicados.

### 3. Guardar a versão

```bash
git tag -a publicacao/conem/2027-01-15-1 -m "Publicação do CONEM"
mkdir -p ../medassina-publicacoes
(cd dist && zip -qr ../../medassina-publicacoes/conem-2027-01-15-1.zip conem)
```

A tag identifica o código. O ZIP guarda exatamente o que foi publicado, fora do repositório.

### 4. Homologar

Envie os arquivos para a homologação, teste em celular e desktop e obtenha a aprovação sobre essa versão. Não gere outro build depois da aprovação: publique os mesmos arquivos.

### 5. Fazer backup do que está no ar

- Congresso: baixe `public_html/conem/` inteira.
- Institucional: baixe os seis itens institucionais.

Confira se o backup abre antes de continuar.

### 6. Enviar

Ative a exibição de arquivos ocultos no programa de FTP. Sem isso, o `.htaccess` não aparece.

1. Envie primeiro a pasta `assets/`, sem apagar a antiga.
2. Envie depois `sitemap.xml` e, no congresso, `anais/`.
3. Envie `index.html` por último.
4. No institucional, envie também `404.html`, `robots.txt` e `.htaccess`.

Essa ordem evita que uma página nova procure arquivos que ainda não chegaram.

### 7. Verificar

- [ ] A página abre em uma janela anônima, sem erro no console.
- [ ] `http://`, `www` e o endereço sem barra final levam ao endereço oficial.
- [ ] O console não mostra recurso bloqueado pela Content-Security-Policy.
- [ ] Um endereço inexistente mostra a página 404.
- [ ] `https://medassina.com.br/robots.txt` lista o sitemap do projeto.
- [ ] Os PDFs dos Anais continuam baixando.
- [ ] O institucional e pelo menos um outro congresso publicado continuam funcionando.

Se o site ficar inacessível após trocar o `.htaccess`, restaure imediatamente o anterior.

### 8. Registrar

Anote na matriz de QA o commit e a data. Atualize a situação em `docs/projetos.md`. Na primeira publicação de um congresso, inclua o sitemap dele em `site/medassina/robots.txt` e republique esse arquivo.

Arquivos antigos de `assets/` podem ser apagados depois de alguns dias, somente dentro da pasta do projeto e com o backup guardado. Nunca apague `assets/publications/`.

## Voltar à versão anterior

1. Identifique o projeto com problema. Não mexa nos outros.
2. Reenvie o backup do passo 5 ou o ZIP da última versão estável, na mesma ordem do passo 6.
3. Preserve os PDFs de Anais incluídos depois daquela versão.
4. Repita a verificação do passo 7.
5. Registre data, causa e versão restaurada na matriz.

Sem backup nem ZIP, gere a versão a partir da tag em uma pasta separada:

```bash
git worktree add ../medassina-restauracao publicacao/conem/2027-01-15-1
cd ../medassina-restauracao
npm ci
npm run build:conem
```

## Se a raiz for apagada por engano

1. Interrompa qualquer envio em andamento.
2. Restaure o backup da hospedagem, se houver.
3. Sem ele, envie primeiro o institucional e depois cada congresso, a partir dos ZIPs.
4. Confira os PDFs dos Anais de cada congresso.

## Ainda não verificado

Este guia foi escrito sem acesso à conta da Hostinger. Confirme no painel a pasta raiz, o subdomínio, o backup e o suporte às regras do `.htaccess`. O arquivo foi testado em um Apache local; a Hostinger pode usar outro servidor compatível.
