/** Page gewerbeschein-beantragen : autorisation, Handwerksrolle, pièces et leur coût. */
import { nachweise, BRANCHEN, PARAGRAF } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const LIB: Record<string, [string, string]> = {
  keine: ['Beratung, Online-Handel, Agentur (ohne Erlaubnis)', 'Consulting, online trade, agency (no permit)'], handwerkA: ['Zulassungspflichtiges Handwerk (z. B. Elektriker, Friseur)', 'Licensed craft (e.g. electrician, hairdresser)'],
  makler: ['Immobilienmakler, Bauträger, Verwalter', 'Estate agent, developer, property manager'], versicherung: ['Versicherungsvermittler', 'Insurance intermediary'], finanzanlagen: ['Finanzanlagenvermittler', 'Investment intermediary'],
  darlehen: ['Immobiliardarlehensvermittler', 'Mortgage broker'], bewachung: ['Bewachung, Sicherheitsdienst', 'Security services'], versteigerer: ['Versteigerer', 'Auctioneer'], pfandleiher: ['Pfandleiher', 'Pawnbroker'],
  spiel: ['Spielhalle', 'Amusement arcade'], ueberwacht: ['Überwachungsbedürftiges Gewerbe (z. B. Gebrauchtwaren, Schlüsseldienst)', 'Supervised trade (e.g. second-hand goods, locksmith)'],
};
export default (l: L): MiniSpec => ({
  title: T(l, 'Braucht Ihr Gewerbe eine Erlaubnis?', 'Does your trade need a permit?'),
  cta: T(l, 'Gebühr der Anmeldung in Ihrer Stadt', 'Registration fee in your city'),
  exemple: T(l, 'Beispiel: Online-Beratung', 'Example: online consulting'),
  inputs: [{ id: 'branche', label: T(l, 'Ihre Branche', 'Your line of business'), def: 1, options: BRANCHEN.map((b, i) => ({ value: String(i + 1), label: T(l, ...LIB[b]) })) }],
  run: (v) => {
    const b = BRANCHEN[v.branche - 1] ?? 'keine', n = nachweise(b);
    const head = n.erlaubnis ? T(l, `Erlaubnis nötig (${PARAGRAF[b]})`, `Permit required (${PARAGRAF[b]})`) : n.handwerksrolle ? T(l, 'Eintrag in die Handwerksrolle', 'Crafts register entry') : b === 'ueberwacht' ? T(l, 'Keine Erlaubnis, aber Prüfung', 'No permit, but a check') : T(l, 'Keine Erlaubnis nötig', 'No permit needed');
    return {
      verdict: true,
      head: [T(l, 'Ihr Gewerbe', 'Your trade'), head],
      rows: [
        [T(l, 'Führungszeugnis (Belegart O)', 'Certificate of good conduct'), n.fuehrungszeugnis ? eur(n.fuehrungszeugnis, l) : T(l, 'nicht nötig', 'not needed')],
        [T(l, 'Auskunft Gewerbezentralregister', 'Central trade register extract'), n.gzr ? eur(n.gzr, l) : T(l, 'nicht nötig', 'not needed')],
        [T(l, 'Nachweise zusammen', 'Documents in total'), eur(n.summe, l)],
      ],
      alert: n.erlaubnis ? T(l, 'Die Erlaubnis kommt vor dem Start; die Gebühr dafür setzt das Land fest und steht nicht in diesem Rechner.', 'The permit comes before you start; its fee is set by the state and is not in this calculator.') : n.handwerksrolle ? T(l, 'Meisterbrief oder gleichwertige Qualifikation nötig; zuständig ist die Handwerkskammer.', 'You need a master craftsman certificate or equivalent; the chamber of crafts is responsible.') : undefined,
      sources: T(l, 'GewO §§ 30 bis 38; HwO Anlage A; JVKostG Kostenverzeichnis Nr. 1130 und 1132.', 'GewO ss. 30 to 38; HwO Annex A; JVKostG schedule nos. 1130 and 1132.'),
    };
  },
});
