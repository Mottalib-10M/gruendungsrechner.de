/** Une seule sortie sous chaque résultat : le lien de « Nächster Schritt » (testeurs du 27/11 : deux liens concurrents).
 *  Accueil : quelle forme, quelles démarches (la liste unique de `_schritte`), et le montant tiré des paramètres ;
 *  les liens reprennent les réponses par l'adresse (testeurs du 27/11 : « aucun montant », « tout ressaisir »). */
import { gruendungKapGes, atGmbh, atEintragung, DE, AT, CH, STAEDTE } from '../engine';
import { T, eur, chf, type L, EX } from './_kit';
import { landOpts } from './_opts';
import { kurzRows } from './_kosten';
import { schritteDE, gewerbeSpanne, pfad } from './_schritte';
import type { MiniSpec, MiniOut } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihre Gründung in wenigen Fragen', 'Your start-up in a few questions'),
  cta: T(l, 'Zur ersten Station', 'Go to the first step'),
  ensuite: { texte: T(l, 'Tragen Sie Ihr Startdatum ein: der Fahrplan nennt jede Frist mit Datum.', 'Enter your start date: the timeline gives every deadline as a date.'), lien: [T(l, 'Fahrplan mit Daten →', 'Dated timeline →'), pfad(l, 'selbststaendig-machen', 'self-employment-timeline')] },
  inputs: [
    { id: 'land', label: T(l, 'Wo gründen Sie?', 'Where are you starting?'), def: 0, choisir: T(l, 'Land wählen', 'Choose a country'), options: landOpts(l) },
    { id: 'art', label: T(l, 'Was tun Sie?', 'What will you do?'), def: 0, choisir: T(l, 'Tätigkeit wählen', 'Choose your activity'), options: [{ value: '1', label: T(l, 'Handel, Dienstleistung, Online-Geschäft', 'Trade, services, online business') }, { value: '2', label: T(l, 'Handwerk', 'Craft trade') }, { value: '3', label: T(l, 'Freier Beruf (Ärztin, Anwalt, Ingenieurin, Journalist, Übersetzerin, Künstler)', 'Liberal profession (doctor, lawyer, engineer, journalist, translator, artist)') }] },
    { id: 'personen', label: T(l, 'Allein oder zu mehreren?', 'Alone or with partners?'), def: 0, choisir: T(l, 'Allein oder zu mehreren?', 'Alone or with partners?'), options: [{ value: '1', label: T(l, 'Allein', 'Alone') }, { value: '2', label: T(l, 'Zu zweit oder mehr', 'Two or more') }] },
    { id: 'haftung', label: T(l, 'Soll Ihr Privatvermögen geschützt sein (Haftung beschränkt)?', 'Should your private assets be protected (limited liability)?'), def: 0, choisir: T(l, 'Haftung wählen', 'Choose liability'), options: [{ value: '1', label: T(l, 'Nein', 'No') }, { value: '2', label: T(l, 'Ja', 'Yes') }] },
    { id: 'neben', label: T(l, 'Neben einem Job als Angestellte(r)?', 'Alongside a job as an employee?'), def: 0, choisir: T(l, 'Neben einem Job?', 'Alongside a job?'), options: [{ value: '1', label: T(l, 'Nein, hauptberuflich', 'No, full-time') }, { value: '2', label: T(l, 'Ja, neben dem Job', 'Yes, next to my job') }], showIf: (v) => v.land === 1 && v.haftung === 1 && v.art !== 3 },
  ],
  run: (v): MiniOut => {
    const land = v.land, frei = v.art === 3, mehr = v.personen === 2, ltd = v.haftung === 2, neben = v.neben === 2;
    const bis = (a: number, b: number) => (a === b ? eur(a, l) : `${eur(a, l)} ${T(l, 'bis', 'to')} ${eur(b, l)}`);
    if (land === 1) {
      if (ltd) {
        const n = mehr ? 2 : 1, k = gruendungKapGes({ kapital: EX.kapitalUG, gesellschafter: n, muster: true });
        const g = gewerbeSpanne('jp');
        return {
          reponse: T(l, 'UG oder GmbH', 'UG or GmbH'),
          head: [T(l, `Notar und Handelsregister (UG, ${eur(EX.kapitalUG, l)} Stammkapital, ${n === 1 ? 'eine Gründerin' : 'zwei Gesellschafter'})`, `Notary and commercial register (UG, ${eur(EX.kapitalUG, l)} capital, ${n === 1 ? 'one founder' : 'two shareholders'})`), eur(k.gesamt, l, 2)],
          rows: [
            ...kurzRows(k, l),
            [T(l, 'Gewerbeamt', 'Trade office'), T(l, `Anmeldung nach dem Eintrag, je nach Stadt ${bis(g.von, g.bis)}${frei ? ' (als Gesellschaft auch bei freiem Beruf)' : ''}`, `register after the entry, ${bis(g.von, g.bis)} depending on the city${frei ? ' (a company registers even in a liberal profession)' : ''}`)],
            [T(l, 'Zusammen, je nach Stadt', 'Total, depending on the city'), `${eur(k.gesamt + g.von, l, 2)} ${T(l, 'bis', 'to')} ${eur(k.gesamt + g.bis, l, 2)}`],
          ],
          note: T(l, 'Das Stammkapital ist kein Kostenpunkt: es bleibt Vermögen der UG. Ihr eigenes Kapital und die Zahl der Gesellschafter tragen Sie auf der nächsten Seite ein.', 'The share capital is not a cost: it stays with the UG. Enter your own capital and number of shareholders on the next page.'),
          ensuite: { texte: T(l, 'Rechnen Sie mit Ihrem Stammkapital nach; das Stammkapital der UG zahlen Sie voll ein, bevor die Anmeldung zum Register geht.', 'Work it out with your own share capital; pay in the UG’s share capital in full before the register filing goes in.'), lien: [T(l, 'UG-Kosten mit Ihren Angaben →', 'UG costs with your details →'), pfad(l, 'ug-gruendung-kosten', 'ug-formation-cost', `gesellschafter=${n}`)] },
        };
      }
      const fahrplan = (art: number) => ({ texte: T(l, 'Tragen Sie Ihr Startdatum ein: der Fahrplan nennt jede Frist mit Datum.', 'Enter your start date: the timeline gives every deadline as a date.'), lien: [T(l, 'Fahrplan mit Daten →', 'Dated timeline →'), pfad(l, 'selbststaendig-machen', 'self-employment-timeline', `art=${art}`)] as [string, string] });
      if (frei) return {
        reponse: mehr ? T(l, 'Freier Beruf, zu mehreren (GbR)', 'Liberal profession, with partners (GbR)') : T(l, 'Freier Beruf, allein', 'Liberal profession, on your own'),
        head: [T(l, 'Gewerbeanmeldung', 'Trade registration'), T(l, 'keine, also 0 €', 'none, so €0')],
        rows: schritteDE(l, { gewerbe: false, kammer: 'frei' }),
        ensuite: fahrplan(2),
      };
      const g = mehr ? gewerbeSpanne('persges', 2) : gewerbeSpanne('person');
      const rows = schritteDE(l, { gewerbe: true, kammer: v.art === 2 ? 'hwk' : 'ihk' });
      if (neben && v.art !== 2) rows[rows.length - 1] = [T(l, 'IHK-Beitrag', 'Chamber fee (IHK)'), T(l, `ohne Handelsregister 0 € bei Gewinn bis ${eur(DE.ihk.freiNichtHR, l)} im Jahr; als Existenzgründer (5 Jahre ohne eigenen Betrieb) im 1. und 2. Jahr 0 € bis ${eur(DE.ihk.gruenderGewinnMax, l)} Gewinn`, `not on the register: €0 with profit up to ${eur(DE.ihk.freiNichtHR, l)} a year; as a new founder (no business of your own for 5 years) €0 in years 1 and 2 up to ${eur(DE.ihk.gruenderGewinnMax, l)} profit`)];
      return {
        reponse: mehr ? T(l, 'GbR', 'Civil-law partnership (GbR)') : neben ? T(l, 'Nebengewerbe (Einzelunternehmen)', 'Side business (sole trader)') : T(l, 'Einzelunternehmen', 'Sole trader'),
        head: [T(l, `Gewerbeanmeldung${mehr ? ' für zwei Gesellschafter' : ''}, je nach Stadt (${g.staedte} von ${STAEDTE.length} Städten mit Betrag)`, `Trade registration${mehr ? ' for two partners' : ''}, depending on the city (${g.staedte} of ${STAEDTE.length} cities with an amount)`), bis(g.von, g.bis)],
        rows,
        ensuite: { texte: neben ? T(l, 'Melden Sie das Nebengewerbe am ersten Tag beim Gewerbeamt Ihrer Gemeinde an; das Gewerbeamt informiert die IHK.', 'Register the side business at your municipality’s trade office on day one; the trade office informs the chamber.') : T(l, 'Am ersten Tag melden Sie das Gewerbe beim Gewerbeamt Ihrer Gemeinde an.', 'On day one, register the trade at your municipality’s trade office.'), lien: [T(l, 'Betrag für Ihre Stadt →', 'Amount for your city →'), pfad(l, 'kosten-gewerbeanmeldung', 'trade-registration-cost', `form=${mehr ? 2 : 1}`)] },
      };
    }
    if (land === 2) {
      const gew: [string, string] = [T(l, '1. Gewerbe', '1. Trade licence'), frei ? T(l, 'freie Berufe meist ohne Gewerbe', 'liberal professions mostly without') : T(l, 'Anmeldung gebührenfrei', 'registration free of charge')];
      if (ltd) {
        const g = atGmbh({ neufoeg: false, elektronisch: true });
        return {
          reponse: T(l, 'GmbH oder FlexCo', 'GmbH or FlexCo'),
          head: [T(l, 'Firmenbuch (Gerichtsgebühren)', 'Company register (court fees)'), T(l, `${eur(g.firmenbuch, l)}, mit NeuFöG 0 €`, `${eur(g.firmenbuch, l)}, €0 with NeuFöG`)],
          rows: [gew, [T(l, '2. Firmenbuch', '2. Company register'), T(l, 'mit dem bestätigten NeuFöG-Formular gebührenfrei', 'free with the confirmed NeuFöG form')]],
          ensuite: { texte: T(l, `Das bestätigte NeuFöG-Formular muss spätestens ${AT.neufoegFrist} Tage nach dem Antrag beim Firmenbuchgericht sein.`, `The confirmed NeuFöG form must reach the register court no later than ${AT.neufoegFrist} days after the application.`), lien: [T(l, 'GmbH-Kosten Österreich →', 'GmbH costs in Austria →'), pfad(l, 'gmbh-gruenden-oesterreich', 'austria-gmbh-formation-cost')] },
        };
      }
      const og = atEintragung('og'), ez = atEintragung('einzel');
      return {
        reponse: mehr ? T(l, 'GesbR, OG oder KG', 'GesbR, OG or KG') : T(l, 'Einzelunternehmen', 'Sole trader'),
        head: mehr ? [T(l, 'Firmenbuch OG oder KG (elektronisch)', 'Company register, OG or KG (electronic)'), eur(og.summe, l)] : [T(l, 'Gewerbeanmeldung', 'Trade registration'), frei ? T(l, 'meist keine', 'mostly none') : T(l, 'gebührenfrei', 'free of charge')],
        rows: mehr ? [gew, [T(l, '2. Firmenbuch', '2. Company register'), T(l, `GesbR: keine Eintragung möglich; OG oder KG: ${eur(og.summe, l)}`, `GesbR: cannot be registered; OG or KG: ${eur(og.summe, l)}`)]] : [gew, [T(l, '2. Firmenbuch (falls eingetragen)', '2. Company register (if registered)'), eur(ez.summe, l)]],
        ensuite: { texte: T(l, 'Ob ein Eintrag ins Firmenbuch für Sie in Frage kommt und was er kostet:', 'Whether a company register entry applies to you and what it costs:'), lien: [T(l, 'GesbR, OG, KG im Vergleich →', 'GesbR, OG and KG compared →'), pfad(l, 'gesbr-gruenden', 'austria-partnership-gesbr', mehr ? '' : 'form=3')] },
      };
    }
    const ahv: [string, string] = [T(l, '2. AHV-Ausgleichskasse', '2. Old-age insurance fund'), T(l, 'Anmeldung als Selbständige', 'register as self-employed')];
    if (ltd) return {
      reponse: T(l, 'GmbH oder AG', 'GmbH or AG'),
      head: [T(l, 'Handelsregister (Eintragung GmbH oder AG)', 'Commercial register (GmbH or AG entry)'), chf(CH.hr.gmbhAg, l)],
      rows: [[T(l, '1. Handelsregister', '1. Commercial register'), T(l, 'Pflicht, nach öffentlicher Beurkundung; der Notar kommt je Kanton dazu', 'compulsory, after a notarial deed; the notary comes on top, by canton')], ahv],
      ensuite: { texte: T(l, 'Rechnen Sie den Notar Ihres Kantons dazu.', 'Add the notary of your canton.'), lien: [T(l, 'GmbH-Kosten je Kanton →', 'GmbH costs by canton →'), pfad(l, 'schweizer-gmbh-gruenden', 'swiss-gmbh-formation-cost', 'form=1')] },
    };
    return {
      reponse: T(l, 'Einzelfirma', 'Sole proprietorship'),
      head: [T(l, `Handelsregister (Pflicht ab ${chf(CH.einzelHrPflichtUmsatz, l)} Umsatz)`, `Commercial register (compulsory from ${chf(CH.einzelHrPflichtUmsatz, l)} turnover)`), chf(CH.hr.einzel, l)],
      rows: [[T(l, '1. Handelsregister', '1. Commercial register'), T(l, `ab ${chf(CH.einzelHrPflichtUmsatz, l)} Umsatz im Jahr Pflicht`, `compulsory from ${chf(CH.einzelHrPflichtUmsatz, l)} annual turnover`)], ahv],
      ensuite: { texte: T(l, 'Prüfen Sie mit Ihrem Umsatz, ob Eintrag und Mehrwertsteuer Pflicht sind.', 'Check with your turnover whether registration and VAT are compulsory.'), lien: [T(l, 'Einzelfirma: Pflichten und Kosten →', 'Sole proprietorship: duties and costs →'), pfad(l, 'einzelfirma-gruenden-schweiz', 'swiss-sole-proprietorship', frei ? 'frei=1' : '')] },
    };
  },
});
