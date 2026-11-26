/** Page firma-gruenden : forme juridique en Allemagne et son capital minimum (aucun coût détaillé). */
import { rechtsform, DE } from '../engine';
import { T, eur, type L, yesNoOpts } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Rechtsform passt zu Ihnen?', 'Which legal form suits you?'),
  cta: T(l, 'Gründungskosten der UG', 'UG formation costs'),
  exemple: T(l, 'Beispiel: Gründerin allein, ohne Haftungsbeschränkung, kleiner Betrieb', 'Example: one founder, unlimited liability, small business'),
  inputs: [
    { id: 'gruender', label: T(l, 'Gründerinnen und Gründer', 'Founders'), def: 1, max: 50 },
    { id: 'haftung', label: T(l, 'Haftung auf das Firmenvermögen beschränken?', 'Limit liability to the company’s assets?'), def: 0, options: yesNoOpts(l) },
    { id: 'kapital', label: T(l, 'Geld, das Sie sofort einzahlen können', 'Cash you can pay in now'), def: 1000, unit: '€', max: 100000000, showIf: (v) => v.haftung === 1 },
    { id: 'kaufm', label: T(l, 'Großer Betrieb mit Bilanz, Lager, Angestellten?', 'Large business with accounts, stock, staff?'), def: 0, options: yesNoOpts(l), showIf: (v) => v.haftung === 0 },
  ],
  run: (v) => {
    const f = rechtsform(v.gruender, v.haftung === 1, v.kapital, v.kaufm === 1);
    const name: Record<string, [string, string]> = { eu: ['Einzelunternehmen', 'Sole trader'], ek: ['Eingetragener Kaufmann (e.K.)', 'Registered merchant (e.K.)'], gbr: ['GbR', 'Civil-law partnership (GbR)'], ohg: ['OHG', 'General partnership (OHG)'], ug: ['UG (haftungsbeschränkt)', 'UG (limited liability)'], gmbh: ['GmbH', 'GmbH'] };
    const kap: Record<string, string> = { eu: T(l, 'kein Kapital', 'no capital'), ek: T(l, 'kein Kapital', 'no capital'), gbr: T(l, 'kein Kapital', 'no capital'), ohg: T(l, 'kein Kapital', 'no capital'), ug: T(l, 'ab 1 €, voll einzahlen', 'from €1, paid in full'), gmbh: `${eur(DE.gmbh.stammkapitalMin, l)}, ${T(l, 'davon mindestens', 'at least')} ${eur(DE.gmbh.einzahlungGesamtMin, l)} ${T(l, 'vorab', 'up front')}` };
    return {
      verdict: true,
      head: [T(l, 'Passende Rechtsform', 'Suitable legal form'), T(l, ...name[f])],
      rows: [
        [T(l, 'Mindestkapital', 'Minimum capital'), kap[f]],
        [T(l, 'Haftung', 'Liability'), f === 'ug' || f === 'gmbh' ? T(l, 'nur das Gesellschaftsvermögen', 'company assets only') : T(l, 'unbeschränkt, auch privat', 'unlimited, including private assets')],
        [T(l, 'Notar nötig', 'Notary needed'), f === 'ug' || f === 'gmbh' || f === 'ek' || f === 'ohg' ? T(l, 'ja', 'yes') : T(l, 'nein', 'no')],
      ],
      alert: f === 'ug' ? T(l, 'Die UG muss jedes Jahr ein Viertel ihres Überschusses zurücklegen, bis sie GmbH werden kann.', 'A UG must set aside a quarter of its annual surplus until it can become a GmbH.') : undefined,
      sources: T(l, '§§ 1, 105 HGB; §§ 705, 707 BGB; §§ 5, 5a, 7 GmbHG.', 'ss. 1, 105 HGB; ss. 705, 707 BGB; ss. 5, 5a, 7 GmbHG.'),
    };
  },
});
