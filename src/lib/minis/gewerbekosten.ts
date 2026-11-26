/** Page kosten-gewerbeanmeldung : montant de la ville, selon la forme (seules les villes dont la page a été lue). */
import { anmeldeGebuehr, stadtAusIndex, stadt, P } from '../engine';
import { T, spanne, type L, EX } from './_kit';
import { stadtOpts } from './_opts';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet die Gewerbeanmeldung in Ihrer Stadt?', 'What does trade registration cost in your city?'),
  cta: T(l, 'Muss ich überhaupt anmelden?', 'Do I need to register at all?'),
  exemple: T(l, 'Beispiel: Anmeldung in Köln', 'Example: registering in Cologne'),
  inputs: [
    { id: 'stadt', label: T(l, 'Stadt', 'City'), def: EX.stadt, options: stadtOpts() },
    { id: 'form', label: T(l, 'Wer meldet an?', 'Who registers?'), def: 0, choisir: T(l, 'Wer meldet an?', 'Who registers?'), options: [{ value: '1', label: T(l, 'Ich allein (Einzelunternehmen)', 'Me alone (sole trader)') }, { value: '2', label: T(l, 'Personengesellschaft (GbR, OHG)', 'Partnership (GbR, OHG)') }, { value: '3', label: T(l, 'UG oder GmbH', 'UG or GmbH') }] },
    { id: 'gesellschafter', label: T(l, 'Gesellschafter der Personengesellschaft', 'Partners in the partnership'), def: 2, max: 50, showIf: (v) => v.form === 2 },
    { id: 'vertreter', label: T(l, 'Geschäftsführer der UG oder GmbH', 'Managing directors of the UG or GmbH'), def: 1, max: 20, showIf: (v) => v.form === 3 },
    { id: 'online', label: T(l, 'Online anmelden?', 'Register online?'), def: 0, options: [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }], avance: true },
  ],
  run: (v) => {
    const s = stadtAusIndex(v.stadt) ?? 'koeln', d = stadt(s);
    const form = v.form === 2 ? 'persges' : v.form === 3 ? 'jp' : 'person';
    const g = anmeldeGebuehr(s, form, Math.max(2, v.gesellschafter), Math.max(1, v.vertreter), v.online === 1);
    const src = P.sources[d.quelle as keyof typeof P.sources];
    return {
      head: [T(l, `Gewerbeanmeldung in ${d.name}`, `Trade registration in ${d.name}`), spanne(g, l)],
      rows: [
        [T(l, 'Quelle', 'Source'), src.label[l]],
        [T(l, 'Gelesen am', 'Read on'), l === 'en' ? '26 November 2026' : '26. November 2026'],
      ],
      alert: g ? undefined : T(l, `${d.name} veröffentlicht für diesen Fall keinen Betrag auf der gelesenen Seite. Fragen Sie das Gewerbeamt vorher.`, `${d.name} publishes no amount for this case on the page we read. Ask the trade office beforehand.`),
      note: T(l, 'Gebühren der Stadt, ohne Führungszeugnis und Erlaubnis. Weitere Städte nehmen wir erst auf, wenn wir ihre Gebührenseite gelesen haben.', 'City fee only, without certificate of good conduct or permit. We add other cities only once we have read their fee page.'),
      sources: T(l, `${src.label.de}: ${src.url}`, `${src.label.en}: ${src.url}`),
    };
  },
});
