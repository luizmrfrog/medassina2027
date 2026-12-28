---
name: implement-countdown
description: Implements the mandatory congress countdown in the Hero below navigation, including official date and timezone, days-hours-minutes-seconds, started and ended states, accessibility, and responsive layout. Use when adding or fixing a congress countdown. Do not add this module automatically to the institutional Medassina site.
---

# Implement Countdown

## Objetivo

Implementar o contador regressivo obrigatório dos congressos, integrado ao Hero, abaixo da navegação, com data oficial, fuso correto e estados de evento.

Esta skill é o procedimento técnico aprovado. O componente compartilhado já existe em `shared/components/countdown/`. Reutilizar essa implementação. Não criar um segundo padrão paralelo.

## Situações de utilização

- Primeira implementação do contador em um congresso.
- Correção de cálculo, fuso, estado encerrado ou acessibilidade.
- Adaptação visual do contador à identidade do evento.

Não aplicar automaticamente ao site institucional.

## Pré-requisitos

1. Confirmar o congresso e a página principal.
2. Obter data, horário e fuso oficiais da edição vigente. Sem esses dados, não ligar uma contagem.
3. Ler `standards/design-system.md`, `standards/frontend-standards.md`, `standards/content-management.md` e `standards/testing.md`.
4. Verificar se já existe implementação em `shared/components/countdown/`. Não inventar um segundo padrão paralelo. Não iniciar desenvolvimento de páginas sem autorização.

## Procedimento

1. Posicionar o contador no Hero expandido, imediatamente abaixo da navegação.
2. Consumir a mesma data oficial da edição. Não cadastrar uma data independente só para o contador.
3. Calcular no fuso do evento, não no fuso arbitrário do visitante, salvo decisão documentada em contrário.
4. Exibir dias, horas, minutos e segundos.
5. Atualizar a cada segundo com um único intervalo. Evitar timers duplicados após reinicialização.
6. Estados:
   - Antes do início: contagem regressiva.
   - Durante o evento: estado de evento iniciado, conforme a experiência definida.
   - Depois do encerramento: estado de encerrado, sem valores negativos.
7. Sem data oficial confirmada: não simular contagem. Sinalizar pendência.
8. Tornar o valor compreensível para leitor de tela, sem anunciar cada segundo de forma agressiva. Preferir texto estável e atualização controlada.
9. Adaptar a grade de unidades no mobile, sem números cortados.
10. Datas simuladas só em desenvolvimento, nunca na versão publicável.
11. Testar recarregamento, permanência da página aberta, virada de estado e larguras estreitas.

## Padrões técnicos aplicáveis

- `standards/design-system.md` seção 10.3.
- `standards/frontend-standards.md` seção 10.2.
- `standards/content-management.md` seção 5.1.
- `standards/testing.md` seção 5.2.
- `standards/accessibility.md`.

## Critérios de validação

- Data e fuso oficiais conferidos.
- Quatro unidades visíveis antes do início.
- Sem contagem negativa.
- Sem data fictícia na versão destinada a publicação.
- Layout legível no mobile.
- Institucional sem contador automático.

## Restrições e erros a evitar

- Usar data estimada, placeholder numérico ou data de outro congresso.
- Manter `00` negativo após o fim.
- Colocar o contador só na barra de navegação.
- Depender de biblioteca pesada para um cálculo nativo.
- Esconder o estado do evento apenas por cor.
