/**
 * Notar- und Registerkosten Deutschland (GNotKG, HRegGebV). Annahmen, die der Text jeder Seite nennt:
 * der Notar entwirft die Anmeldung selbst (Höchstgebühr, § 92 Abs. 2 GNotKG), Beglaubigung unter eigenem Entwurf
 * gebührenfrei (Vorbem. 2.4.1 Abs. 2 KV), Post-Pauschale statt Einzelabrechnung (KV 32005), Dokumentenpauschale und
 * Registerabrufe (KV 32001, 32011) nicht enthalten (wenige Euro), Umsatzsteuer nur auf die Notarkosten (KV 32014).
 */
import { DE, r2 } from './params';

const N = DE.notar, R = DE.register;

/** Volle Gebühr (1,0) nach Tabelle B, § 34 Abs. 2 GNotKG. */
export function tabelleB(wert: number): number {
  const t = N.tabelleB;
  let g = t.bis500, unten = 500;
  for (const [bis, schritt, plus] of t.stufen) {
    if (wert <= unten) break;
    const oben = Math.min(wert, bis);
    g += Math.ceil((oben - unten) / schritt) * plus;
    unten = bis;
  }
  if (wert > unten && unten >= 30_000_000) g += Math.ceil((wert - unten) / t.ueber30Mio[0]) * t.ueber30Mio[1];
  return g;
}
/** Gebühr mit Satz, Mindest- und Höchstbetrag, mindestens 15 € (§ 34 Abs. 5), auf Cent gerundet (§ 34 Abs. 4). */
export const gebuehr = (satz: number, wert: number, min = 0, max = Infinity) => r2(Math.min(max, Math.max(min, N.tabelleB.mindest, satz * tabelleB(wert))));
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const post = (summe: number) => r2(Math.min(N.postPauschale.max, summe * N.postPauschale.anteil));
const bereit = (g: number) => r2(g * R.bereitstellungAnteil);

export interface Posten { key: string; betrag: number }
export interface Kosten { notar: Posten[]; notarNetto: number; ust: number; notarBrutto: number; register: Posten[]; registerSumme: number; gesamt: number }
function summe(notar: Posten[], register: Posten[]): Kosten {
  const notarNetto = r2(notar.reduce((s, p) => s + p.betrag, 0));
  const ust = r2(notarNetto * N.ust);
  const registerSumme = r2(register.reduce((s, p) => s + p.betrag, 0));
  return { notar, notarNetto, ust, notarBrutto: r2(notarNetto + ust), register, registerSumme, gesamt: r2(notarNetto + ust + registerSumme) };
}
/** Anmeldung zum Register mit Entwurf des Notars: Entwurf 0,5 (KV 24102), XML 0,2 (KV 22114), Post-Pauschale. */
function anmeldung(wert: number, online: boolean): Posten[] {
  const e = gebuehr(N.anmeldungEntwurf.satz, wert, N.anmeldungEntwurf.min);
  const x = gebuehr(N.xml.satz, wert, 0, N.xml.max);
  const p: Posten[] = [{ key: 'anmeldung', betrag: e }, { key: 'xml', betrag: x }];
  if (online) p.push({ key: 'videoBeglaubigung', betrag: N.video.beglaubigung });
  p.push({ key: 'postAnmeldung', betrag: post(e + x) });
  return p;
}

export interface KapGesEingabe { kapital: number; gesellschafter: number; muster: boolean; sach?: boolean; online?: boolean }
/** Musterprotokoll möglich? (§ 2 Abs. 1a GmbHG: höchstens drei Gesellschafter, ein Geschäftsführer, Bargründung) */
export const musterMoeglich = (gesellschafter: number, sach = false) => gesellschafter >= 1 && gesellschafter <= DE.gmbh.musterMaxGesellschafter && !sach;

/** Gründung einer UG oder GmbH: Notar + Handelsregister. */
export function gruendungKapGes({ kapital, gesellschafter, muster, sach = false, online = false }: KapGesEingabe): Kosten & { wertVertrag: number; wertAnmeldung: number; muster: boolean } {
  const m = muster && musterMoeglich(gesellschafter, sach);
  // § 107 Abs. 1 GNotKG: Mindestwert 30.000 €, nicht beim Musterprotokoll (§ 105 Abs. 6); Höchstwert 10 Mio. €.
  const wertVertrag = m ? kapital : clamp(kapital, N.wertGesellschaftsvertragMin, N.wertGesellschaftsvertragMax);
  // § 105 Abs. 1 Nr. 1, Abs. 6 und § 106 GNotKG.
  const wertAnmeldung = m ? Math.min(kapital, N.wertAnmeldungMax) : clamp(kapital, N.wertAnmeldungMin, N.wertAnmeldungMax);
  const allein = gesellschafter === 1;
  const vertrag = allein ? gebuehr(N.erklaerung.satz, wertVertrag, N.erklaerung.min) : gebuehr(N.vertrag.satz, wertVertrag, N.vertrag.min);
  const notar: Posten[] = [];
  let gruendung = vertrag, wertVerfahren = wertVertrag;
  if (m) notar.push({ key: allein ? 'protokollAllein' : 'protokoll', betrag: vertrag });
  else {
    // Bestellung des Geschäftsführers = Beschluss, eigener Gegenstand (§ 110 Nr. 1), Wert § 108 Abs. 1 i. V. m. § 105 Abs. 4 Nr. 1.
    const wertBeschluss = Math.max(kapital * N.wertSpaeterProzent, N.wertAnmeldungMin);
    wertVerfahren = wertVertrag + wertBeschluss;
    const gesamt20 = gebuehr(N.vertrag.satz, wertVerfahren, N.vertrag.min);
    // Gleicher Satz: Werte zusammengerechnet (§ 35 Abs. 1); verschiedene Sätze: höchstens der höchste Satz aus der Summe (§ 94 Abs. 1).
    gruendung = allein ? Math.min(vertrag + gebuehr(N.vertrag.satz, wertBeschluss, N.vertrag.min), gesamt20) : gesamt20;
    notar.push({ key: allein ? 'satzungAllein' : 'satzung', betrag: gruendung });
    // Gesellschafterliste: Vollzug 0,5 (KV 22110), höchstens 250 € (KV 22113); Wert des Verfahrens (§ 112).
    const liste = gebuehr(N.vollzugListe.satzVoll, wertVerfahren, 0, N.vollzugListe.max);
    notar.push({ key: 'liste', betrag: liste });
    gruendung += liste;
  }
  if (online) { notar.push({ key: 'videoBeurkundung', betrag: N.video.beurkundung }); }
  notar.push({ key: 'postGruendung', betrag: post(gruendung) });
  notar.push(...anmeldung(wertAnmeldung, online));
  const eintrag = sach ? R.gmbhSacheinlage : R.gmbh;
  const register: Posten[] = [{ key: sach ? 'eintragSach' : 'eintragGmbh', betrag: eintrag }, { key: 'bereitstellung', betrag: bereit(eintrag) }];
  return { ...summe(notar, register), wertVertrag, wertAnmeldung, muster: m };
}

