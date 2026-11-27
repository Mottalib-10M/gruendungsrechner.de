/** Page gmbh-aufloesen : fin du Sperrjahr selon le pays et la date de publication. */
import { sperrfrist, landAusIndex, isoAus } from '../engine';
import { T, datum, moisOptions, jahrOptions, type L, yesNoOpts } from './_kit';
import { landOpts } from './_opts';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ab wann darf die GmbH verteilen und gelöscht werden?', 'When can the GmbH distribute and be struck off?'),
  cta: T(l, 'Kosten der Auflösung im Register', 'Register costs of dissolution'),
  ensuite: { texte: T(l, 'Bis zu diesem Datum nichts an die Gesellschafter auszahlen; danach Restvermögen verteilen und das Ende der Liquidation zum Register anmelden.', 'Pay nothing out to the shareholders before this date; then distribute what is left and file the end of liquidation with the register.') },
  exemple: T(l, 'Beispiel: Aufruf an die Gläubiger am 1. März 2027 veröffentlicht', 'Example: creditors’ notice published on 1 March 2027'),
  inputs: [
    { id: 'land', label: T(l, 'Land', 'Country'), def: 0, choisir: T(l, 'Land wählen', 'Choose a country'), options: landOpts(l) },
    { id: 'tag', label: T(l, 'Tag der Veröffentlichung', 'Day of publication'), def: 1, max: 31 },
    { id: 'monat', label: T(l, 'Monat', 'Month'), def: 3, options: moisOptions(l) },
    { id: 'jahr', label: T(l, 'Jahr', 'Year'), def: 2027, options: jahrOptions() },
    { id: 'revision', label: T(l, 'Bestätigung eines zugelassenen Revisionsexperten?', 'Confirmation from a licensed audit expert?'), def: 0, options: yesNoOpts(l), showIf: (v) => v.land === 3 },
  ],
  run: (v) => {
    const land = landAusIndex(v.land), letzter = new Date(Date.UTC(v.jahr, v.monat, 0)).getUTCDate();
    const s = sperrfrist(land, isoAus(v.jahr, v.monat, Math.min(Math.max(1, v.tag), letzter)), v.revision === 1);
    return {
      head: [T(l, 'Verteilung frühestens am', 'Distribution at the earliest on'), datum(s.ab, l)],
      rows: [
        [T(l, 'Sperrfrist', 'Blocking period'), T(l, `${s.monate} Monate`, `${s.monate} months`)],
        [T(l, 'Danach', 'Then'), T(l, 'Restvermögen verteilen, Schluss der Liquidation anmelden', 'distribute what is left, file the end of liquidation')],
      ],
      note: T(l, 'Bekannte Gläubiger müssen vorher befriedigt oder gesichert sein.', 'Known creditors must be paid or secured first.'),
      sources: T(l, 'DE: §§ 65, 73 GmbHG; AT: § 91 GmbHG; CH: Art. 742, 745, 826 OR.', 'DE: ss. 65, 73 GmbHG; AT: s. 91 GmbHG; CH: arts. 742, 745, 826 OR.'),
    };
  },
});
