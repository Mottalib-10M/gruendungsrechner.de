/** Page gmbh-gruenden-oesterreich : Firmenbuch (avec/sans NeuFöG, électronique), Mindest-KöSt. Notaire non chiffré. */
import { atGmbh, mindestEinzahlung, AT } from '../engine';
import { T, eur, type L, yesNoOpts } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet die GmbH in Österreich beim Firmenbuch?', 'What does an Austrian GmbH cost at the company register?'),
  cta: T(l, 'Stammkapital in DE, AT und CH', 'Share capital in DE, AT and CH'),
  exemple: T(l, 'Beispiel: Gründerin allein in Wien, vereinfachte Gründung, NeuFöG, elektronisch', 'Example: one founder in Vienna, simplified formation, NeuFöG, electronic'),
  inputs: [
    { id: 'weg', label: T(l, 'Gründungsweg', 'Route'), def: 1, options: [{ value: '1', label: T(l, 'Vereinfacht (ohne Notariatsakt)', 'Simplified (no notarial deed)') }, { value: '2', label: T(l, 'Mit Notariatsakt', 'With notarial deed') }] },
    { id: 'neufoeg', label: T(l, 'Neugründung nach NeuFöG (Formular bestätigt)?', 'New business under NeuFöG (form confirmed)?'), def: 1, options: yesNoOpts(l) },
    { id: 'elektronisch', label: T(l, 'Elektronisch eingereicht?', 'Filed electronically?'), def: 1, options: yesNoOpts(l), avance: true },
  ],
  run: (v) => {
    const g = atGmbh({ neufoeg: v.neufoeg === 1, elektronisch: v.elektronisch === 1 });
    const e = mindestEinzahlung('at', AT.gmbh.stammkapitalMin, 1);
    return {
      head: [T(l, 'Gerichtsgebühren Firmenbuch', 'Company register court fees'), eur(g.firmenbuch, l)],
      rows: [
        [T(l, 'Eintragungsgebühr', 'Registration fee'), eur(g.eintragung, l)],
        [T(l, 'Eingabengebühr', 'Filing fee'), eur(g.eingabe, l)],
        [T(l, 'Mindest-Körperschaftsteuer im Jahr', 'Minimum corporate tax per year'), eur(g.mindestKoestJahr, l)],
        [T(l, 'Bar einzuzahlen (Mindestkapital)', 'Cash to pay in (minimum capital)'), eur(e.gesamt, l)],
      ],
      alert: v.weg === 2 ? T(l, 'Mit Notariatsakt kommt das Honorar des Notars dazu; einen amtlichen Pauschalbetrag dafür haben wir nicht gelesen.', 'With a notarial deed the notary’s fee comes on top; we have read no official flat amount for it.') : T(l, `Nur mit einer Gesellschafterin, die auch einzige Geschäftsführerin ist; Gründungskosten in der Satzung höchstens ${eur(AT.gmbh.vereinfachtGruendungskostenMax, l)}.`, `Only with a single shareholder who is also sole director; formation costs in the articles capped at ${eur(AT.gmbh.vereinfachtGruendungskostenMax, l)}.`),
      note: g.ersparnisNeufoeg ? T(l, `NeuFöG spart die Eintragungsgebühr von ${eur(g.ersparnisNeufoeg, l)}. Ob auch die Eingabengebühr entfällt, sagt das Gesetz nicht ausdrücklich: wir rechnen sie mit.`, `NeuFöG saves the ${eur(g.ersparnisNeufoeg, l)} registration fee. The law does not say expressly whether the filing fee also lapses, so we include it.`) : T(l, 'Gebühr seit 1. August 2026; für 2027 keine neue Verordnung veröffentlicht.', 'Fee since 1 August 2026; no new ordinance published for 2027.'),
      sources: T(l, 'GmbHG §§ 4, 6, 9a, 10; GGG Tarifpost 10 und § 31a; NeuFöG § 1; KStG 1988 § 24 Abs. 4.', 'GmbH Act ss. 4, 6, 9a, 10; Court Fees Act tariff item 10, s. 31a; NeuFöG s. 1; Corporate Tax Act s. 24(4).'),
    };
  },
});
