/** Stammkapital, Mindesteinzahlung (DE, AT, CH), UG-Rücklage, Wahl der Rechtsform, Sperrfristen der Liquidation. */
import { DE, AT, CH, r2 } from './params';

export type Land = 'de' | 'at' | 'ch';
export const LAENDER: Land[] = ['de', 'at', 'ch'];
export const landAusIndex = (i: number): Land => LAENDER[Math.max(0, i - 1)] ?? 'de';
/** Mindestkapital der GmbH je Land (CH in CHF). */
export const mindestkapital = (l: Land) => (l === 'de' ? DE.gmbh.stammkapitalMin : l === 'at' ? AT.gmbh.stammkapitalMin : CH.gmbh.stammkapitalMin);

/**
 * Mindesteinzahlung vor der Anmeldung, Bargründung, Anteile gleich verteilt.
 * DE § 7 Abs. 2 GmbHG: je Anteil ¼, insgesamt mindestens die Hälfte des Mindestkapitals (12.500 €).
 * AT § 10 Abs. 1 GmbHG: je Einlage ¼, mindestens 70 €; insgesamt mindestens 5.000 € in bar.
 * CH Art. 777c OR: volle Liberierung.
 */
export function mindestEinzahlung(l: Land, kapital: number, gesellschafter: number) {
  const n = Math.max(1, Math.round(gesellschafter));
  const anteil = kapital / n;
  if (l === 'ch') return { gesamt: kapital, jeAnteil: anteil, zulaessig: kapital >= CH.gmbh.stammkapitalMin, aufstockung: 0 };
  if (l === 'de') {
    const viertel = (kapital * DE.gmbh.einzahlungAnteil);
    const gesamt = Math.max(viertel, Math.min(kapital, DE.gmbh.einzahlungGesamtMin));
    return { gesamt: r2(gesamt), jeAnteil: r2(gesamt / n), zulaessig: kapital >= DE.gmbh.stammkapitalMin, aufstockung: r2(gesamt - viertel) };
  }
  const je = Math.max(anteil * AT.gmbh.einzahlungAnteil, Math.min(anteil, AT.gmbh.einlageMin));
  const gesamt = Math.max(je * n, Math.min(kapital, AT.gmbh.barMin));
  return { gesamt: r2(gesamt), jeAnteil: r2(gesamt / n), zulaessig: kapital >= AT.gmbh.stammkapitalMin && anteil >= AT.gmbh.einlageMin, aufstockung: r2(gesamt - je * n) };
}

/** UG: ein Viertel des um den Verlustvortrag geminderten Jahresüberschusses in die Rücklage (§ 5a Abs. 3 GmbHG), Jahr für Jahr. */
export function ugRuecklage(startkapital: number, jahresueberschuss: number, maxJahre = 40) {
  const ziel = DE.gmbh.stammkapitalMin;
  const jahre: Array<{ jahr: number; zufuehrung: number; ruecklage: number; summe: number }> = [];
  let ruecklage = 0;
  if (jahresueberschuss <= 0 || startkapital >= ziel) return { jahre, jahreBisZiel: startkapital >= ziel ? 0 : null, fehlt: Math.max(0, ziel - startkapital) };
  for (let j = 1; j <= maxJahre; j++) {
    const z = r2(jahresueberschuss * DE.gmbh.ugRuecklageAnteil);
    ruecklage = r2(ruecklage + z);
    jahre.push({ jahr: j, zufuehrung: z, ruecklage, summe: r2(startkapital + ruecklage) });
    if (startkapital + ruecklage >= ziel) return { jahre, jahreBisZiel: j, fehlt: 0 };
  }
  return { jahre, jahreBisZiel: null, fehlt: r2(ziel - startkapital - ruecklage) };
}

/** Rechtsform-Wegweiser Deutschland (keine Kosten: die stehen auf den Kostenseiten). */
export type Form = 'eu' | 'ek' | 'gbr' | 'ohg' | 'ug' | 'gmbh';
export function rechtsform(gruender: number, haftungBeschraenkt: boolean, kapitalVerfuegbar: number, kaufmaennisch: boolean): Form {
  if (haftungBeschraenkt) return kapitalVerfuegbar >= DE.gmbh.einzahlungGesamtMin ? 'gmbh' : 'ug';
  if (gruender <= 1) return kaufmaennisch ? 'ek' : 'eu';
  return kaufmaennisch ? 'ohg' : 'gbr';
}

/** Sperrfrist der Liquidation: frühester Tag der Verteilung (ISO), gerechnet ab dem Tag der Veröffentlichung. */
export function sperrfrist(l: Land, veroeffentlichtIso: string, revisionsBestaetigung = false) {
  const monate = l === 'de' ? DE.gmbh.sperrjahrMonate : l === 'at' ? AT.gmbh.liquidationSperreMonate : revisionsBestaetigung ? CH.liquidation.sperreMitBestaetigungMonate : CH.liquidation.sperreMonate;
  return { monate, ab: plusMonate(veroeffentlichtIso, monate) };
}
/** Datum + n Monate (Fristende nach § 188 Abs. 2 BGB analog: gleicher Kalendertag, sonst Monatsletzter); Rückgabe: Folgetag. */
export function plusMonate(iso: string, n: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const zielM = m - 1 + n, zy = y + Math.floor(zielM / 12), zm = ((zielM % 12) + 12) % 12;
  const letzter = new Date(Date.UTC(zy, zm + 1, 0)).getUTCDate();
  const ende = new Date(Date.UTC(zy, zm, Math.min(d, letzter)));
  ende.setUTCDate(ende.getUTCDate() + 1);
  return ende.toISOString().slice(0, 10);
}
export function plusTage(iso: string, n: number): string { const d = new Date(`${iso}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
/** Letzter Tag einer Monatsfrist ab einem Ereignis (§§ 187 Abs. 1, 188 Abs. 2 BGB): gleicher Kalendertag des Folgemonats. */
export function fristEnde(iso: string, monate: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const zielM = m - 1 + monate, zy = y + Math.floor(zielM / 12), zm = ((zielM % 12) + 12) % 12;
  const letzter = new Date(Date.UTC(zy, zm + 1, 0)).getUTCDate();
  return new Date(Date.UTC(zy, zm, Math.min(d, letzter))).toISOString().slice(0, 10);
}
export const isoAus = (jahr: number, monat: number, tag = 1) => `${jahr}-${String(monat).padStart(2, '0')}-${String(tag).padStart(2, '0')}`;
