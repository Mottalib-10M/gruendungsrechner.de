/** Page einzelfirma-gruenden-schweiz : inscription RC obligatoire, TVA, AVS, coût RC. Montants en CHF. */
import { einzelfirma, CH } from '../engine';
import { T, chf, pct, type L, yesNoOpts } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Einzelfirma: Handelsregister, MWST, AHV?', 'Sole proprietorship: register, VAT, social insurance?'),
  cta: T(l, 'Doch lieber eine GmbH?', 'A GmbH instead?'),
  exemple: (v) => T(l, `Beispiel: Online-Beratung in Zürich, ${chf(v.umsatz, l)} Umsatz im Jahr`, `Example: online consulting in Zurich, ${chf(v.umsatz, l)} turnover a year`),
  inputs: [
    { id: 'umsatz', label: T(l, 'Umsatz im Jahr', 'Annual turnover'), def: 60000, unit: 'CHF', max: 1000000000 },
    { id: 'frei', label: T(l, 'Freier Beruf (Arzt, Anwältin, Architekt)?', 'Liberal profession (doctor, lawyer, architect)?'), def: 0, options: yesNoOpts(l) },
  ],
  run: (v) => {
    const e = einzelfirma(v.umsatz, v.frei === 1);
    return {
      verdict: true,
      head: [T(l, 'Handelsregister', 'Commercial register'), e.hrPflicht ? T(l, 'Eintrag Pflicht', 'Entry compulsory') : T(l, 'Freiwillig', 'Optional')],
      rows: [
        [T(l, 'Gebühr der Eintragung', 'Registration fee'), chf(e.hrGebuehr, l)],
        [T(l, 'Mehrwertsteuer', 'VAT'), e.mwstPflicht ? T(l, 'pflichtig', 'liable') : T(l, `befreit unter ${chf(CH.mwstGrenze, l)}`, `exempt below ${chf(CH.mwstGrenze, l)}`)],
        [T(l, 'AHV-Beitragssatz Selbständige (ohne IV und EO)', 'Old-age insurance rate, self-employed (without IV and EO)'), pct(e.ahvSatz, l, 1)],
      ],
      note: T(l, `Pflicht ab ${chf(CH.einzelHrPflichtUmsatz, l)} Umsatzerlös im letzten Geschäftsjahr. Unter dem Satz liegt eine sinkende Skala für tiefe Einkommen.`, `Compulsory from ${chf(CH.einzelHrPflichtUmsatz, l)} turnover in the last financial year. Lower incomes pay on a sliding scale below this rate.`),
      sources: T(l, 'OR Art. 931; GebV-HReg Anhang; MWSTG Art. 10 Abs. 2 Bst. a; AHVG Art. 8, 64.', 'CO art. 931; register fee ordinance annex; VAT Act art. 10; Old-Age Insurance Act arts. 8, 64.'),
    };
  },
});
