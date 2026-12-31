import type { Pt } from '../osm/projection';
import type { Kind } from './surfaces';

/** Elementy spoza OSM, odczytane z ortofotomapy Geoportalu i zdjęć Mapillary (public/data/detale.json). */
export interface Detale {
  nawierzchnie: { typ: Kind; obrys?: Pt[]; linia?: Pt[]; szer?: number; czerwona?: boolean }[];
  /** Wzdłuż Niedzielskich (strona, od–do po y), wzdłuż dowolnej drogi (droga, od–do w metrach, ujemne = od końca) albo łuk narożnika [a, punkt kontrolny, b]. */
  chodniki: { strona?: 'wschod' | 'zachod'; droga?: string; luk?: [Pt, Pt, Pt]; bok?: 1 | -1; od?: number; do?: number; /** szerokość zatoki między jezdnią a chodnikiem */ odsun?: number; szer: number; obnizenia: [number, number][]; czerwone: [number, number][] }[];
  /** Zaokrąglone narożniki skrzyżowań: asfalt między łukiem a środkiem. */
  narozniki: { luk: [Pt, Pt, Pt]; srodek: Pt }[];
  oznakowanie: ({ typ: 'przejscie'; x: number; y: number; czerwone: boolean } | { typ: 'linia'; od: number; do: number; odsuniecie: number; szer: number; kreska?: number[] } | { typ: 'zygzak'; od: number; do: number } | { typ: 'pasy'; p: Pt; kat: number; szer: number } | { typ: 'odcinek'; linia: Pt[]; szer: number; kreska?: number[] } | { typ: 'wzdluz'; droga: string; od: number; do: number; odsuniecie: number; szer: number; kreska?: number[] })[];
  sygnalizacja: Sygnalizacja; kapliczka: Pt; wiaty: { p: Pt; kat: number; dl: number }[];
  banery: { a: Pt; b: Pt; h0: number; h1: number; t: string[]; bg: string; fg: string }[];
  kontenery: { p: Pt; kat: number; kolor: string; dl: number }[];
  budynki: { id: string; obrys: Pt[]; zastepuje?: string }[];
  zywoploty: { linia: Pt[]; h: number; w: number; gest?: number; typ?: 'tuja' | 'bordo' | 'lisc' | /** osobne stożki obok siebie */ 'tuje' | /** luźne krzewy */ 'krzaki'; rzad?: number }[];
  ploty: { linia: Pt[]; typ: 'panel' | 'sztachety' | 'klinkier' | 'siatka' | 'zolty' | 'beton' | 'lamele' | 'gabion' | /** pionowe pręty */ 'prety' | /** siatka zasłonięta matą */ 'mata'; h: number; kolor?: string; slupek?: Slupek }[];
  bramy: { a: Pt; b: Pt; h: number; kolor: string; typ?: Detale['ploty'][number]['typ']; slupek?: Slupek; /** brama przesuwna odsunięta, 0–1 */ otwarta?: number }[];
  slupy: { p: Pt; h: number; typ: 'A' | 'drewno' | 'beton' | 'trafo' | /** koniec przewodu na słupie z sąsiedniej komórki */ 'duch'; lampa?: number }[];
  przewody: number[][];
  znaki: { p: Pt; kod: string; patrzy: number }[];
  drzewa: { p: Pt; typ: 'lisc' | 'swierk' | 'tuja' | 'krzew' | 'bordo'; h: number; r?: number }[];
  auta: { p: Pt; kat: number; kolor: string; typ?: 'hatch' | 'suv' | 'kombi' | 'van' }[];
  kosze: { p: Pt; kolor: string; typ: 'kubel' | 'kontener' }[];
  studzienki: Pt[]; lasy: Pt[][];
  /** [słup, x, y, wysokość] */ przylacza: [number, number, number, number][];
}
/** Słupki murowane: cegła, biały tynk, szary tynk, kamień polny, jasne bloczki łupane. */
export type Slupek = 'cegla' | 'bialy' | 'szary' | 'kamien' | 'bloczek' | /** jasna cegła */ 'jasna' | 'zolta' | /** szare bloczki */ 'grafit' | /** różowy tynk */ 'roz' | /** cienki stalowy słupek bez murku */ 'stal';
export type Grupa = 'A' | 'B';
/** Kierunki „patrzy”: 0 = północ. Grupa A = droga 2012K, B = Niedzielskich i 2039K. Piesi mają zielone razem z ruchem równoległym. */
export interface Sygnalizacja {
  brama: { a: Pt; b: Pt; h: number; glowice: { t: number; patrzy: number; grupa: Grupa }[] };
  maszty: { p: Pt; auto?: { patrzy: number; grupa: Grupa; /** długość wysięgnika nad jezdnią */ ramie?: number }; piesi?: { patrzy: number; grupa: Grupa }; znaki?: { kod: string; patrzy: number }[] }[];
}
type Os = [number, number, number];
export interface DetaleRaw extends Omit<Detale, 'zywoploty' | 'ploty'> {
  zywoploty: (Omit<Detale['zywoploty'][number], 'linia'> & { linia?: Pt[]; os?: Os })[];
  ploty: (Omit<Detale['ploty'][number], 'linia'> & { linia?: Pt[]; os?: Os })[];
  nawierzchnie: (Detale['nawierzchnie'][number] & { os?: Os })[];
}
/** Zamienia zapis „od osi drogi” na współrzędne. */
export function resolveDetale(d: DetaleRaw, line: (os: Os) => Pt[]): Detale {
  const f = <T extends { linia?: Pt[]; os?: Os }>(e: T) => ({ ...e, linia: e.linia ?? line(e.os!) });
  return { ...d, zywoploty: d.zywoploty.map(f), ploty: d.ploty.map(f), nawierzchnie: d.nawierzchnie.map((e) => (e.os ? { ...e, linia: line(e.os) } : e)) };
}
