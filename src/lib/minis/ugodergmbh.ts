/** Page gmbh-gruenden : avec l'argent disponible, GmbH ou UG ? Versement minimal avant l'inscription. */
import { mindestEinzahlung, DE } from '../engine';
import { T, eur, type L } from './_kit';
import { pfad } from './_schritte';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'GmbH oder UG mit dem Geld, das Sie haben?', 'GmbH or UG with the money you have?'),
  cta: T(l, 'Gründungskosten der GmbH', 'GmbH formation costs'),
  ensuite: { texte: T(l, 'Zahlen Sie den Mindestbetrag vor der Anmeldung zum Register ein; die UG voll und in bar.', 'Pay in the minimum before the register filing; a UG in full and in cash.'), lien: [T(l, 'Gründungskosten berechnen →', 'Work out formation costs →'), pfad(l, 'gmbh-gruendung-kosten', 'gmbh-formation-cost')] },
  exemple: (v) => T(l, `Beispiel: ${eur(v.verfuegbar, l)} verfügbar, eine Gründerin`, `Example: ${eur(v.verfuegbar, l)} available, one founder`),
  inputs: [
    { id: 'verfuegbar', label: T(l, 'Geld, das Sie vor der Eintragung einzahlen können', 'Cash you can pay in before registration'), def: 15000, unit: '€', max: 100000000 },
    { id: 'gesellschafter', label: T(l, 'Gesellschafter', 'Shareholders'), def: 1, max: 50 },
  ],
  run: (v) => {
    const min = DE.gmbh.stammkapitalMin, e = mindestEinzahlung('de', min, v.gesellschafter);
    const gmbh = v.verfuegbar >= e.gesamt;
    return {
      verdict: true,
      reponse: gmbh ? T(l, 'Möglich: eine GmbH', 'You can form a GmbH') : T(l, 'Möglich: eine UG', 'You can form a UG'),
      head: [T(l, 'Mindesteinzahlung GmbH vor der Anmeldung', 'Minimum GmbH payment before filing'), eur(e.gesamt, l)],
      ensuite: gmbh ? undefined : { texte: T(l, 'Zahlen Sie das Stammkapital der UG vor der Anmeldung zum Register voll und in bar ein.', 'Pay in the UG’s share capital in full and in cash before the register filing.'), lien: [T(l, 'UG-Kosten →', 'UG costs →'), pfad(l, 'ug-gruendung-kosten', 'ug-formation-cost', `gesellschafter=${Math.min(3, Math.max(1, v.gesellschafter))}`)] },
      rows: [
        [T(l, 'davon je Gesellschafter', 'per shareholder'), eur(e.jeAnteil, l)],
        [T(l, 'Rest des Stammkapitals', 'Rest of the share capital'), eur(min - e.gesamt, l)],
      ],
      alert: gmbh ? T(l, 'Der Rest bleibt geschuldet: die Gesellschaft kann ihn jederzeit einfordern, in der Insolvenz der Verwalter.', 'The rest remains owed: the company can call it in at any time, an insolvency administrator too.') : T(l, `Für die GmbH fehlen ${eur(e.gesamt - v.verfuegbar, l)}. Die UG verlangt ihr Kapital voll und in bar, Sacheinlagen sind ausgeschlossen.`, `You are ${eur(e.gesamt - v.verfuegbar, l)} short of a GmbH. A UG needs its capital paid in full and in cash; assets in kind are not allowed.`),
      sources: T(l, '§ 5 Abs. 1, § 5a Abs. 2, § 7 Abs. 2 GmbHG.', 'ss. 5(1), 5a(2), 7(2) GmbHG.'),
    };
  },
});
