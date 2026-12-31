/** Co widać z jakiej odległości: drobiazgi (druty, siatki, włazy) znikają pierwsze, bryły zostają. */
const DROBNE = /^(metal|siatka|panel|napisy|zeliwo|mat|guma|reflektor|swiatlo|krawez|szklo|lustro|przezr)$/, BRYLY = /^(tynk|dachowka|blacha|klinkier|deski|siding|pustak|eternit|lakier|beton|drewnoL|kamienie|kamienieD|c)$/;
const BEZ_CIENIA = /^(napisy|chodnik|krawez|zeliwo|siatka|panel|reflektor|swiatlo|przezr|kabel)$/;
export const widac = (mat: string, d: number) => (mat === 'l' ? d < 70 : d < 125 || !DROBNE.test(mat));
export const rzucaCien = (mat: string, d: number) => !BEZ_CIENIA.test(mat) && (d < 45 || BRYLY.test(mat));
