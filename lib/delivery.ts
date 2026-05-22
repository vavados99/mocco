export type DayCode = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export const DELIVERY_DAYS: DayCode[] = ['mon', 'wed', 'fri'];
export const CUTOFF_HOUR = 18; // before 18:00 of previous business day
export const KHARKIV_CITY_FEE = 0;
export const REGION_FEE = 50;

const dayLabel: Record<DayCode, { full: string; short: string }> = {
  mon: { full: 'понеділок', short: 'пн' },
  tue: { full: 'вівторок',   short: 'вт' },
  wed: { full: 'середа',     short: 'ср' },
  thu: { full: 'четвер',     short: 'чт' },
  fri: { full: 'пʼятниця',   short: 'пт' },
  sat: { full: 'субота',     short: 'сб' },
  sun: { full: 'неділя',     short: 'нд' },
};

const codes: DayCode[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export function dayCodeOf(date: Date): DayCode {
  return codes[date.getDay()];
}

export function nextDeliveryWindow(now: Date = new Date()): { date: Date; code: DayCode; label: string; cutoffPassed: boolean } {
  const d = new Date(now);
  // earliest = tomorrow
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  // if today before cutoff and tomorrow is delivery day, tomorrow stays
  // otherwise scan forward to next delivery day
  while (!DELIVERY_DAYS.includes(dayCodeOf(d))) d.setDate(d.getDate() + 1);
  const code = dayCodeOf(d);
  const baseNow = new Date(now);
  return {
    date: d,
    code,
    label: dayLabel[code].full,
    cutoffPassed: baseNow.getHours() >= CUTOFF_HOUR,
  };
}

export function nextDeliveryCutoffLabel(now: Date = new Date()): string {
  const w = nextDeliveryWindow(now);
  // cutoff is 18:00 of the previous business day
  return `${dayLabel[w.code].short} до 18:00`;
}

/** Returns true if the manager is online (Mon-Fri, 8:00-18:00 Kyiv time). */
export function online(now: Date = new Date()): boolean {
  const day = now.getDay(); // 0=Sun, 6=Sat
  const hour = now.getHours();
  return day >= 1 && day <= 5 && hour >= 8 && hour < 18;
}

