/** Gewerbeanzeige (Gebühren der Städte, gelesen auf der Seite der Stadt), IHK-Beitrag, Kaufmann oder Kleingewerbe. */
import { DE, STAEDTE, KAMMERN, r2 } from './params';

export type Stadt = (typeof STAEDTE)[number];
export type Rechtsform = 'person' | 'persges' | 'jp';
type StadtDaten = { name: string; quelle: string; anmeldungPerson?: number | null; anmeldungPersonVon?: number; anmeldungPersonBis?: number; anmeldungOnline?: number; anmeldungJP?: number | null; anmeldungJeGesellschafter?: number; jeVertreter?: number; ummeldung?: number | null; abmeldung?: number | null; zweitschrift?: number };
export const stadt = (s: Stadt) => DE.gewerbe.staedte[s] as StadtDaten;
/** Index des Auswahlfelds (1 = erste Stadt) → Schlüssel. */
export const stadtAusIndex = (i: number): Stadt | undefined => STAEDTE[i - 1];

/** Spanne [von, bis] in Euro oder null, wenn die Stadt für diesen Fall keinen Betrag veröffentlicht (oder wir ihn nicht gelesen haben). */
export type Spanne = [number, number] | null;
export function anmeldeGebuehr(s: Stadt, form: Rechtsform, gesellschafter = 1, vertreter = 1, online = false): Spanne {
  const d = stadt(s);
  if (form === 'person') {
    if (online && d.anmeldungOnline != null) return [d.anmeldungOnline, d.anmeldungOnline];
    if (d.anmeldungPerson != null) return [d.anmeldungPerson, d.anmeldungPerson];
    if (d.anmeldungPersonVon != null) return [d.anmeldungPersonVon, d.anmeldungPersonBis!];
    return null;
  }
  if (form === 'persges') {
    // Personengesellschaft: jeder Gesellschafter zeigt an (je Gesellschafter berechnet, wo die Stadt es so schreibt).
    const je = d.anmeldungJeGesellschafter ?? d.anmeldungPerson;
    if (je != null) return [je * gesellschafter, je * gesellschafter];
    if (d.anmeldungPersonVon != null) return [d.anmeldungPersonVon * gesellschafter, d.anmeldungPersonBis! * gesellschafter];
    return null;
  }
  if (d.anmeldungJP != null) { const x = d.anmeldungJP + Math.max(0, vertreter - 1) * (d.jeVertreter ?? 0); return [x, x]; }
  if (d.anmeldungPersonVon != null && s === 'muenchen') return [d.anmeldungPersonVon, d.anmeldungPersonBis!];
  return null;
}
export const ummeldeGebuehr = (s: Stadt): Spanne => { const x = stadt(s).ummeldung; return x == null ? null : [x, x]; };
export const abmeldeGebuehr = (s: Stadt): Spanne => { const x = stadt(s).abmeldung; return x == null ? null : [x, x]; };

/** Muss die Tätigkeit beim Gewerbeamt angezeigt werden? (§ 14 GewO; freie Berufe § 18 EStG; Urproduktion; Liebhaberei). */
export const TAETIGKEITEN = ['handel', 'dienst', 'handwerk', 'online', 'freiberuf', 'landwirtschaft', 'vermietung', 'hobby'] as const;
export type Taetigkeit = (typeof TAETIGKEITEN)[number];
export const anzeigepflichtig = (t: Taetigkeit) => ['handel', 'dienst', 'handwerk', 'online'].includes(t);

/** Branchen mit Erlaubnis oder Eintragung (GewO §§ 30 ff., HwO Anlage A). */
export const BRANCHEN = ['keine', 'handwerkA', 'makler', 'versicherung', 'finanzanlagen', 'darlehen', 'bewachung', 'versteigerer', 'pfandleiher', 'spiel', 'ueberwacht'] as const;
export type Branche = (typeof BRANCHEN)[number];
export const PARAGRAF: Record<Branche, string> = { keine: '', handwerkA: 'HwO Anlage A', makler: '§ 34c GewO', versicherung: '§ 34d GewO', finanzanlagen: '§ 34f GewO', darlehen: '§ 34i GewO', bewachung: '§ 34a GewO', versteigerer: '§ 34b GewO', pfandleiher: '§ 34 GewO', spiel: '§ 33i GewO', ueberwacht: '§ 38 GewO' };
/** Nachweise und ihre amtlichen Gebühren (JVKostG KV 1130, 1132). */
export function nachweise(b: Branche) {
  const erlaubnis = b !== 'keine' && b !== 'handwerkA' && b !== 'ueberwacht';
  const fz = erlaubnis || b === 'ueberwacht';
  return { erlaubnis, handwerksrolle: b === 'handwerkA', fuehrungszeugnis: fz ? DE.gewerbe.fuehrungszeugnis : 0, gzr: fz ? DE.gewerbe.gewerbezentralregister : 0, summe: fz ? DE.gewerbe.fuehrungszeugnis + DE.gewerbe.gewerbezentralregister : 0 };
}

/** IHK-Beitrag eines Jahres (§ 3 Abs. 3 IHKG + Wirtschaftssatzung der Kammer). `jahr` = Geschäftsjahr seit Eröffnung (1, 2, …). */
export type Kammer = (typeof KAMMERN)[number];
export const kammerAusIndex = (i: number): Kammer | undefined => KAMMERN[i - 1];
export function ihkBeitrag(k: Kammer, gewinn: number, hr: boolean, jahr: number, gruender: boolean) {
  const I = DE.ihk, K = I.kammern[k] as unknown as { name: string; nichtHR: Array<[number | null, number]>; hr: Array<[number | null, number]> | null; hrSpanne?: [number, number]; umlage: number };
  const g = Math.max(0, gewinn);
  if (!hr && g <= I.freiNichtHR) return { grund: 0, umlage: 0, summe: 0, befreit: 'klein' as const, grundSpanne: null as [number, number] | null };
  const gruenderFrei = gruender && !hr && g <= I.gruenderGewinnMax;
  const staffel = hr ? K.hr : K.nichtHR;
  let grund = 0, grundSpanne: [number, number] | null = null;
  if (staffel) grund = (staffel.find(([bis]) => bis == null || g <= bis) ?? staffel[staffel.length - 1])[1];
  else if (K.hrSpanne) { grundSpanne = K.hrSpanne; grund = K.hrSpanne[0]; }
  let umlage = r2(Math.max(0, g - I.freibetragUmlage) * K.umlage);
  let befreit: 'klein' | 'gruender12' | 'gruender34' | null = null;
  if (gruenderFrei && jahr <= 2) { grund = 0; umlage = 0; grundSpanne = null; befreit = 'gruender12'; }
  else if (gruenderFrei && jahr <= 4) { umlage = 0; befreit = 'gruender34'; }
  return { grund, umlage, summe: r2(grund + umlage), befreit, grundSpanne };
}

/** Buchführung und Bilanz: AO § 141 (steuerlich) und HGB § 241a (Einzelkaufmann, zwei Jahre in Folge). */
export function buchfuehrung(umsatz: number, gewinn: number) {
  const ao = umsatz > DE.ao.buchfuehrungUmsatz || gewinn > DE.ao.buchfuehrungGewinn;
  const hgbFrei = umsatz <= DE.hgb.bilanzUmsatz && gewinn <= DE.hgb.bilanzUeberschuss;
  return { aoPflicht: ao, hgbBefreitWennKaufmann: hgbFrei };
}
