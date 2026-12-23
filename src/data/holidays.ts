export type HolidayId =
  | 'christmas'
  | 'halloween'
  | 'newyear'
  | 'birthday'
  | 'thanksgiving'
  | 'midsummer'
  | 'nationalday'
  | 'semla'
  | 'easter';

export interface HolidayDefinition {
  id: HolidayId;
  label: { en: string; sv: string };
  tooltip: { en: string; sv: string };
  matches: (date: Date) => boolean;
}

function isMonthDay(date: Date, month: number, day: number): boolean {
  return date.getMonth() === month && date.getDate() === day;
}

export function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month, day);
}

function isSemlaDay(date: Date): boolean {
  const easter = getEasterSunday(date.getFullYear());
  const semla = new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() - 47);
  return date.getMonth() === semla.getMonth() && date.getDate() === semla.getDate();
}

function isEasterSunday(date: Date): boolean {
  const easter = getEasterSunday(date.getFullYear());
  return date.getMonth() === easter.getMonth() && date.getDate() === easter.getDate();
}

export const HOLIDAYS: HolidayDefinition[] = [
  {
    id: 'newyear',
    label: { en: 'New Year', sv: 'Nyttår' },
    tooltip: { en: 'Happy New Year!', sv: 'Gott nytt år!' },
    matches: (date) => (date.getMonth() === 11 && date.getDate() === 31) || isMonthDay(date, 0, 1),
  },
  {
    id: 'nationalday',
    label: { en: 'National Day', sv: 'Nationaldag' },
    tooltip: {
      en: "Happy National Day! June 6 is Sweden's national day.",
      sv: 'Glad nationaldag!',
    },
    matches: (date) => isMonthDay(date, 5, 6),
  },
  {
    id: 'midsummer',
    label: { en: 'Midsummer', sv: 'Midsommar' },
    tooltip: {
      en: 'Happy Midsummer! Maypole, herring and the longest day.',
      sv: 'Glad midsommar!',
    },
    matches: (date) => date.getMonth() === 5 && date.getDate() >= 19 && date.getDate() <= 25 && date.getDay() === 5,
  },
  {
    id: 'birthday',
    label: { en: 'Birthday', sv: 'Födelsedag' },
    tooltip: { en: 'Happy birthday, Gurra!', sv: 'Grattis på födelsedagen, Gurra!' },
    matches: (date) => isMonthDay(date, 2, 1),
  },
  {
    id: 'halloween',
    label: { en: 'Halloween', sv: 'Halloween' },
    tooltip: { en: 'Happy Halloween!', sv: 'Glad Halloween!' },
    matches: (date) => isMonthDay(date, 9, 31),
  },
  {
    id: 'thanksgiving',
    label: { en: 'Thanksgiving', sv: 'Thanksgiving' },
    tooltip: { en: 'Happy Thanksgiving!', sv: 'Glad Thanksgiving!' },
    matches: (date) => date.getMonth() === 10 && date.getDay() === 4 && date.getDate() >= 22 && date.getDate() <= 28,
  },
  {
    id: 'christmas',
    label: { en: 'Christmas', sv: 'Jul' },
    tooltip: { en: 'Merry Christmas!', sv: 'God jul!' },
    matches: (date) => date.getMonth() === 11 && date.getDate() >= 23 && date.getDate() <= 26,
  },
  {
    id: 'semla',
    label: { en: 'Semla Day', sv: 'Fettisdag' },
    tooltip: { en: 'Happy Semla Day! Time for a semla.', sv: 'Glad fettisdag! Dags för en semla.' },
    matches: isSemlaDay,
  },
  {
    id: 'easter',
    label: { en: 'Easter', sv: 'Påsk' },
    tooltip: { en: 'Happy Easter!', sv: 'Glad påsk!' },
    matches: isEasterSunday,
  },
];

export function getActiveHoliday(date: Date = new Date()): HolidayDefinition | null {
  return HOLIDAYS.find((holiday) => holiday.matches(date)) ?? null;
}

export function getHolidayById(id: string): HolidayDefinition | undefined {
  const normalized = id.toLowerCase().trim();
  return HOLIDAYS.find((holiday) => holiday.id === normalized);
}

export function getNextHoliday(date: Date = new Date()): HolidayDefinition | null {
  for (let offset = 1; offset <= 370; offset += 1) {
    const candidate = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset, 12);
    const match = getActiveHoliday(candidate);
    if (match) return match;
  }
  return null;
}
