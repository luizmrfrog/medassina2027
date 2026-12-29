---
name: create-congress-page
description: Creates or updates a Medassina congress landing page with permanent URLs, official navigation, project identity, and confirmed content only. Use when building the congress landing page or the separate Anais page, and when wiring landing-page anchors and the Anais route. Do not use for the institutional Medassina site.
---

# Create Congress Page

## Objetivo

Criar ou atualizar a landing page de um congresso em `congressos/<slug>/`, ou a página permanente de Anais, com URL permanente, identidade própria, navegação oficial e conteúdo confirmado.

## Situações de utilização

- Criação ou atualização da landing page da edição vigente.
- Criação ou atualização da página permanente de Anais.
- Inclusão ou ajuste das seções Visão, Local, Minicursos, Científico, Hotel ou Ingresso na landing page.
- Ajuste do botão da Área do Congressista, sem criar seção, página ou URL própria.
- Ajuste de navegação, metadados ou estrutura da landing page ou de Anais.

Não use esta skill para o site institucional em `site/medassina/`.

## Pré-requisitos

1. Confirmar em `docs/projetos.md` que o desenvolvimento do projeto está autorizado e usar o nome oficial registrado. Sem autorização, pare.
2. Identificar o slug e o diretório `congressos/<slug>/`. Não usar `congresses/`.
3. Ler `ENGINEERING.md`, `AGENTS.md`, `standards/design-system.md`, `standards/content-management.md`, `standards/seo.md` e `docs/architecture/project-isolation.md`.
4. Consultar a identidade e o conteúdo oficial do congresso. Se faltar dado, marcar como pendente.
5. Verificar o que já existe no projeto. Não recriar stubs ou páginas sem necessidade.

## Procedimento

1. Definir a URL canônica com HTTPS e barra final. Exemplos: `https://medassina.com.br/conem/`, `https://medassina.com.br/conem/anais/`.
2. Tratar o congresso como landing page: um único `index.html` com as seções da experiência principal.
3. Não criar páginas, pastas ou URLs para Local, Hotel, Minicursos, Científico, Visão, Área do Congressista ou Ingresso.
4. Não criar diretório, página ou URL por ano ou edição.
5. Montar HTML semântico com `lang="pt-BR"`, um `h1` e landmarks adequados.
6. Incluir a navegação principal nesta ordem: VISÃO, LOCAL, MINICURSOS, CIENTÍFICO, ANAIS, ÁREA DO CONGRESSISTA, INGRESSO. ANAIS é obrigatório, inclusive no mobile. Visão, Local, Minicursos, Científico e Ingresso apontam para âncoras da própria página. ANAIS aponta para `/<slug>/anais/`. ÁREA DO CONGRESSISTA é somente um botão para o backend externo. Sem link oficial enviado, o botão permanece visível, com `aria-disabled="true"` e nome acessível que informa a pendência. Não inventar URL.
7. Na landing page, prever Hero com contador abaixo da navegação. Seguir `build-hero-section` e `implement-countdown`.
8. Prever hotel parceiro na landing page. Sem dados confirmados, usar exatamente: `Informações sobre hospedagem em breve`.
9. No rodapé, incluir o acionamento do `LegalModal` com o texto `Políticas, privacidade, proteção de dados e cancelamento`. Seguir `implement-legal-modal`.
10. Na página de Anais, destacar a edição vigente e o arquivo histórico com `PublicationCard`. Seguir `implement-publication-card`.
11. Aplicar a paleta oficial do congresso a partir de `standards/design-system.md`. Não copiar a identidade de outro congresso nem a institucional.
12. Definir title, description, canonical e Open Graph com dados confirmados.
13. Importar de `@shared` apenas o que a página usa. O build deve incorporar esses recursos.
14. Executar `npm run build:<slug>` e `npm run test:<slug>`. Inspecionar a página no navegador.

## Padrões técnicos aplicáveis

- `standards/design-system.md`: navegação, Anais, hotel, contador, paletas.
- `standards/seo.md`: URLs permanentes e metadados.
- `standards/content-management.md`: conteúdo confirmado e pendente.
- `standards/frontend-standards.md` e `standards/accessibility.md`.
- `docs/architecture/static-architecture.md`: comandos npm e build independente.

## Critérios de validação

- A página pertence ao congresso correto e não vaza arquivos de outro projeto.
- A landing page concentra as seções da experiência principal em um único HTML.
- Anais é a única página adicional, com barra final e sem ano.
- Navegação contém ANAIS na posição oficial.
- Conteúdo não confirmado está sinalizado.
- `LegalModal` abre o texto oficial.
- Build em `dist/<slug>/` funciona sem depender de `shared/`.
- Testes npm do projeto foram executados.

## Restrições e erros a evitar

- Inventar data, local, palestrante, preço, hotel, patrocinador ou programação.
- Reutilizar dados do CONEM 2026 como se fossem atuais de outro evento.
- Criar `/conem/2027/` ou equivalente.
- Criar `/conem/local/`, `/conem/cientifico/`, `/conem/minicursos/`, `/conem/ingresso/`, `/conem/area-do-congressista/` ou páginas equivalentes.
- Transformar a Área do Congressista em seção da landing ou inventar o link do backend.
- Omitir Anais para simplificar o menu.
- Duplicar `politicas.md` no diretório do congresso.
- Publicar ou tratar o stub técnico atual como página oficial concluída.
