// Calendário da liga, mostrado pelo ícone de calendário da barra de navegação.
// Os encontros semanais são gerados pela regra abaixo (dias da semana dentro dos períodos de
// aula, pulando feriados). Eventos especiais entram na lista `events`.
// Datas no formato 'AAAA-MM-DD'. Feriados e recessos seguem o Calendário Acadêmico CEUMA 2027
// (campus São Luís).

export type Holiday = { date: string; name: string; kind: string };

export type CalendarEvent = {
  date: string;
  title: string;
  time?: string;
  place?: string;
  description?: string;
};

// Id fixo da janela do calendário: outros botões do site também a abrem (popoverTarget).
export const CALENDAR_PANEL_ID = 'calendario-lia';

export const meeting = {
  title: 'Encontro semanal',
  time: '14h às 18h',
  place: 'Laboratório 1',
  // 0 = domingo ... 6 = sábado
  weekdays: [2, 4],
  weekdaysLabel: 'Terças e quintas',
};

// Meses que o calendário permite navegar.
export const calendarRange = { first: '2026-12', last: '2027-12' };

// Períodos de aula: só neles há encontros semanais.
export const terms = [
  { start: '2026-12-01', end: '2026-12-17' },
  { start: '2027-02-16', end: '2027-06-30' },
  { start: '2027-08-03', end: '2027-12-22' },
];

// Férias: aparecem como aviso no mês em que caem.
export const breaks = [
  { start: '2026-12-18', end: '2027-02-15', label: 'Férias de fim de ano' },
  { start: '2027-07-01', end: '2027-08-02', label: 'Férias de julho' },
  { start: '2027-12-23', end: '2027-12-31', label: 'Férias de fim de ano' },
];

const NATIONAL = 'Feriado nacional';
const STATE = 'Feriado estadual';
const CITY = 'Feriado municipal em São Luís';
const RECESS = 'Recesso acadêmico';

export const holidays: Holiday[] = [
  { date: '2026-12-08', name: 'Nossa Senhora da Conceição', kind: CITY },
  { date: '2026-12-25', name: 'Natal', kind: NATIONAL },
  { date: '2027-01-01', name: 'Confraternização Universal', kind: NATIONAL },
  { date: '2027-02-08', name: 'Carnaval', kind: RECESS },
  { date: '2027-02-09', name: 'Carnaval', kind: RECESS },
  { date: '2027-02-10', name: 'Carnaval', kind: RECESS },
  { date: '2027-03-08', name: 'Dia Internacional da Mulher', kind: STATE },
  { date: '2027-03-25', name: 'Semana Santa', kind: RECESS },
  { date: '2027-03-26', name: 'Semana Santa', kind: RECESS },
  { date: '2027-03-27', name: 'Semana Santa', kind: RECESS },
  { date: '2027-04-21', name: 'Tiradentes', kind: NATIONAL },
  { date: '2027-05-01', name: 'Dia do Trabalho', kind: NATIONAL },
  { date: '2027-05-27', name: 'Corpus Christi', kind: STATE },
  { date: '2027-05-28', name: 'Recesso após Corpus Christi', kind: RECESS },
  { date: '2027-06-29', name: 'Dia de São Pedro', kind: CITY },
  { date: '2027-07-28', name: 'Adesão do Maranhão à Independência', kind: STATE },
  { date: '2027-09-07', name: 'Independência do Brasil', kind: NATIONAL },
  { date: '2027-09-08', name: 'Aniversário de São Luís', kind: CITY },
  { date: '2027-10-12', name: 'Nossa Senhora Aparecida', kind: NATIONAL },
  { date: '2027-10-15', name: 'Dia do Professor', kind: CITY },
  { date: '2027-11-02', name: 'Finados', kind: NATIONAL },
  { date: '2027-11-15', name: 'Proclamação da República', kind: NATIONAL },
  { date: '2027-11-20', name: 'Dia da Consciência Negra', kind: NATIONAL },
  { date: '2027-12-08', name: 'Nossa Senhora da Conceição', kind: CITY },
  { date: '2027-12-25', name: 'Natal', kind: NATIONAL },
];

// Eventos especiais da liga (palestras, visitas, participações). Ex.:
// { date: '2027-03-10', title: 'Palestra sobre visão computacional', time: '19h', place: 'Auditório' }
export const events: CalendarEvent[] = [];

export type DayInfo = {
  date: string;
  meeting: boolean;
  holiday?: Holiday;
  event?: CalendarEvent;
};

const holidayByDate = new Map(holidays.map((holiday) => [holiday.date, holiday]));
const eventByDate = new Map(events.map((event) => [event.date, event]));

export const toIsoDate = (year: number, month: number, day: number) =>
  `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

export const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();

const weekdayOf = (date: string) => new Date(`${date}T12:00:00`).getDay();

const inTerm = (date: string) => terms.some((term) => date >= term.start && date <= term.end);

export function getDayInfo(date: string): DayInfo {
  const holiday = holidayByDate.get(date);

  return {
    date,
    holiday,
    event: eventByDate.get(date),
    meeting: !holiday && inTerm(date) && meeting.weekdays.includes(weekdayOf(date)),
  };
}

// Feriado em dia de encontro: o calendário avisa que não haverá encontro.
export const isSkippedMeeting = (date: string) =>
  Boolean(holidayByDate.get(date)) && inTerm(date) && meeting.weekdays.includes(weekdayOf(date));

// Próximo dia com encontro ou evento a partir de `date` (inclusive), dentro do calendário.
export function getNextActivity(date: string): DayInfo | undefined {
  const [lastYear, lastMonth] = calendarRange.last.split('-').map(Number);
  const end = toIsoDate(lastYear, lastMonth - 1, daysInMonth(lastYear, lastMonth - 1));
  const cursor = new Date(`${date}T12:00:00`);

  for (let current = date; current <= end;) {
    const info = getDayInfo(current);
    if (info.meeting || info.event) return info;

    cursor.setDate(cursor.getDate() + 1);
    current = toIsoDate(cursor.getFullYear(), cursor.getMonth(), cursor.getDate());
  }

  return undefined;
}

// Férias que tocam o mês (ano e mês começando em 0).
export function getBreaksInMonth(year: number, month: number) {
  const first = toIsoDate(year, month, 1);
  const last = toIsoDate(year, month, daysInMonth(year, month));

  return breaks.filter((item) => item.start <= last && item.end >= first);
}
