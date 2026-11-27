/** Page einzelunternehmen-gruenden : Gewerbeanmeldung de la ville + (option) e.K. au registre. */
import { anmeldeGebuehr, eintragungEk, stadtAusIndex, stadt } from '../engine';
import { T, eur, spanne, type L, yesNoOpts, EX } from './_kit';
import { stadtOpts } from './_opts';
import { postenRows, quellenNotar } from './_kosten';
import { pfad } from './_schritte';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet Ihr Einzelunternehmen, mit oder ohne e.K.?', 'What does your sole trader business cost, with or without e.K.?'),
  cta: T(l, 'Kleingewerbe oder Kaufmann?', 'Small trader or merchant?'),
  ensuite: { texte: T(l, 'Melden Sie das Gewerbe am ersten Tag beim Gewerbeamt an; danach binnen eines Monats den Fragebogen ans Finanzamt.', 'Register the trade on day one at the trade office; then send the tax questionnaire within one month.'), lien: [T(l, 'Fahrplan mit Daten →', 'Dated timeline →'), pfad(l, 'selbststaendig-machen', 'self-employment-timeline', 'art=1')] },
  exemple: T(l, 'Beispiel: Gründerin in Köln, ohne Handelsregister', 'Example: founder in Cologne, not on the register'),
  inputs: [
    { id: 'stadt', label: T(l, 'Stadt', 'City'), def: EX.stadt, options: stadtOpts() },
    { id: 'ek', label: T(l, 'Ins Handelsregister als e.K.?', 'Register as e.K. (registered merchant)?'), def: 0, options: yesNoOpts(l) },
  ],
  run: (v) => {
    const s = stadtAusIndex(v.stadt) ?? 'koeln', g = anmeldeGebuehr(s, 'person');
    const ek = v.ek === 1 ? eintragungEk() : null;
    const total: [number, number] | null = g ? [g[0] + (ek?.gesamt ?? 0), g[1] + (ek?.gesamt ?? 0)] : null;
    return {
      head: [T(l, 'Kosten der Gründung', 'Formation costs'), total ? spanne([Math.round(total[0] * 100) / 100, Math.round(total[1] * 100) / 100], l) : ek ? `${eur(ek.gesamt, l, 2)} + ${T(l, 'Gewerbeamt', 'trade office')}` : T(l, 'Gebühr der Stadt erfragen', 'ask the city for its fee')],
      rows: [
        [T(l, `Gewerbeanmeldung ${stadt(s).name}`, `Trade registration ${stadt(s).name}`), spanne(g, l)],
        ...(ek ? [[T(l, 'Notar (mit Umsatzsteuer)', 'Notary (including VAT)'), eur(ek.notarBrutto, l, 2)], [T(l, 'Registergericht', 'Register court'), eur(ek.registerSumme, l, 2)]] as Array<[string, string]> : []),
      ],
      details: ek ? postenRows(ek, l) : undefined,
      note: T(l, 'Ein Stammkapital gibt es nicht: Sie haften mit Ihrem ganzen Vermögen.', 'There is no share capital: you are liable with all your assets.'),
      sources: ek ? quellenNotar(l) : T(l, 'Gebührenseite der Stadt, gelesen am 26.11.2026.', 'City fee page, read 26 Nov 2026.'),
    };
  },
});
