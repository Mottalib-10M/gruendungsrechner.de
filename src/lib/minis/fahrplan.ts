/** Page selbststaendig-machen : calendrier daté à partir de la date de début. */
import { fristEnde, plusTage, isoAus, DE } from '../engine';
import { schritteDE, pfad } from './_schritte';
import { T, datum, moisOptions, jahrOptions, type L, EX } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihr Fahrplan in die Selbstständigkeit', 'Your timeline into self-employment'),
  cta: T(l, 'Welche Rechtsform passt?', 'Which legal form fits?'),
  ensuite: { texte: T(l, 'Am ersten Tag melden Sie das Gewerbe beim Gewerbeamt Ihrer Gemeinde an.', 'On day one, register the trade at your municipality’s trade office.'), lien: [T(l, 'Was die Anmeldung in Ihrer Stadt kostet →', 'What registration costs in your city →'), pfad(l, 'kosten-gewerbeanmeldung', 'trade-registration-cost', 'form=1')] },
  exemple: T(l, 'Beispiel: Start am 1. März 2027, Online-Beratung', 'Example: starting 1 March 2027, online consulting'),
  inputs: [
    { id: 'tag', label: T(l, 'Starttag', 'Start day'), def: 1, max: 31 },
    { id: 'monat', label: T(l, 'Monat', 'Month'), def: EX.startMonat, options: moisOptions(l) },
    { id: 'jahr', label: T(l, 'Jahr', 'Year'), def: EX.startJahr, options: jahrOptions() },
    { id: 'art', label: T(l, 'Art der Tätigkeit', 'Type of activity'), def: 0, choisir: T(l, 'Tätigkeit wählen', 'Choose your activity'), options: [{ value: '1', label: T(l, 'Gewerbe (Handel, Handwerk, Dienstleistung)', 'Trade (retail, craft, services)') }, { value: '2', label: T(l, 'Freier Beruf (Ärztin, Anwalt, Ingenieurin, Journalist, Übersetzerin, Künstler)', 'Liberal profession (doctor, lawyer, engineer, journalist, translator, artist)') }] },
  ],
  run: (v) => {
    const letzter = new Date(Date.UTC(v.jahr, v.monat, 0)).getUTCDate();
    const start = isoAus(v.jahr, v.monat, Math.min(Math.max(1, v.tag), letzter)), gew = v.art === 1;
    const rows = schritteDE(l, { gewerbe: gew, kammer: gew ? 'ihk' : 'frei', start });
    return {
      head: [T(l, gew ? 'Erster Schritt am' : 'Tätigkeitsbeginn am', gew ? 'First step on' : 'Start of work on'), datum(start, l)],
      rows,
      go: gew ? undefined : [T(l, 'Wo Freiberufler sich melden →', 'Where freelancers register →'), pfad(l, 'freiberufler-anmelden', 'freelancer-registration')],
      ensuite: gew ? undefined : { texte: T(l, `Bis ${datum(plusTage(start, DE.gewerbe.berufsgenossenschaftTage), l)} melden Sie sich selbst bei der Berufsgenossenschaft (Unfallversicherung); den Fragebogen zur steuerlichen Erfassung schicken Sie bis ${datum(fristEnde(start, DE.gewerbe.fragebogenMonate), l)} online über ELSTER, das Portal des Finanzamts.`, `By ${datum(plusTage(start, DE.gewerbe.berufsgenossenschaftTage), l)}, report to the accident insurer (Berufsgenossenschaft) yourself; send the tax registration questionnaire via ELSTER to the tax office by ${datum(fristEnde(start, DE.gewerbe.fragebogenMonate), l)}.`), lien: [T(l, 'Fragebogen und Kleinunternehmer →', 'Questionnaire and small-business scheme →'), pfad(l, 'kleinunternehmer-anmelden', 'tax-registration-questionnaire')] },
      sources: T(l, '§ 14 GewO; § 192 Abs. 1 und 4 SGB VII; § 138 Abs. 1b und 4 AO.', 's. 14 GewO; s. 192(1), (4) SGB VII; s. 138(1b), (4) AO.'),
    };
  },
});
