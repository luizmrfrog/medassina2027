import './countdown.css';

const UNIT_IDS = ['days', 'hours', 'minutes', 'seconds'];

function pad(value) {
  return String(Math.max(0, value)).padStart(2, '0');
}

function parseInstant(value) {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function getCountdownState({ startsAt, endsAt, now = new Date() } = {}) {
  const start = parseInstant(startsAt);
  const end = parseInstant(endsAt);

  if (!start) {
    return { status: 'pending', remainingMs: 0 };
  }

  if (now < start) {
    return { status: 'upcoming', remainingMs: start.getTime() - now.getTime() };
  }

  if (end && now <= end) {
    return { status: 'started', remainingMs: 0 };
  }

  if (!end && now >= start) {
    return { status: 'started', remainingMs: 0 };
  }

  return { status: 'ended', remainingMs: 0 };
}

export function splitRemaining(remainingMs) {
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function renderUnits(root, values) {
  UNIT_IDS.forEach((unit) => {
    const node = root.querySelector(`[data-countdown-${unit}]`);
    if (node) {
      node.textContent = values ? pad(values[unit]) : '—';
    }
  });
}

function renderStatus(root, status) {
  const statusNode = root.querySelector('[data-countdown-status]');
  const units = root.querySelector('[data-countdown-units]');
  root.dataset.countdownState = status;

  if (units) {
    units.hidden = false;
  }

  if (!statusNode) {
    return;
  }

  if (status === 'pending') {
    statusNode.textContent = 'Data oficial ainda não confirmada.';
  } else if (status === 'started') {
    statusNode.textContent = 'Evento em andamento.';
  } else if (status === 'ended') {
    statusNode.textContent = 'Evento encerrado.';
  } else {
    statusNode.textContent = 'Contagem regressiva para o início do evento.';
  }
}

export function mountCountdown(root, options = {}) {
  if (!(root instanceof HTMLElement)) {
    return null;
  }

  let timerId = 0;

  const tick = () => {
    const state = getCountdownState(options);
    renderStatus(root, state.status);

    if (state.status === 'upcoming') {
      renderUnits(root, splitRemaining(state.remainingMs));
      return;
    }

    renderUnits(root, null);

    if (timerId) {
      window.clearInterval(timerId);
      timerId = 0;
    }
  };

  tick();

  if (getCountdownState(options).status === 'upcoming') {
    timerId = window.setInterval(tick, 1000);
  }

  return {
    stop() {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = 0;
      }
    },
  };
}
