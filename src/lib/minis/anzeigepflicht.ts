/** Page gewerbe-anmelden : faut-il déclarer, où, quand (§ 14 GewO). Aucun montant (page 4). */
import { anzeigepflichtig, TAETIGKEITEN, DE } from '../engine';
import { T, eur, type L } from './_kit';
import { pfad } from './_schritte';
import type { MiniSpec } from '../mini-types';
const LIB: Record<string, [string, string]> = {
  handel: ['Handel (Waren kaufen und verkaufen)', 'Trading goods'], dienst: ['Dienstleistung, Beratung, Agentur', 'Services, consulting, agency'], handwerk: ['Handwerk', 'Craft trade'],
  online: ['Online-Shop, Dropshipping, Affiliate', 'Online shop, dropshipping, affiliate'], freiberuf: ['Freier Beruf (Arzt, Anwalt, Ingenieur, Journalist, Lehrer)', 'Liberal profession (doctor, lawyer, engineer, journalist, teacher)'],
  landwirtschaft: ['Land- und Forstwirtschaft', 'Farming and forestry'], vermietung: ['Eigene Wohnung vermieten', 'Letting your own flat'], hobby: ['Gelegentlicher Verkauf privater Sachen', 'Occasionally selling private belongings'],
};
export default (l: L): MiniSpec => ({
  title: T(l, 'Muss ich ein Gewerbe anmelden?', 'Do I have to register a trade?'),
  cta: T(l, 'Was die Anmeldung in Ihrer Stadt kostet', 'What registration costs in your city'),
  ensuite: { texte: T(l, 'Melden Sie das Gewerbe beim Gewerbeamt Ihrer Gemeinde an, am Tag des Beginns; danach binnen eines Monats den Fragebogen ans Finanzamt.', 'Register the trade at your municipality’s trade office on the day you start; then send the tax questionnaire within one month.'), lien: [T(l, 'Was die Anmeldung kostet →', 'What registration costs →'), pfad(l, 'kosten-gewerbeanmeldung', 'trade-registration-cost')] },
  exemple: T(l, 'Beispiel: Online-Beratung', 'Example: online consulting'),
  inputs: [{ id: 'taetigkeit', label: T(l, 'Ihre Tätigkeit', 'Your activity'), def: 2, options: TAETIGKEITEN.map((t, i) => ({ value: String(i + 1), label: T(l, ...LIB[t]) })) }],
  run: (v) => {
    const t = TAETIGKEITEN[v.taetigkeit - 1] ?? 'dienst', ja = anzeigepflichtig(t);
    const wo: Record<string, [string, string]> = { freiberuf: ['Finanzamt (Fragebogen), gegebenenfalls Berufskammer', 'Tax office (questionnaire), possibly your professional chamber'], landwirtschaft: ['Finanzamt, landwirtschaftliche Berufsgenossenschaft', 'Tax office, agricultural accident insurer'], vermietung: ['Finanzamt mit der Steuererklärung', 'Tax office through your tax return'], hobby: ['Niemand, solange es privat und gelegentlich bleibt', 'Nobody, as long as it stays private and occasional'] };
    return {
      verdict: true,
      ton: ja ? 'attention' : undefined,
      reponse: ja ? T(l, 'Ja, Gewerbe anmelden', 'Yes, register a trade') : T(l, 'Nein, kein Gewerbe', 'No, not a trade'),
      head: ja ? [T(l, 'Wann', 'When'), T(l, 'gleichzeitig mit dem Beginn, nicht vorher und nicht später', 'at the same time as you start, not before, not after')] : [T(l, 'Stattdessen melden Sie sich bei', 'Instead you report to'), T(l, ...(wo[t] ?? wo.hobby))],
      ensuite: ja ? undefined : t === 'freiberuf' ? { texte: T(l, 'Freier Beruf: Fragebogen ans Finanzamt binnen eines Monats nach dem Start.', 'Liberal profession: tax questionnaire within one month of starting.'), lien: [T(l, 'Wo Freiberufler sich melden →', 'Where freelancers register →'), pfad(l, 'freiberufler-anmelden', 'freelancer-registration')] } : { texte: T(l, ...(wo[t] ?? wo.hobby)) },
      rows: ja ? [
        [T(l, 'Wo', 'Where'), T(l, 'Gewerbeamt der Gemeinde, in der der Betrieb sitzt', 'Trade office of the municipality where the business is based')],
        [T(l, 'Bußgeld, wenn Sie es versäumen', 'Fine if you fail to do so'), T(l, `bis ${eur(DE.gewerbe.bussgeldMax, l)}`, `up to ${eur(DE.gewerbe.bussgeldMax, l)}`)],
      ] : [],
      alert: t === 'online' ? T(l, 'Auch ohne Laden: wer regelmäßig mit Gewinnabsicht online verkauft, betreibt ein Gewerbe.', 'Even without a shop: selling online regularly for profit is a trade.') : t === 'hobby' ? T(l, 'Kaufen Sie Ware ein, um sie weiterzuverkaufen, ist es Handel: dann gilt die Anzeigepflicht.', 'If you buy goods to resell them, it is trading and you must register.') : undefined,
      sources: T(l, '§ 14 Abs. 1 GewO (Anzeige gleichzeitig mit dem Beginn), § 146 Abs. 2 Nr. 2, Abs. 3 GewO (Bußgeld), § 18 EStG (freie Berufe), § 138 AO.', 's. 14(1) GewO (notice at the same time as you start), s. 146 GewO (fine), s. 18 EStG (liberal professions), s. 138 AO.'),
    };
  },
});
