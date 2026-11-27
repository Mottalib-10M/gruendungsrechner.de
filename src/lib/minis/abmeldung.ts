/** Page gewerbe-abmelden : date d'arrêt → Abmeldung et dernières obligations datées, coût selon la ville. */
import { abmeldeGebuehr, stadtAusIndex, stadt, isoAus } from '../engine';
import { T, spanne, datum, moisOptions, jahrOptions, type L, EX } from './_kit';
import { stadtOpts } from './_opts';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Gewerbe aufgeben: was bis wann?', 'Closing your trade: what, by when?'),
  cta: T(l, 'Ummelden statt abmelden?', 'Change instead of close?'),
  ensuite: { texte: T(l, 'Melden Sie das Gewerbe beim Gewerbeamt Ihrer Gemeinde ab (Formular GewA 3), gleichzeitig mit der Aufgabe.', 'Deregister the trade at your municipality’s trade office (form GewA 3) at the same time as you stop.') },
  exemple: T(l, 'Beispiel: Aufgabe am 1. des Monats in Köln', 'Example: closing on the 1st of the month in Cologne'),
  inputs: [
    { id: 'tag', label: T(l, 'Letzter Tag der Tätigkeit', 'Last day of trading'), def: 30, max: 31 },
    { id: 'monat', label: T(l, 'Monat', 'Month'), def: 6, options: moisOptions(l) },
    { id: 'jahr', label: T(l, 'Jahr', 'Year'), def: EX.startJahr, options: jahrOptions() },
    { id: 'stadt', label: T(l, 'Stadt', 'City'), def: EX.stadt, options: stadtOpts() },
  ],
  run: (v) => {
    const letzter = new Date(Date.UTC(v.jahr, v.monat, 0)).getUTCDate();
    const iso = isoAus(v.jahr, v.monat, Math.min(Math.max(1, v.tag), letzter)), s = stadtAusIndex(v.stadt) ?? 'koeln';
    return {
      head: [T(l, 'Abmeldung beim Gewerbeamt', 'Deregistration at the trade office'), datum(iso, l)],
      rows: [
        [T(l, `Gebühr in ${stadt(s).name}`, `Fee in ${stadt(s).name}`), spanne(abmeldeGebuehr(s), l)],
        [T(l, 'Finanzamt', 'Tax office'), T(l, 'wird von der Gemeinde über die Abmeldung unterrichtet', 'is informed of the deregistration by the municipality')],
        [T(l, 'Letzte Steuererklärungen', 'Final tax returns'), T(l, `für ${v.jahr}, mit Aufgabe-Zeitpunkt`, `for ${v.jahr}, stating the closing date`)],
        [T(l, 'IHK und Berufsgenossenschaft', 'Chamber and accident insurer'), T(l, 'erhalten die Abmeldung vom Gewerbeamt', 'are informed by the trade office')],
      ],
      note: T(l, 'Die IHK-Mitgliedschaft endet mit der Gewerbesteuerpflicht; Beiträge für das laufende Jahr können anteilig bleiben.', 'Chamber membership ends with trade tax liability; contributions for the current year may remain due.'),
      sources: T(l, '§ 14 Abs. 1 Satz 2 Nr. 3 GewO (Abmeldung gleichzeitig mit der Aufgabe); § 138 Abs. 1 AO (Gemeinde unterrichtet das Finanzamt); § 2 IHKG.', 's. 14(1) GewO (deregister at the same time as you stop); s. 138(1) AO (the municipality informs the tax office); s. 2 IHKG.'),
    };
  },
});
