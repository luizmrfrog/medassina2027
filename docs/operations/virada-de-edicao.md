# Virada de edição

Aplica a seção 19 de `standards/content-management.md`. A pasta e a URL do congresso continuam as mesmas.

## 1. Logo após o evento

- [ ] O contador mostra "Evento encerrado".
- [ ] `registration.status` está em `closed`.
- [ ] Preços, lotes, prazos, cupom e tarifas de hotel saíram da página.
- [ ] Os Anais da edição foram publicados, conforme `publicacao-de-anais.md`.

## 2. Entre edições

- [ ] A página informa que a próxima edição será divulgada, sem data estimada.
- [ ] `startsAt` e `endsAt` ficam vazios. O contador passa a mostrar data não confirmada.
- [ ] `registration.status` está em `coming-soon`.
- [ ] Hotel volta para "Informações sobre hospedagem em breve".
- [ ] Palestrantes e programação anteriores saíram ou estão claramente identificados como da edição passada.
- [ ] Título, descrição, Open Graph e dados estruturados não citam a edição encerrada como atual.

## 3. Nova edição

1. Crie uma tag da última versão, conforme `publicacao-hostinger.md`.
2. Receba os dados oficiais do usuário: datas, horários, local, ingressos, prazos, hotel, palestrantes, minicursos, patrocinadores e links.
3. Atualize `config/congress.js` e o conteúdo. Marque o que faltar como pendente.
4. Revise metadados, imagem de compartilhamento e dados estruturados.
5. Procure o ano, a cidade e as datas antigas no projeto inteiro. Só devem restar no histórico dos Anais.
6. Teste, homologue e publique.
