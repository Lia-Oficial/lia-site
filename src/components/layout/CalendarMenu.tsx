'use client';

import { useState } from 'react';

import { ArrowIcon, ArrowLeftIcon, CalendarIcon } from '@/components/ui/Icons';
import {
  CALENDAR_PANEL_ID,
  calendarRange,
  daysInMonth,
  events,
  getBreaksInMonth,
  getDayInfo,
  getNextActivity,
  isSkippedMeeting,
  meeting,
  toIsoDate,
  type DayInfo,
} from '@/data/calendar';

import styles from './CalendarMenu.module.css';
import toggleStyles from './ThemeToggle.module.css';
import { useFloatingPanel } from './useFloatingPanel';

const PANEL_WIDTH = 344;
const PANEL_HEIGHT = 540;
const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

const monthFormat = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' });
const longFormat = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});
const shortFormat = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' });

const parse = (date: string) => new Date(`${date}T12:00:00`);
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const longDate = (date: string) => capitalize(longFormat.format(parse(date)));

// Meses contados a partir do ano zero, para navegar e comparar com contas simples.
const monthIndex = (value: string) => {
  const [year, month] = value.split('-').map(Number);
  return year * 12 + month - 1;
};
const FIRST_MONTH = monthIndex(calendarRange.first);
const LAST_MONTH = monthIndex(calendarRange.last);
const clampMonth = (value: number) => Math.min(Math.max(value, FIRST_MONTH), LAST_MONTH);

const todayIso = () => {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
};

function describe(info: DayInfo) {
  if (info.event) return `Evento: ${info.event.title}`;
  if (info.holiday) return `${info.holiday.kind}: ${info.holiday.name}`;
  return meeting.title;
}

function DayDetail({ info, today }: { info: DayInfo; today: string }) {
  const past = info.date < today;

  if (info.event) {
    const meta = [info.event.time, info.event.place].filter(Boolean).join(' · ');

    return (
      <>
        <span className={styles.kicker}>{info.date === today ? 'Evento · hoje' : 'Evento'}</span>
        <p className={styles.detailTitle}>{info.event.title}</p>
        <p className={styles.meta}>
          {longDate(info.date)}
          {meta && ` · ${meta}`}
        </p>
        {info.event.description && <p className={styles.note}>{info.event.description}</p>}
      </>
    );
  }

  if (info.holiday) {
    return (
      <>
        <span className={`${styles.kicker} ${styles.kickerHoliday}`}>{info.holiday.kind}</span>
        <p className={styles.detailTitle}>{info.holiday.name}</p>
        <p className={styles.meta}>{longDate(info.date)}</p>
        {isSkippedMeeting(info.date) && <p className={styles.note}>Sem encontro neste dia.</p>}
      </>
    );
  }

  return (
    <>
      <span className={styles.kicker}>
        {info.date === today ? `${meeting.title} · hoje` : meeting.title}
      </span>
      <p className={styles.detailTitle}>{longDate(info.date)}</p>
      <p className={styles.meta}>
        {meeting.time} · {meeting.place}
      </p>
      {past && <p className={styles.note}>Encontro realizado.</p>}
    </>
  );
}

