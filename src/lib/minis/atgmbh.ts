/** Page gmbh-gruenden-oesterreich : Firmenbuch (avec/sans NeuFöG, électronique), Mindest-KöSt. Notaire non chiffré. */
import { atGmbh, mindestEinzahlung, AT } from '../engine';
import { T, eur, type L, yesNoOpts } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet die GmbH in Österreich beim Firmenbuch?', 'What does an Austrian GmbH cost at the company register?'),
  cta: T(l, 'Stammkapital in DE, AT und CH', 'Share capital in DE, AT and CH'),
  ensuite: { texte: T(l, `Mit NeuFöG: das bestätigte Formular muss spätestens ${AT.neufoegFrist} Tage nach dem Antrag beim Firmenbuchgericht sein, sonst werden die Gebühren erhoben.`, `With NeuFöG: the confirmed form must reach the register court no later than ${AT.neufoegFrist} days after the application, or the fees are charged.`) },
  exemple: T(l, 'Beispiel: Gründerin allein in Wien, NeuFöG, elektronisch', 'Example: one founder in Vienna, NeuFöG, electronic'),
  inputs: [
    { id: 'weg', label: T(l, 'Gründungsweg', 'Route'), def: 0, choisir: T(l, 'Gründungsweg wählen', 'Choose a route'), options: [{ value: '1', label: T(l, 'Vereinfacht (ohne Notariatsakt)', 'Simplified (no notarial deed)') }, { value: '2', label: T(l, 'Mit Notariatsakt', 'With notarial deed') }] },
    { id: 'neufoeg', label: T(l, 'Neugründung mit bestätigtem Formular nach dem Neugründungs-Förderungsgesetz (NeuFöG)?', 'New business, with the confirmed form under the New Business Promotion Act (NeuFöG)?'), def: 1, options: yesNoOpts(l) },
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
      note: g.ersparnisNeufoeg ? T(l, `NeuFöG erspart Ihnen ${eur(g.ersparnisNeufoeg, l)}: Eintragungs- und Eingabengebühr entfallen. Das bestätigte Formular muss spätestens ${AT.neufoegFrist} Tage nach dem Antrag beim Gericht sein.`, `NeuFöG saves you ${eur(g.ersparnisNeufoeg, l)}: both the registration fee and the filing fee are waived. The confirmed form must reach the court no later than ${AT.neufoegFrist} days after the application.`) : T(l, 'Gebühr seit 1. August 2026; für 2027 keine neue Verordnung veröffentlicht.', 'Fee since 1 August 2026; no new ordinance published for 2027.'),
      sources: T(l, 'GmbHG §§ 4, 6, 9a, 10; GGG Tarifpost 10 (Anmerkung 8) und § 31a; NeuFöG § 1; KStG 1988 § 24 Abs. 4.', 'GmbH Act ss. 4, 6, 9a, 10; Court Fees Act tariff item 10 (note 8), s. 31a; NeuFöG s. 1; Corporate Tax Act s. 24(4).'),
    };
  },
});
