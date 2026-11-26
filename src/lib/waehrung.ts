/**
 * Deuxième devise du site (CH en francs suisses). La trame n'a qu'une devise (`CURRENCY` de site-config, lue par
 * formatMoney) : contournement propre au site, au format de la langue de la page comme formatMoney.
 */
import { formatMoney, localeDe } from './format';
const cache = new Map<string, Intl.NumberFormat>();
export function chf(value: number, decimals = 0, lang?: string): string {
  const tag = localeDe(lang), k = `${tag}|${decimals}`;
  if (!cache.has(k)) cache.set(k, new Intl.NumberFormat(tag, { style: 'currency', currency: 'CHF', minimumFractionDigits: decimals, maximumFractionDigits: decimals }));
  return cache.get(k)!.format(value);
}
/** Spanne « 22 € bis 112 € » (« €22 to €112 »), ein Betrag, wenn beide gleich sind, „nicht veröffentlicht“ bei null. */
export function spanne(s: [number, number] | null, w: 'eur' | 'chf' = 'eur', lang?: string, d = 0): string {
  const en = (lang ?? 'de').startsWith('en');
  if (!s) return en ? 'no published fee' : 'kein veröffentlichter Betrag';
  const f = (x: number) => (w === 'chf' ? chf(x, d, lang) : formatMoney(x, d, lang));
  return s[0] === s[1] ? f(s[0]) : `${f(s[0])} ${en ? 'to' : 'bis'} ${f(s[1])}`;
}
