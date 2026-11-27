/** Page freiberufler-anmelden : Katalogberuf / ähnlicher Beruf / Gewerbe, organismes à prévenir, date du Fragebogen. */
import { fristEnde, plusTage, isoAus, DE } from '../engine';
import { schritteDE, pfad } from './_schritte';
import { T, datum, moisOptions, jahrOptions, type L, EX } from './_kit';
import type { MiniSpec } from '../mini-types';
type K = 'katalog' | 'kammer' | 'taetigkeit' | 'aehnlich' | 'gewerbe';
const BERUFE: Array<{ de: string; en: string; k: K }> = [
  { de: 'Ärztin, Zahnarzt, Tierärztin', en: 'Doctor, dentist, vet', k: 'kammer' },
  { de: 'Rechtsanwalt, Steuerberaterin, Wirtschaftsprüfer', en: 'Lawyer, tax adviser, auditor', k: 'kammer' },
  { de: 'Architektin, beratender Ingenieur', en: 'Architect, consulting engineer', k: 'kammer' },
  { de: 'Ingenieur, Journalistin, Dolmetscher, Übersetzerin', en: 'Engineer, journalist, interpreter, translator', k: 'katalog' },
  { de: 'Künstlerin, Schriftsteller, Lehrer, Dozentin', en: 'Artist, writer, teacher, lecturer', k: 'taetigkeit' },
  { de: 'IT-Beraterin, Softwareentwickler (dem Ingenieur ähnlich)', en: 'IT consultant, software developer (similar to an engineer)', k: 'aehnlich' },
  { de: 'Unternehmensberater, Coach, Makler, Händler', en: 'Business consultant, coach, broker, trader', k: 'gewerbe' },
];
export default (l: L): MiniSpec => ({
  title: T(l, 'Freier Beruf: wo melden Sie sich?', 'Liberal profession: where do you register?'),
  cta: T(l, 'Fragebogen und Kleinunternehmer', 'Questionnaire and small-business scheme'),
  ensuite: { texte: T(l, 'Den Fragebogen zur steuerlichen Erfassung schicken Sie online über ELSTER, das Portal des Finanzamts, binnen eines Monats nach dem Start.', 'Send the tax registration questionnaire to the tax office via ELSTER within one month of starting.'), lien: [T(l, 'Fragebogen und Kleinunternehmer →', 'Questionnaire and small-business scheme →'), pfad(l, 'kleinunternehmer-anmelden', 'tax-registration-questionnaire')] },
  exemple: T(l, 'Beispiel: Journalistin, Start am 1. März 2027', 'Example: journalist starting 1 March 2027'),
  inputs: [
    { id: 'beruf', label: T(l, 'Ihr Beruf', 'Your profession'), def: 4, options: BERUFE.map((b, i) => ({ value: String(i + 1), label: T(l, b.de, b.en) })) },
    { id: 'monat', label: T(l, 'Startmonat', 'Start month'), def: EX.startMonat, options: moisOptions(l) },
    { id: 'jahr', label: T(l, 'Jahr', 'Year'), def: EX.startJahr, options: jahrOptions() },
  ],
  run: (v) => {
    const b = BERUFE[v.beruf - 1] ?? BERUFE[3], frist = datum(fristEnde(isoAus(v.jahr, v.monat, 1), DE.gewerbe.fragebogenMonate), l);
    const head = b.k === 'gewerbe' ? T(l, 'Gewerbe, nicht freiberuflich', 'A trade, not a liberal profession') : b.k === 'aehnlich' ? T(l, 'Freiberuflich, wenn die Ausbildung vergleichbar ist', 'Liberal profession if your training is comparable') : T(l, 'Freiberuflich', 'Liberal profession');
    const rows = schritteDE(l, { gewerbe: b.k === 'gewerbe', kammer: b.k === 'kammer' ? 'beruf' : b.k === 'gewerbe' ? 'ihk' : 'keine', start: isoAus(v.jahr, v.monat, 1) });
    return {
      verdict: true,
      ton: b.k === 'gewerbe' ? 'defavorable' : b.k === 'aehnlich' ? 'attention' : 'favorable',
      reponse: head,
      head: [T(l, 'Fragebogen ans Finanzamt', 'Tax questionnaire'), T(l, `bis ${frist}`, `by ${frist}`)],
      rows,
      ensuite: b.k === 'gewerbe' ? { texte: T(l, 'Am ersten Tag melden Sie das Gewerbe beim Gewerbeamt Ihrer Gemeinde an.', 'On day one, register the trade at your municipality’s trade office.'), lien: [T(l, 'Was die Anmeldung kostet →', 'What registration costs →'), pfad(l, 'kosten-gewerbeanmeldung', 'trade-registration-cost', 'form=1')] } : { texte: T(l, `Bis ${datum(plusTage(isoAus(v.jahr, v.monat, 1), DE.gewerbe.berufsgenossenschaftTage), l)} melden Sie sich selbst bei der Berufsgenossenschaft (Unfallversicherung); den Fragebogen zur steuerlichen Erfassung schicken Sie bis ${datum(fristEnde(isoAus(v.jahr, v.monat, 1), DE.gewerbe.fragebogenMonate), l)} über ELSTER ans Finanzamt.`, `By ${datum(plusTage(isoAus(v.jahr, v.monat, 1), DE.gewerbe.berufsgenossenschaftTage), l)}, report to the accident insurer (Berufsgenossenschaft) yourself; send the tax registration questionnaire via ELSTER to the tax office by ${datum(fristEnde(isoAus(v.jahr, v.monat, 1), DE.gewerbe.fragebogenMonate), l)}.`), lien: [T(l, 'Fragebogen und Kleinunternehmer →', 'Questionnaire and small-business scheme →'), pfad(l, 'kleinunternehmer-anmelden', 'tax-registration-questionnaire')] },
      alert: b.k === 'aehnlich' ? T(l, 'Das Finanzamt prüft, ob Ausbildung und Tätigkeit einem Katalogberuf gleichen; ohne Studium oder gleichwertiges Wissen wird es ein Gewerbe.', 'The tax office checks whether training and work match a listed profession; without a degree or equivalent knowledge it is a trade.') : undefined,
      sources: T(l, '§ 18 Abs. 1 Nr. 1 EStG; § 138 Abs. 1, 1b, 4 AO; § 2 Abs. 1 IHKG.', 's. 18(1) no. 1 EStG; s. 138(1), (1b), (4) AO; s. 2(1) IHKG.'),
    };
  },
});
