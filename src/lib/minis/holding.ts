/** Page holding-gruenden : impôt sur un dividende dans une Holding vs. en privé. */
import { holding, DE } from '../engine';
import { T, eur, pct, type L, EX } from './_kit';
import { pfad } from './_schritte';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wie viel Steuer spart die Holding auf eine Dividende?', 'How much tax does a holding save on a dividend?'),
  cta: T(l, 'Was die GmbH-Gründung kostet', 'What forming a GmbH costs'),
  ensuite: { texte: T(l, 'Die Holding ist selbst eine GmbH oder UG: rechnen Sie ihre Gründungskosten beim Notar und Register.', 'The holding is itself a GmbH or UG: work out its notary and register costs.'), lien: [T(l, 'GmbH-Gründungskosten →', 'GmbH formation costs →'), pfad(l, 'gmbh-gruendung-kosten', 'gmbh-formation-cost')] },
  exemple: (v) => T(l, `Beispiel: ${eur(v.dividende, l)} Dividende, Hebesatz ${v.hebesatz} %, 100 % Beteiligung`, `Example: ${eur(v.dividende, l)} dividend, multiplier ${v.hebesatz}%, 100% stake`),
  inputs: [
    { id: 'dividende', label: T(l, 'Ausschüttung der Tochter-GmbH', 'Dividend from the subsidiary'), def: EX.gewinn, unit: '€', max: 1000000000 },
    { id: 'hebesatz', label: T(l, 'Gewerbesteuer-Hebesatz der Holding', 'Trade tax multiplier of the holding'), def: 400, unit: '%', max: 1000 },
    { id: 'beteiligung', label: T(l, 'Beteiligung zu Jahresbeginn', 'Stake at the start of the year'), def: 3, options: [{ value: '1', label: T(l, 'unter 10 %', 'below 10%') }, { value: '2', label: T(l, '10 % bis unter 15 %', '10% to below 15%') }, { value: '3', label: T(l, '15 % oder mehr', '15% or more') }] },
  ],
  run: (v) => {
    const b = v.beteiligung === 3 ? 1 : v.beteiligung === 2 ? 0.12 : 0.05;
    const h = holding(v.dividende, v.hebesatz, b);
    return {
      head: [T(l, 'Steuer in der Holding', 'Tax inside the holding'), eur(h.inHolding, l)],
      rows: [
        [T(l, 'Körperschaftsteuer und Soli', 'Corporate tax and surcharge'), eur(h.kst + h.soli, l)],
        [T(l, 'Gewerbesteuer', 'Trade tax'), eur(h.gewst, l)],
        [T(l, 'Belastung in der Holding', 'Burden in the holding'), pct(h.quoteHolding, l, 2)],
        [T(l, 'Zum Vergleich: privat mit Abgeltungsteuer und Soli', 'For comparison: privately, flat tax and surcharge'), eur(h.privat, l)],
      ],
      alert: v.hebesatz < DE.steuer.hebesatzMin ? T(l, `Der Hebesatz beträgt mindestens ${DE.steuer.hebesatzMin} %: damit gerechnet.`, `The multiplier is at least ${DE.steuer.hebesatzMin}%: computed with that.`) : b < 0.15 ? T(l, 'Unter 15 % zu Jahresbeginn: die Dividende zählt voll zur Gewerbesteuer.', 'Below 15% at the start of the year: the full dividend is subject to trade tax.') : undefined,
      note: T(l, 'Ohne Kirchensteuer. Der Vorteil ist ein Aufschub: zahlt die Holding später an Sie aus, wird diese Ausschüttung privat besteuert.', 'Without church tax. The saving is a deferral: when the holding later pays you, that payout is taxed privately.'),
      sources: T(l, '§ 8b Abs. 1, 4, 5 KStG; § 23 KStG; § 4 SolZG; § 8 Nr. 5, § 9 Nr. 2a, § 11 Abs. 2 GewStG; § 32d EStG.', 's. 8b(1), (4), (5) KStG; s. 23 KStG; s. 4 SolZG; ss. 8 no. 5, 9 no. 2a, 11(2) GewStG; s. 32d EStG.'),
    };
  },
});
