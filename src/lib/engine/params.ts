/** Werte DE, AT, CH, einmal aus `data/params-2026.json` gelesen (RECETTE §4). 2027: unverändert (siehe `_2027`). */
import raw from '../../data/params-2026.json';
export const P = raw;
export type Params = typeof raw;
export type SourceKey = keyof typeof raw.sources;
export const DE = raw.de, AT = raw.at, CH = raw.ch;
export const r2 = (x: number) => Math.round(x * 100 + Number.EPSILON * 100) / 100;
/** Städte mit gelesener Gebührenseite, in fester Reihenfolge (Wert des Auswahlfelds = Index + 1). */
export const STAEDTE = Object.keys(raw.de.gewerbe.staedte) as Array<keyof typeof raw.de.gewerbe.staedte>;
export const KAMMERN = Object.keys(raw.de.ihk.kammern) as Array<keyof typeof raw.de.ihk.kammern>;
export const KANTONE = Object.keys(raw.ch.notar) as Array<keyof typeof raw.ch.notar>;
