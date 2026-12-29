# Proteção entre os 16 sites do mesmo domínio

Data: 2026-12-29  
Status: Aprovado pelo usuário

## Problema

Os 16 sites dividem `medassina.com.br`. Um script malicioso ou de terceiro em um deles alcança os demais.

## Decisão

Manter os endereços atuais e reforçar a proteção:

1. Content-Security-Policy no `.htaccess` da raiz, liberando só o próprio domínio.
2. Aprovação e registro de todo serviço externo em `docs/operations/servicos-externos.md`.
3. Nome próprio por site para dados salvos no navegador.
4. Nenhum dado pessoal salvo no navegador.

A política já começa bloqueando, sem fase de observação, porque nenhum site usa recurso externo.

O repositório permanece público por enquanto.

## Alternativas consideradas

- Um subdomínio por congresso: separa melhor, mas muda todos os endereços e exige mais configuração.

## Consequências

- Pixel, mapa, vídeo incorporado, chat ou formulário externo não funciona até ser liberado.
- Os testes reprovam código externo não autorizado.
- Estilos embutidos continuam liberados, porque o CONEM os utiliza.

## Substitui

O item "Isolamento entre os sites no navegador" em aberto na decisão de 2026-12-28.