/** Eintragung eines Einzelkaufmanns (e.K.): Anmeldung (Wert 30.000 €, § 105 Abs. 3 Nr. 1) + Register 1100. */
export function eintragungEk(online = false): Kosten {
  return summe(anmeldung(N.wertEinzelkaufmann, online), [{ key: 'eintragEk', betrag: R.einzelkaufmann }, { key: 'bereitstellung', betrag: bereit(R.einzelkaufmann) }]);
}
/** Wert der ersten Anmeldung einer GbR, OHG oder Partnerschaft (§ 105 Abs. 3 Nr. 2). */
export const wertPersonengesellschaft = (n: number) => N.wertGbr2 + Math.max(0, n - 2) * N.wertGbrJeWeiterer;
/** Eintragung einer GbR ins Gesellschaftsregister (eGbR) oder einer OHG ins Handelsregister: Register 1101/1102. */
export function eintragungPersGes(gesellschafter: number, online = false): Kosten {
  const n = Math.max(2, gesellschafter);
  const eintrag = R.gesellschaftBis3 + Math.max(0, n - 3) * R.jeWeitererGesellschafter;
  return summe(anmeldung(wertPersonengesellschaft(n), online), [{ key: 'eintragGesellschaft', betrag: eintrag }, { key: 'bereitstellung', betrag: bereit(eintrag) }]);
}

/** Spätere Eintragungen (Seite Handelsregistereintrag). */
export const SPAETER = ['gf', 'prokura', 'adresse', 'ekAenderung', 'ekLoeschung', 'aufloesung'] as const;
export type Spaeter = (typeof SPAETER)[number];
export function spaetereEintragung(art: Spaeter, kapital = DE.gmbh.stammkapitalMin): Kosten {
  const wertKap = Math.max(kapital * N.wertSpaeterProzent, N.wertAnmeldungMin); // § 105 Abs. 4 Nr. 1
  const reg = (key: string, g: number): Posten[] => (g ? [{ key, betrag: g }, { key: 'bereitstellung', betrag: bereit(g) }] : []);
  switch (art) {
    // Abberufung und Bestellung: zwei Tatsachen derselben Anmeldung (2500 + 2501).
    case 'gf': return summe(anmeldung(wertKap, false), [...reg('tatsacheGmbh', R.spaeterGmbh), ...reg('weitereTatsache', R.spaeterGmbhWeitere)]);
    case 'prokura': return summe(anmeldung(wertKap, false), reg('prokura', R.prokura));
    // Anschrift: Wert 5.000 € (§ 105 Abs. 5), Tatsache ohne wirtschaftliche Bedeutung (2502).
    case 'adresse': return summe(anmeldung(N.wertOhneBedeutung, false), reg('ohneBedeutung', R.spaeterOhneBedeutungB));
    case 'ekAenderung': return summe(anmeldung(N.wertEinzelkaufmann, false), reg('tatsacheEk', R.spaeterEk));
    // Erlöschen der Firma: keine Registergebühr (Vorbem. 1 Abs. 4 HRegGebV).
    case 'ekLoeschung': return summe(anmeldung(N.wertEinzelkaufmann, false), []);
    // Auflösung und Liquidator: zwei Tatsachen; die spätere Löschung ist gebührenfrei (Vorbem. 2 Abs. 4).
    case 'aufloesung': return summe(anmeldung(wertKap, false), [...reg('tatsacheGmbh', R.spaeterGmbh), ...reg('weitereTatsache', R.spaeterGmbhWeitere)]);
  }
}
/** Löschung der GmbH nach dem Sperrjahr: nur die Anmeldung (Wert § 105 Abs. 4 Nr. 1), Eintragung gebührenfrei. */
export const loeschungGmbh = (kapital = DE.gmbh.stammkapitalMin) => summe(anmeldung(Math.max(kapital * N.wertSpaeterProzent, N.wertAnmeldungMin), false), []);
