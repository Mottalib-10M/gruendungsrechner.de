/** Die EINE Liste der Meldungen in Deutschland (testeurs du 27/11 : accueil, Fahrplan et page Freiberufler donnaient
 *  trois listes différentes). Accueil sans date (Fristen), Fahrplan et Freiberufler avec les dates du début.
 *  Fichier ignoré par le registre (préfixe « _ »). Fristen : § 14 GewO, § 192 SGB VII, § 138 AO (params `de.gewerbe`). */
import { fristEnde, plusTage, DE, STAEDTE, anmeldeGebuehr, type Rechtsform } from '../engine';
import { T, datum, type L } from './_kit';
export type Kammer = 'ihk' | 'hwk' | 'beruf' | 'keine' | 'frei';
export function schritteDE(l: L, o: { gewerbe: boolean; kammer: Kammer; start?: string }): Array<[string, string]> {
  const s = o.start, bg = s ? plusTage(s, DE.gewerbe.berufsgenossenschaftTage) : '', fb = s ? fristEnde(s, DE.gewerbe.fragebogenMonate) : '';
  // Ordre des échéances (testeurs du 27/11 : BG le 8.2 listée après le Finanzamt le 1.3) : délais fixes, l'ordre vaut pour toute date.
  const rows: Array<[string, string]> = [
    [T(l, 'Gewerbeamt', 'Trade office'), !o.gewerbe ? T(l, 'keine Anmeldung', 'no registration') : s ? T(l, `Anmeldung am ${datum(s, l)}`, `register on ${datum(s, l)}`) : T(l, 'Anmeldung am ersten Tag', 'register on day one')],
    [T(l, 'Krankenkasse', 'Health insurer'), T(l, 'Änderung sofort mitteilen', 'report the change straight away')],
    [T(l, 'Berufsgenossenschaft (Unfallversicherung)', 'Accident insurer (Berufsgenossenschaft)'), `${s ? T(l, `bis ${datum(bg, l)}`, `by ${datum(bg, l)}`) : T(l, 'binnen einer Woche', 'within one week')}${o.gewerbe ? T(l, ' (durch die Gewerbeanzeige erledigt)', ' (covered by the trade notice)') : T(l, ' (selbst melden)', ' (report it yourself)')}`],
    [T(l, 'Finanzamt (Fragebogen)', 'Tax office (questionnaire)'), s ? T(l, `bis ${datum(fb, l)}`, `by ${datum(fb, l)}`) : T(l, 'binnen eines Monats', 'within one month')],
  ];
  const k: Record<Kammer, [string, string, string, string]> = {
    ihk: ['IHK (Industrie- und Handelskammer)', 'meldet sich von selbst: das Gewerbeamt informiert sie', 'Chamber of commerce (IHK)', 'contacts you itself: the trade office informs it'],
    hwk: ['Handwerkskammer', 'Handwerksrolle prüfen', 'Chamber of crafts', 'check the crafts register'],
    beruf: ['Berufskammer und Versorgungswerk', 'Pflichtmitglied, nach Landesrecht', 'Professional chamber and pension scheme', 'compulsory member, under state law'],
    frei: ['Berufskammer', 'Pflicht nur für Kammerberufe (Ärztin, Anwalt, Architektin); IHK nur bei Eintrag im Handelsregister', 'Professional chamber', 'compulsory only for chamber professions (doctor, lawyer, architect); IHK only if on the commercial register'],
    keine: ['Kammer', 'keine Pflichtkammer; IHK nur bei Eintrag im Handelsregister', 'Chamber', 'no compulsory chamber; IHK only if on the commercial register'],
  };
  const [kd, wd, ke, we] = k[o.kammer];
  rows.push([T(l, kd, ke), T(l, wd, we)]);
  return rows;
}
/** Gebühr der Gewerbeanmeldung über alle gelesenen Städte (vor Ort oder online) : [min, max], Städte mit Betrag. */
export function gewerbeSpanne(form: Rechtsform, gesellschafter = 1): { von: number; bis: number; staedte: number } {
  const g = STAEDTE.flatMap((s) => [anmeldeGebuehr(s, form, gesellschafter, 1, false), anmeldeGebuehr(s, form, gesellschafter, 1, true)].filter((x): x is [number, number] => !!x));
  const staedte = STAEDTE.filter((s) => anmeldeGebuehr(s, form, gesellschafter)).length;
  return { von: Math.min(...g.map((x) => x[0])), bis: Math.max(...g.map((x) => x[1])), staedte };
}
/** Chemin d'une page dans la langue (chemins en dur : pas de routeur côté client). */
export const pfad = (l: L, de: string, en: string, q = '') => `${l === 'en' ? `/en/${en}/` : `/de/${de}/`}${q ? `?${q}` : ''}`;
