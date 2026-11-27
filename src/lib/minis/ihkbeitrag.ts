/** Page nebengewerbe-anmelden : contribution IHK (exonération ≤ 5 200 €, créateurs années 1-4). */
import { ihkBeitrag, kammerAusIndex, anmeldeGebuehr, stadt, STAEDTE, DE, type Stadt } from '../engine';
import { T, eur, spanne, type L, yesNoOpts, EX } from './_kit';
import { kammerOpts } from './_opts';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Kostet mich das Nebengewerbe einen IHK-Beitrag?', 'Will my side business owe a chamber fee?'),
  cta: T(l, 'Gilt mein Nebengewerbe noch als nebenberuflich?', 'Does my side business still count as part-time?'),
  ensuite: { texte: T(l, 'Sie müssen nichts beantragen: das Gewerbeamt informiert die IHK, die sich dann bei Ihnen meldet.', 'You do not need to apply: the trade office informs the chamber, which then contacts you.') },
  exemple: (v) => T(l, `Beispiel: ${eur(v.nebengewinn, l)} Gewinn im Jahr neben dem Job, erstes Jahr, nicht im Handelsregister`, `Example: ${eur(v.nebengewinn, l)} profit a year next to a job, first year, not on the register`),
  inputs: [
    { id: 'nebengewinn', label: T(l, 'Gewinn aus dem Nebengewerbe im Jahr', 'Annual profit from the side business'), def: EX.nebengewinn, unit: '€', max: 10000000 },
    { id: 'kammer', label: T(l, 'Ihre IHK (Industrie- und Handelskammer)', 'Your chamber of commerce (IHK)'), def: 0, choisir: T(l, 'IHK wählen', 'Choose your chamber'), options: kammerOpts() },
    { id: 'jahr', label: T(l, 'Geschäftsjahr seit der Eröffnung', 'Year since opening'), def: 1, options: [1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: n === 5 ? T(l, '5. oder später', '5th or later') : `${n}.` })) },
    { id: 'gruender', label: T(l, 'In den fünf Jahren davor ohne eigenen Betrieb und ohne Beteiligung über 10 %?', 'No own business and no stake over 10% in the five years before?'), def: 1, options: yesNoOpts(l), avance: true },
    { id: 'hr', label: T(l, 'Im Handelsregister eingetragen?', 'On the commercial register?'), def: 0, options: yesNoOpts(l), avance: true },
  ],
  run: (v) => {
    const k = kammerAusIndex(v.kammer) ?? 'koeln';
    const b = ihkBeitrag(k, v.nebengewinn, v.hr === 1, v.jahr, v.gruender === 1);
    // Total « tout compris » de la 1re année (testeurs du 27/11) : seulement si la ville de la chambre a un montant lu.
    const st = (STAEDTE as readonly string[]).includes(k) ? anmeldeGebuehr(k as Stadt, 'person') : null;
    const zusammen: Array<[string, string]> = v.jahr === 1 && st && !b.grundSpanne ? [[T(l, `Im 1. Jahr zusammen mit der Gewerbeanmeldung in ${stadt(k as Stadt).name}`, `Year 1 total with trade registration in ${stadt(k as Stadt).name}`), spanne([st[0] + b.summe, st[1] + b.summe], l)]] : [];
    const grund = b.grundSpanne ? `${eur(b.grundSpanne[0], l)} ${T(l, 'bis', 'to')} ${eur(b.grundSpanne[1], l)}` : eur(b.grund, l);
    return {
      head: [T(l, `IHK-Beitrag im Jahr (${DE.ihk.kammern[k].name})`, `Chamber fee per year (${DE.ihk.kammern[k].name})`), b.grundSpanne ? `${grund} + ${eur(b.umlage, l, 2)}` : eur(b.summe, l, 2)],
      rows: [
        [T(l, 'Grundbeitrag', 'Basic fee'), grund],
        ...(b.befreit === 'gruender12' ? [[T(l, 'Ab dem 3. Jahr (gleicher Gewinn)', 'From year 3 (same profit)'), (() => { const d = ihkBeitrag(k, v.nebengewinn, v.hr === 1, 3, v.gruender === 1); return d.grundSpanne ? `${eur(d.grundSpanne[0], l)} ${T(l, 'bis', 'to')} ${eur(d.grundSpanne[1], l)}` : eur(d.summe, l, 2); })()]] as Array<[string, string]> : []),
        [T(l, `Umlage (Gewinn über ${eur(DE.ihk.freibetragUmlage, l)})`, `Levy (profit above ${eur(DE.ihk.freibetragUmlage, l)})`), eur(b.umlage, l, 2)],
        ...zusammen,
      ],
      alert: b.befreit === 'klein' ? T(l, `Befreit: nicht eingetragen und Gewinn bis ${eur(DE.ihk.freiNichtHR, l)}.`, `Exempt: not registered and profit up to ${eur(DE.ihk.freiNichtHR, l)}.`) : b.befreit === 'gruender12' ? T(l, 'Befreit als Existenzgründer im 1. und 2. Jahr.', 'Exempt as a new founder in years 1 and 2.') : b.befreit === 'gruender34' ? T(l, 'Im 3. und 4. Jahr nur Grundbeitrag, keine Umlage.', 'Years 3 and 4: basic fee only, no levy.') : undefined,
      note: T(l, 'Gerechnet mit dem Gewinn; die IHK nimmt den Gewerbeertrag laut Gewerbesteuermessbescheid. Werte der Wirtschaftssatzung 2026; 2027 wird im Dezember 2026 beschlossen.', 'Computed on profit; the chamber uses the trade income from the trade tax assessment. 2026 budget statute figures; 2027 is adopted in December 2026.'),
      sources: T(l, '§ 3 Abs. 3 IHKG; Wirtschaftssatzung 2026 der gewählten IHK.', 's. 3(3) IHKG; 2026 budget statute of the chosen chamber.'),
    };
  },
});
