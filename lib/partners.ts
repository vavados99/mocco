// Per-district partner counts for Kharkiv map highlighting
export interface DistrictPartners {
  id: string;
  label: string;
  count: number;
  fee: number;
  day: string;
}

export const districtPartners: DistrictPartners[] = [
  { id: 'kievskij',         label: 'Київський',        count: 2, fee: 0,  day: 'пн / ср / пт' },
  { id: 'shevchenkivskij',  label: 'Шевченківський',   count: 2, fee: 0,  day: 'пн / ср / пт' },
  { id: 'novobavarskij',    label: 'Новобаварський',   count: 1, fee: 0,  day: 'пн / ср / пт' },
  { id: 'holodnogirskij',   label: 'Холодногірський',  count: 1, fee: 0,  day: 'пн / ср / пт' },
  { id: 'osnovjanskij',     label: "Основ'янський",    count: 1, fee: 0,  day: 'пн / ср / пт' },
  { id: 'slobidskij',       label: 'Слобідський',      count: 0, fee: 0,  day: 'пн / ср / пт' },
  { id: 'nemyshlianskij',   label: 'Немишлянський',    count: 1, fee: 0,  day: 'пн / ср / пт' },
  { id: 'industrialnyj',    label: 'Індустріальний',   count: 0, fee: 0,  day: 'пн / ср / пт' },
  { id: 'moskovskyj',       label: 'Московський',      count: 0, fee: 0,  day: 'пн / ср / пт' },
];

export function getPartnerCount(id: string): number {
  return districtPartners.find((d) => d.id === id)?.count ?? 0;
}
