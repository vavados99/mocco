export const KHARKIV_REGION_CITIES = [
  'Харків',
  'Чугуїв',
  'Дергачі',
  'Пісочин',
  'Безлюдівка',
  'Малинівка',
  'Мерефа',
  'Циркуни',
  'Високий',
  'Слобожанське',
  'Куряжанка',
  'Південне',
];

export function isWorkingDay(date: Date) {
  const d = date.getDay();
  return d >= 1 && d <= 5;
}

export function isDeliveryDay(date: Date) {
  const d = date.getDay();
  return d === 1 || d === 3 || d === 5; // Mon/Wed/Fri
}

export function nextDeliveryDay(from: Date = new Date()): Date {
  const d = new Date(from);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1); // earliest tomorrow
  while (!isDeliveryDay(d)) d.setDate(d.getDate() + 1);
  return d;
}

export function nextPickupDay(from: Date = new Date()): Date {
  const d = new Date(from);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  while (!isWorkingDay(d)) d.setDate(d.getDate() + 1);
  return d;
}
