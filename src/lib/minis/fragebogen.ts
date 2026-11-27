/** Page kleinunternehmer-anmelden : date limite du Fragebogen et case Kleinunternehmer pour l'année de création. */
import { fristEnde, isoAus, DE } from '../engine';
import { T, eur, datum, moisOptions, jahrOptions, type L, EX } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Fragebogen: bis wann, und Kleinunternehmer ankreuzen?', 'Tax questionnaire: deadline and small-business box'),
  cta: T(l, 'Ihr ganzer Fahrplan mit Daten', 'Your full dated timeline'),
  ensuite: { texte: T(l, 'Schicken Sie den Fragebogen zur steuerlichen Erfassung online über ELSTER, das Portal des Finanzamts, bis zum Datum oben; das ELSTER-Konto vorher beantragen (Freischaltung per Post).', 'Send the tax registration questionnaire via ELSTER by the date above; apply for the ELSTER account beforehand (activation by post).') },
  exemple: (v) => T(l, `Beispiel: Start am 1. März ${v.jahr}, ${eur(v.umsatzStart, l)} Umsatz bis Jahresende`, `Example: starting 1 March ${v.jahr}, ${eur(v.umsatzStart, l)} turnover to year end`),
  inputs: [
    { id: 'monat', label: T(l, 'Startmonat', 'Start month'), def: EX.startMonat, options: moisOptions(l) },
    { id: 'jahr', label: T(l, 'Jahr', 'Year'), def: EX.startJahr, options: jahrOptions() },
    { id: 'umsatzStart', label: T(l, 'Umsatz vom Start bis 31. Dezember', 'Turnover from start to 31 December'), help: T(l, 'Ohne Umsatzsteuer, nicht auf zwölf Monate hochgerechnet.', 'Net of VAT, not annualised.'), def: EX.umsatzStart, unit: '€', max: 100000000 },
  ],
  run: (v) => {
    const start = isoAus(v.jahr, v.monat, 1), ende = fristEnde(start, DE.gewerbe.fragebogenMonate);
    const ku = v.umsatzStart <= DE.ustg.kuVorjahr;
    return {
      head: [T(l, 'Fragebogen spätestens am', 'Questionnaire due by'), datum(ende, l)],
      rows: [
        [T(l, 'Kleinunternehmer im Gründungsjahr möglich', 'Small-business scheme possible in the first year'), ku ? T(l, 'ja', 'yes') : T(l, 'nein', 'no')],
        [T(l, 'Grenze im Gründungsjahr', 'Limit in the first year'), eur(DE.ustg.kuVorjahr, l)],
        [T(l, 'Weg', 'How'), T(l, 'elektronisch über ELSTER', 'online via ELSTER')],
      ],
      alert: ku ? undefined : T(l, 'Über der Grenze: Umsatzsteuer ab dem Umsatz, der sie überschreitet.', 'Above the limit: VAT applies from the sale that crosses it.'),
      note: T(l, 'Gerechnet ab dem 1. des Startmonats. Die Frist beginnt mit der Aufnahme der Tätigkeit.', 'Counted from the 1st of the start month. The period runs from the day you start.'),
      sources: T(l, '§ 138 Abs. 1b und 4 AO; § 19 Abs. 1 UStG; §§ 187, 188 BGB (Fristberechnung).', 's. 138(1b), (4) AO; s. 19(1) UStG; ss. 187, 188 BGB (time limits).'),
    };
  },
});
