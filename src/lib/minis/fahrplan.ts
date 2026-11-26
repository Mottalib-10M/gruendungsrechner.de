/** Page selbststaendig-machen : calendrier daté à partir de la date de début. */
import { fristEnde, plusTage, isoAus, DE } from '../engine';
import { T, datum, moisOptions, jahrOptions, type L, EX } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihr Fahrplan in die Selbstständigkeit', 'Your timeline into self-employment'),
  cta: T(l, 'Welche Rechtsform passt?', 'Which legal form fits?'),
  exemple: T(l, 'Beispiel: Start am 1. März 2027, Online-Beratung', 'Example: starting 1 March 2027, online consulting'),
  inputs: [
    { id: 'tag', label: T(l, 'Starttag', 'Start day'), def: 1, max: 31 },
    { id: 'monat', label: T(l, 'Monat', 'Month'), def: EX.startMonat, options: moisOptions(l) },
    { id: 'jahr', label: T(l, 'Jahr', 'Year'), def: EX.startJahr, options: jahrOptions() },
    { id: 'art', label: T(l, 'Art der Tätigkeit', 'Type of activity'), def: 0, choisir: T(l, 'Tätigkeit wählen', 'Choose your activity'), options: [{ value: '1', label: T(l, 'Gewerbe (Handel, Handwerk, Dienstleistung)', 'Trade (retail, craft, services)') }, { value: '2', label: T(l, 'Freier Beruf (Ärztin, Anwalt, Künstlerin)', 'Liberal profession (doctor, lawyer, artist)') }] },
  ],
  run: (v) => {
    const letzter = new Date(Date.UTC(v.jahr, v.monat, 0)).getUTCDate();
    const start = isoAus(v.jahr, v.monat, Math.min(Math.max(1, v.tag), letzter)), gew = v.art === 1;
    const rows: Array<[string, string]> = [];
    if (gew) rows.push([T(l, 'Gewerbeanmeldung', 'Trade registration'), datum(start, l)]);
    rows.push([T(l, 'Berufsgenossenschaft', 'Statutory accident insurer'), T(l, `bis ${datum(plusTage(start, DE.gewerbe.berufsgenossenschaftTage), l)}${gew ? ' (durch die Gewerbeanzeige erledigt)' : ''}`, `by ${datum(plusTage(start, DE.gewerbe.berufsgenossenschaftTage), l)}${gew ? ' (covered by the trade notice)' : ''}`)]);
    rows.push([T(l, 'Fragebogen ans Finanzamt', 'Tax questionnaire'), T(l, `bis ${datum(fristEnde(start, DE.gewerbe.fragebogenMonate), l)}`, `by ${datum(fristEnde(start, DE.gewerbe.fragebogenMonate), l)}`)]);
    rows.push([T(l, 'Krankenkasse', 'Health insurer'), T(l, 'Änderung sofort mitteilen', 'report the change straight away')]);
    return {
      head: [T(l, gew ? 'Erster Schritt am' : 'Tätigkeitsbeginn am', gew ? 'First step on' : 'Start of work on'), datum(start, l)],
      rows,
      note: gew ? T(l, 'Die IHK meldet sich von selbst: das Gewerbeamt informiert sie.', 'The chamber of commerce contacts you itself: the trade office informs it.') : T(l, 'Ohne Gewerbe meldet niemand Sie bei der Berufsgenossenschaft: das tun Sie selbst.', 'Without a trade registration nobody informs the accident insurer for you.'),
      sources: T(l, '§ 14 GewO; § 192 Abs. 1 und 4 SGB VII; § 138 Abs. 1b und 4 AO.', 's. 14 GewO; s. 192(1), (4) SGB VII; s. 138(1b), (4) AO.'),
    };
  },
});
