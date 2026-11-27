/** Page gbr-gruenden : GbR simple ou eGbR, inscription exigée de fait, coût (notaire + registre). */
import { eintragungPersGes } from '../engine';
import { T, eur, type L, EX } from './_kit';
import { postenRows, quellenNotar } from './_kosten';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Muss Ihre GbR ins Gesellschaftsregister?', 'Must your partnership be registered?'),
  cta: T(l, 'Welche Rechtsform passt?', 'Which legal form fits?'),
  ensuite: { texte: T(l, 'Lassen Sie die Anmeldung zum Gesellschaftsregister beim Notar beglaubigen, bevor die GbR ein Grundstück oder Anteile erwirbt.', 'Have the partnership register filing certified by a notary before the partnership acquires land or shares.') },
  exemple: T(l, 'Beispiel: zwei Gesellschafterinnen, Online-Beratung', 'Example: two partners, online consulting'),
  inputs: [
    { id: 'zweck', label: T(l, 'Was hat die GbR vor?', 'What will the partnership do?'), def: 0, choisir: T(l, 'Vorhaben wählen', 'Choose what it will do'), options: [{ value: '1', label: T(l, 'Grundstück oder Wohnung kaufen', 'Buy land or a flat') }, { value: '2', label: T(l, 'Anteile an einer GmbH oder KG halten', 'Hold shares in a GmbH or KG') }, { value: '3', label: T(l, 'Nichts davon (Büro, Praxis, Projekt)', 'None of these (office, practice, project)') }] },
    { id: 'partner', label: T(l, 'Gesellschafter', 'Partners'), def: EX.partner, max: 100 },
  ],
  run: (v) => {
    const k = eintragungPersGes(Math.max(2, v.partner));
    const pflicht = v.zweck !== 3;
    return {
      head: [T(l, 'Eintragung als eGbR kostet', 'Registering as eGbR costs'), eur(k.gesamt, l, 2)],
      rows: [
        [T(l, 'Eintragung nötig?', 'Registration needed?'), pflicht ? T(l, 'ja, faktisch', 'yes, in practice') : T(l, 'nein, freiwillig', 'no, optional')],
        [T(l, 'Notar (mit Umsatzsteuer)', 'Notary (including VAT)'), eur(k.notarBrutto, l, 2)],
        [T(l, 'Registergericht', 'Register court'), eur(k.registerSumme, l, 2)],
      ],
      alert: v.zweck === 1 ? T(l, 'Das Grundbuch trägt eine GbR nur noch ein, wenn sie im Gesellschaftsregister steht.', 'The land register only records a partnership that is on the partnership register.') : v.zweck === 2 ? T(l, 'Als Gesellschafterin einer eingetragenen Gesellschaft soll die GbR nur eingetragen werden, wenn sie selbst eingetragen ist.', 'A partnership should only be recorded as a shareholder of a registered company if it is registered itself.') : undefined,
      details: postenRows(k, l),
      sources: `${T(l, '§§ 707, 707a BGB; § 47 Abs. 2 GBO; § 105 Abs. 3 Nr. 2 GNotKG. ', 'ss. 707, 707a BGB; s. 47(2) GBO; s. 105(3) no. 2 GNotKG. ')}${quellenNotar(l)}`,
    };
  },
});
