/** Page freiberufler-anmelden : Katalogberuf / ähnlicher Beruf / Gewerbe, organismes à prévenir, date du Fragebogen. */
import { fristEnde, isoAus, DE } from '../engine';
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
  exemple: T(l, 'Beispiel: Journalistin, Start am 1. März 2027', 'Example: journalist starting 1 March 2027'),
  inputs: [
    { id: 'beruf', label: T(l, 'Ihr Beruf', 'Your profession'), def: 4, options: BERUFE.map((b, i) => ({ value: String(i + 1), label: T(l, b.de, b.en) })) },
    { id: 'monat', label: T(l, 'Startmonat', 'Start month'), def: EX.startMonat, options: moisOptions(l) },
    { id: 'jahr', label: T(l, 'Jahr', 'Year'), def: EX.startJahr, options: jahrOptions() },
  ],
  run: (v) => {
    const b = BERUFE[v.beruf - 1] ?? BERUFE[3], frist = datum(fristEnde(isoAus(v.jahr, v.monat, 1), DE.gewerbe.fragebogenMonate), l);
    const head = b.k === 'gewerbe' ? T(l, 'Gewerbe, nicht freiberuflich', 'A trade, not a liberal profession') : b.k === 'aehnlich' ? T(l, 'Freiberuflich, wenn die Ausbildung vergleichbar ist', 'Liberal profession if your training is comparable') : T(l, 'Freiberuflich', 'Liberal profession');
    const rows: Array<[string, string]> = [
      [T(l, 'Gewerbeamt', 'Trade office'), b.k === 'gewerbe' ? T(l, 'anmelden, am ersten Tag', 'register on day one') : T(l, 'keine Anmeldung', 'no registration')],
      [T(l, 'Finanzamt (Fragebogen)', 'Tax office (questionnaire)'), T(l, `bis ${frist}`, `by ${frist}`)],
      [T(l, 'Berufskammer und Versorgungswerk', 'Professional chamber and pension scheme'), b.k === 'kammer' ? T(l, 'Pflichtmitglied, nach Landesrecht', 'compulsory member, under state law') : T(l, 'keine Pflichtkammer', 'no compulsory chamber')],
      [T(l, 'IHK', 'Chamber of commerce'), b.k === 'gewerbe' ? T(l, 'Mitglied kraft Gesetzes', 'member by law') : T(l, 'nur bei Eintrag im Handelsregister', 'only if on the commercial register')],
    ];
    return {
      verdict: true,
      head: [T(l, 'Ihre Einstufung', 'Your classification'), head],
      rows,
      alert: b.k === 'aehnlich' ? T(l, 'Das Finanzamt prüft, ob Ausbildung und Tätigkeit einem Katalogberuf gleichen; ohne Studium oder gleichwertiges Wissen wird es ein Gewerbe.', 'The tax office checks whether training and work match a listed profession; without a degree or equivalent knowledge it is a trade.') : undefined,
      sources: T(l, '§ 18 Abs. 1 Nr. 1 EStG; § 138 Abs. 1, 1b, 4 AO; § 2 Abs. 1 IHKG.', 's. 18(1) no. 1 EStG; s. 138(1), (1b), (4) AO; s. 2(1) IHKG.'),
    };
  },
});
