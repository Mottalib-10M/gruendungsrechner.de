/** Österreich (Firmenbuch, NeuFöG, Mindest-KöSt) und Schweiz (Handelsregister, Notar je Kanton, Emissionsabgabe). */
import { AT, CH, KANTONE, r2 } from './params';

/** GmbH oder FlexCo in Österreich: Gerichtsgebühren Firmenbuch (GGG TP 10). Notar: kein amtlicher Pauschaltarif gelesen. */
export function atGmbh(e: { neufoeg: boolean; elektronisch: boolean }) {
  const F = AT.firmenbuch;
  // NeuFöG § 1 Z 3 + GGG TP 10 Anm. 8 (gelesen 26.11.2026): Eintragungsgebühren der Neugründung „samt der damit im
  // Zusammenhang stehenden Eingabengebühren“ werden nicht erhoben.
  const voll = F.eintragungGmbh + F.eingabeGmbh + (e.elektronisch ? 0 : F.papierZuschlag);
  const eintragung = e.neufoeg ? 0 : F.eintragungGmbh;
  const eingabe = e.neufoeg ? 0 : voll - F.eintragungGmbh;
  return { eintragung, eingabe, firmenbuch: eintragung + eingabe, ersparnisNeufoeg: e.neufoeg ? voll : 0, mindestKoestJahr: AT.mindestKoest.jahr, mindestKoestQuartal: AT.mindestKoest.quartal };
}
/** Einzelunternehmen, OG oder KG ins Firmenbuch; GesbR: keine Eintragung (nicht eintragungsfähig). */
export type AtForm = 'gesbr' | 'og' | 'einzel';
export function atEintragung(form: AtForm, elektronisch = true) {
  const F = AT.firmenbuch, zuschlag = elektronisch ? 0 : F.papierZuschlag;
  if (form === 'gesbr') return { eintragung: 0, eingabe: 0, summe: 0 };
  if (form === 'og') return { eintragung: F.eintragungOgKg, eingabe: F.eingabeOgKg + zuschlag, summe: F.eintragungOgKg + F.eingabeOgKg + zuschlag };
  return { eintragung: F.eintragungEinzel, eingabe: F.eingabeEinzel + zuschlag, summe: F.eintragungEinzel + F.eingabeEinzel + zuschlag };
}

/** Schweiz: Gründung GmbH oder AG im Kanton. Spanne [min, max] in CHF; null, wenn der Tarif für diesen Fall nicht gelesen ist. */
export type Kanton = (typeof KANTONE)[number];
export const kantonAusIndex = (i: number): Kanton | undefined => KANTONE[i - 1];
export function notarCh(k: Kanton, kapital: number): [number, number] | null {
  const N = CH.notar;
  if (k === 'zh') { const x = Math.min(N.zh.max, Math.max(N.zh.min, kapital * N.zh.promille)); return [r2(x), r2(x)]; }
  if (k === 'zg') { const x = Math.min(N.zg.max, Math.max(N.zg.min, kapital * N.zg.promille)); return [r2(x), r2(x)]; }
  if (k === 'be') return kapital <= N.be.bis ? [N.be.min, N.be.max] : null;
  // Basel-Stadt: unter 100.000 Spanne; ab 100.000 fester Betrag plus 0,24 % des Mehrbetrags, höchstens 50.000.
  if (kapital < 100000) return [N.bs.unter100k[0], N.bs.unter100k[1]];
  const x = Math.min(N.bs.deckel, N.bs.bei100k + (kapital - 100000) * N.bs.zuschlag);
  return [r2(x), r2(x)];
}
export type ChForm = 'gmbh' | 'ag';
export function chGruendung(form: ChForm, kapital: number, k: Kanton) {
  const min = form === 'gmbh' ? CH.gmbh.stammkapitalMin : CH.ag.aktienkapitalMin;
  const notar = notarCh(k, kapital);
  const hr = CH.hr.gmbhAg;
  const emission = r2(Math.max(0, kapital - CH.emission.freibetrag) * CH.emission.satz);
  const einzahlung = form === 'gmbh' ? kapital : Math.max(kapital * CH.ag.liberierungAnteil, Math.min(kapital, CH.ag.liberierungMin));
  return { zulaessig: kapital >= min, min, notar, hr, emission, einzahlung: r2(einzahlung), summe: notar ? [r2(notar[0] + hr + emission), r2(notar[1] + hr + emission)] as [number, number] : null };
}
/** Einzelfirma: Eintragungspflicht ab 100.000 CHF Umsatzerlös (Art. 931 OR), MWST-Pflicht ab 100.000 CHF (Art. 10 MWSTG). */
export function einzelfirma(umsatz: number, freierBeruf: boolean) {
  const pflicht = !freierBeruf && umsatz >= CH.einzelHrPflichtUmsatz;
  return { hrPflicht: pflicht, hrGebuehr: CH.hr.einzel, mwstPflicht: umsatz >= CH.mwstGrenze, ahvSatz: CH.ahvSatz };
}
