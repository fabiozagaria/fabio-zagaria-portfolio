import type { PortfolioLatestUpdate } from '../data/projects.data';

const DAY_MS = 24 * 60 * 60 * 1000;
/** Il badge «Commit recente» resta visibile per 3 giorni dopo la data dell'aggiornamento. */
export const NEW_UPDATE_WINDOW_DAYS = 3;

const romeDay = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Europe/Rome',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function calendarDayInRome(timestamp: number): number {
  const parts = romeDay.formatToParts(timestamp);
  const part = (type: Intl.DateTimeFormatPartTypes) => {
    const value = parts.find((item) => item.type === type)?.value;
    if (!value) throw new Error(`Parte della data mancante: ${type}`);
    return Number(value);
  };

  return Date.UTC(part('year'), part('month') - 1, part('day'));
}

/**
 * Quanto tempo fa è l'ultimo aggiornamento («oggi», «ieri», «2 giorni fa»), contando i
 * giorni di calendario a Roma; `null` se è fuori dalla finestra del badge o la data non è valida.
 */
export function recentUpdateAge(
  update: PortfolioLatestUpdate | undefined,
  now: number,
): string | null {
  if (!update) {
    return null;
  }
  const updatedAt = Date.parse(update.datetime);
  if (Number.isNaN(updatedAt)) {
    return null;
  }
  const days = Math.round((calendarDayInRome(now) - calendarDayInRome(updatedAt)) / DAY_MS);
  if (days < 0 || days > NEW_UPDATE_WINDOW_DAYS) {
    return null;
  }
  if (days === 0) {
    return 'oggi';
  }
  return days === 1 ? 'ieri' : `${days} giorni fa`;
}
