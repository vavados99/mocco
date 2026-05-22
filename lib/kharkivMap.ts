// Kharkiv 9 districts mapping with partner counts + delivery day/fee.
// Slugs match the data-region attributes in /public/maps/kharkiv.svg
// (OSM-derived). All 9 districts have active delivery — Mocco covers
// the entire city.

export interface KharkivDistrict {
  id: string;          // slug used in SVG paths
  label: string;       // Ukrainian name
  partnerCount: number;
  fee: number;
  day: string;
}

export const kharkivDistricts: KharkivDistrict[] = [
  { id: 'shevchenkivskyi',  label: 'Шевченківський',   partnerCount: 2, fee: 0, day: 'пн / ср / пт' },
  { id: 'kyivskyi',         label: 'Київський',        partnerCount: 2, fee: 0, day: 'пн / ср / пт' },
  { id: 'slobidskyi',       label: 'Слобідський',      partnerCount: 1, fee: 0, day: 'пн / ср / пт' },
  { id: 'kholodnohirskyi',  label: 'Холодногірський',  partnerCount: 1, fee: 0, day: 'пн / ср / пт' },
  { id: 'osnovianskyi',     label: "Основ'янський",    partnerCount: 1, fee: 0, day: 'пн / ср / пт' },
  { id: 'nemyshlianskyi',   label: 'Немишлянський',    partnerCount: 1, fee: 0, day: 'пн / ср / пт' },
  { id: 'novobavarskyi',    label: 'Новобаварський',   partnerCount: 1, fee: 0, day: 'пн / ср / пт' },
  { id: 'industrialnyi',    label: 'Індустріальний',   partnerCount: 1, fee: 0, day: 'пн / ср / пт' },
  { id: 'moskovskyi',       label: 'Салтівський',      partnerCount: 1, fee: 0, day: 'пн / ср / пт' },
];

export function getDistrict(id: string): KharkivDistrict | undefined {
  return kharkivDistricts.find((d) => d.id === id);
}
