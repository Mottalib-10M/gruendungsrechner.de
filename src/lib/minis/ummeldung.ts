/** Page gewerbe-ummelden : Ummeldung, Abmeldung + Anmeldung ou nouvelle déclaration, et coût selon la ville. */
import { ummeldeGebuehr, anmeldeGebuehr, abmeldeGebuehr, stadtAusIndex, stadt } from '../engine';
import { T, spanne, type L, EX } from './_kit';
import { stadtOpts } from './_opts';
import type { MiniSpec } from '../mini-types';
type F = 'um' | 'abAn' | 'neu';
const FAELLE: Array<{ de: string; en: string; f: F }> = [
  { de: 'Umzug innerhalb derselben Gemeinde', en: 'Moving within the same municipality', f: 'um' },
  { de: 'Umzug in eine andere Gemeinde', en: 'Moving to another municipality', f: 'abAn' },
  { de: 'Neue oder geänderte Tätigkeit', en: 'New or changed activity', f: 'um' },
  { de: 'Neuer Firmenname (eingetragene Firma)', en: 'New registered business name', f: 'um' },
  { de: 'Wechsel der Rechtsform (z. B. Einzelunternehmen zu GmbH)', en: 'Change of legal form (e.g. sole trader to GmbH)', f: 'neu' },
  { de: 'Neuer Geschäftsführer der GmbH', en: 'New managing director of the GmbH', f: 'um' },
];
export default (l: L): MiniSpec => ({
  title: T(l, 'Ummelden, abmelden oder neu anmelden?', 'Change, close or register anew?'),
  cta: T(l, 'Gewerbe abmelden', 'Deregister a trade'),
  ensuite: { texte: T(l, 'Geben Sie das Formular beim Gewerbeamt ab, gleichzeitig mit der Änderung.', 'Hand in the form at the trade office at the same time as the change.') },
  exemple: T(l, 'Beispiel: Umzug innerhalb von Köln', 'Example: moving within Cologne'),
  inputs: [
    { id: 'fall', label: T(l, 'Was ändert sich?', 'What changes?'), def: 1, options: FAELLE.map((x, i) => ({ value: String(i + 1), label: T(l, x.de, x.en) })) },
    { id: 'stadt', label: T(l, 'Stadt (bei Umzug: die neue)', 'City (when moving: the new one)'), def: EX.stadt, options: stadtOpts() },
  ],
  run: (v) => {
    const fall = FAELLE[v.fall - 1] ?? FAELLE[0], s = stadtAusIndex(v.stadt) ?? 'koeln', d = stadt(s);
    const head = fall.f === 'um' ? T(l, 'Ummeldung (GewA 2)', 'Change notice (form GewA 2)') : fall.f === 'abAn' ? T(l, 'Abmeldung + Anmeldung', 'Close + register again') : T(l, 'Neue Anmeldung (GewA 1)', 'New registration (form GewA 1)');
    const kosten = fall.f === 'um' ? ummeldeGebuehr(s) : anmeldeGebuehr(s, fall.f === 'neu' ? 'jp' : 'person');
    const rows: Array<[string, string]> = [[T(l, `Gebühr in ${d.name}`, `Fee in ${d.name}`), spanne(kosten, l)]];
    if (fall.f === 'abAn') rows.push([T(l, 'Abmeldung bei der alten Gemeinde', 'Deregistration with the old municipality'), T(l, 'Gebühr dort erfragen', 'ask there for the fee')]);
    if (fall.f === 'neu') rows.push([T(l, `Abmeldung des alten Betriebs in ${d.name}`, `Closing the old business in ${d.name}`), spanne(abmeldeGebuehr(s), l)]);
    // Étape suivante par issue (§ 14 Abs. 1 GewO, GewAnzV) : même délai, démarche différente.
    const ensuite = { texte: fall.f === 'um'
      ? T(l, `Geben Sie die Ummeldung (GewA 2) beim Gewerbeamt ${d.name} ab, gleichzeitig mit der Änderung.`, `Hand in the change notice (GewA 2) at the ${d.name} trade office, at the same time as the change.`)
      : fall.f === 'abAn'
        ? T(l, `Melden Sie bei der alten Gemeinde ab (GewA 3) und beim Gewerbeamt ${d.name} an (GewA 1), gleichzeitig mit dem Umzug.`, `Deregister with the old municipality (GewA 3) and register at the ${d.name} trade office (GewA 1), at the same time as the move.`)
        : T(l, `Melden Sie das Einzelunternehmen ab (GewA 3); die Gesellschaft meldet ihr Gewerbe beim Gewerbeamt ${d.name} neu an (GewA 1).`, `Deregister the sole business (GewA 3); the company registers its own trade at the ${d.name} trade office (GewA 1).`) };
    return {
      verdict: true,
      reponse: head,
      ensuite,
      head: rows[0],
      rows: rows.slice(1),
      alert: fall.f === 'neu' ? T(l, 'Eine neue Rechtsform ist ein neuer Gewerbetreibender: der alte meldet ab (GewA 3), die Gesellschaft meldet an (GewA 1).', 'A new legal form is a new trader: the old one deregisters (GewA 3), the company registers (GewA 1).') : undefined,
      note: T(l, 'Fällig gleichzeitig mit der Änderung.', 'Due at the same time as the change.'),
      sources: T(l, '§ 14 Abs. 1 Satz 2 GewO; Gewerbeanzeigeverordnung (Vordrucke GewA 1 bis 3); Gebührenseite der Stadt, gelesen am 26.11.2026.', 's. 14(1) GewO; Trade Notification Ordinance (forms GewA 1 to 3); city fee page, read 26 Nov 2026.'),
    };
  },
});