// Ícone da barra que abre o calendário de encontros, feriados e eventos da liga.
// A data de hoje vem do navegador na hora de abrir: o site é estático e não pode fixá-la no build.
export default function CalendarMenu() {
  const { triggerRef, panelRef, panelEvents } = useFloatingPanel(PANEL_WIDTH, PANEL_HEIGHT);
  const [today, setToday] = useState('');
  const [month, setMonth] = useState(FIRST_MONTH);
  const [selected, setSelected] = useState<string | null>(null);

  const onBeforeToggle = (event: { newState: string }) => {
    panelEvents.onBeforeToggle(event);
    if (event.newState !== 'open') return;

    // Abre no próximo encontro (ou evento), já selecionado.
    const now = todayIso();
    const next = getNextActivity(now);

    setToday(now);
    setSelected(next?.date ?? null);
    setMonth(clampMonth(monthIndex(next?.date ?? now)));
  };

  // Ao trocar de mês, seleciona o próximo encontro dele; em meses passados, nada.
  const goToMonth = (value: number) => {
    const target = clampMonth(value);
    const year = Math.floor(target / 12);
    const monthNumber = target % 12;
    const start = toIsoDate(year, monthNumber, 1);
    const next = getNextActivity(start > today ? start : today);

    setMonth(target);
    setSelected(next && monthIndex(next.date) === target ? next.date : null);
  };

  const year = Math.floor(month / 12);
  const monthNumber = month % 12;
  const firstWeekday = new Date(year, monthNumber, 1).getDay();
  const days = Array.from({ length: daysInMonth(year, monthNumber) }, (_, index) =>
    getDayInfo(toIsoDate(year, monthNumber, index + 1)),
  );
  const monthBreaks = getBreaksInMonth(year, monthNumber);
  const selectedInfo = selected ? getDayInfo(selected) : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={toggleStyles.toggle}
        popoverTarget={CALENDAR_PANEL_ID}
        aria-label="Calendário de encontros"
        title="Calendário"
      >
        <CalendarIcon />
      </button>

      <div
        ref={panelRef}
        id={CALENDAR_PANEL_ID}
        popover="auto"
        role="dialog"
        aria-labelledby={`${CALENDAR_PANEL_ID}-titulo`}
        className={styles.panel}
        onBeforeToggle={onBeforeToggle}
        onToggle={panelEvents.onToggle}
      >
        <div className={styles.header}>
          <p id={`${CALENDAR_PANEL_ID}-titulo`} className={styles.title}>
            Calendário da LIA
          </p>
          <p className={styles.subtitle}>
            {meeting.weekdaysLabel}, {meeting.time}, no {meeting.place}.
          </p>
        </div>

        <div className={styles.monthBar}>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => goToMonth(month - 1)}
            disabled={month <= FIRST_MONTH}
            aria-label="Mês anterior"
          >
            <ArrowLeftIcon />
          </button>
          <p className={styles.month} aria-live="polite">
            {capitalize(monthFormat.format(new Date(year, monthNumber, 1)))}
          </p>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => goToMonth(month + 1)}
            disabled={month >= LAST_MONTH}
            aria-label="Próximo mês"
          >
            <ArrowIcon />
          </button>
        </div>

        <div className={styles.grid}>
          {WEEKDAYS.map((weekday, index) => (
            <span key={index} className={styles.weekday} aria-hidden="true">
              {weekday}
            </span>
          ))}

          {days.map((info, index) => {
            const marked = info.meeting || info.holiday || info.event;
            const className = [
              styles.day,
              info.meeting && styles.meeting,
              info.holiday && styles.holiday,
              info.event && styles.event,
              today && info.date < today && styles.past,
              info.date === today && styles.today,
              info.date === selected && styles.selected,
            ]
              .filter(Boolean)
              .join(' ');
            const style = index === 0 ? { gridColumnStart: firstWeekday + 1 } : undefined;

            if (!marked) {
              return (
                <span key={info.date} className={className} style={style}>
                  {index + 1}
                </span>
              );
            }

            return (
              <button
                key={info.date}
                type="button"
                className={className}
                style={style}
                onClick={() => setSelected(info.date)}
                aria-pressed={info.date === selected}
                aria-label={`${longDate(info.date)}: ${describe(info)}`}
              >
                {index + 1}
              </button>
            );
          })}
        </div>

        <div className={styles.detail} aria-live="polite">
          {selectedInfo && today ? (
            <DayDetail info={selectedInfo} today={today} />
          ) : (
            <p className={styles.note}>Toque em um dia destacado para ver os detalhes.</p>
          )}
        </div>

        {monthBreaks.map((item) => (
          <p key={item.start} className={styles.break}>
            <strong>{item.label}:</strong> sem encontros de {shortFormat.format(parse(item.start))}{' '}
            a {shortFormat.format(parse(item.end))}.
          </p>
        ))}

        <ul className={styles.legend} aria-label="Legenda">
          <li>
            <span className={`${styles.swatch} ${styles.swatchMeeting}`} />
            Encontro
          </li>
          <li>
            <span className={`${styles.swatch} ${styles.swatchHoliday}`} />
            Feriado ou recesso
          </li>
          {events.length > 0 && (
            <li>
              <span className={`${styles.swatch} ${styles.swatchEvent}`} />
              Evento
            </li>
          )}
          <li>
            <span className={`${styles.swatch} ${styles.swatchToday}`} />
            Hoje
          </li>
        </ul>
      </div>
    </>
  );
}
