/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber, displayDate } from '../format';
import { chf as chfFmt, spanne as spanneFmt } from '../waehrung';
import { P } from '../engine/params';
export type L = 'de' | 'en';
export const T = <A>(l: L, de: A, en: A) => (l === 'en' ? en : de);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const chf = (x: number, l: L, d = 0) => chfFmt(x, d, l);
export const spanne = (s: [number, number] | null, l: L, w: 'eur' | 'chf' = 'eur') => spanneFmt(s, w, l);
export const pct = (x: number, l: L, d = 1) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const datum = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-GB' : 'de-DE');
const MOIS = { de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
export const moisOptions = (l: L) => MOIS[l].map((m, i) => ({ value: String(i + 1), label: m }));
export const jahrOptions = () => [2026, 2027, 2028].map((j) => ({ value: String(j), label: String(j) }));
export const yesNoOpts = (l: L) => [{ value: '0', label: l === 'en' ? 'No' : 'Nein' }, { value: '1', label: l === 'en' ? 'Yes' : 'Ja' }];
/** Valeurs du personnage d'exemple du site (MASTERFACTORY §9.3). */
export const EX = P.exemple.valeurs;
