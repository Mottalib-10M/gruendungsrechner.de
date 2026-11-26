/** Accueil : par où commencer, dans quel pays (aucun montant : ceux-ci sont sur les pages). */
import { T, type L } from './_kit';
import { landOpts } from './_opts';
import type { MiniSpec } from '../mini-types';
const de = (l: L, slugDe: string, slugEn: string) => (l === 'en' ? `/en/${slugEn}/` : `/de/${slugDe}/`);
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihre Gründung in vier Fragen', 'Your start-up in four questions'),
  cta: T(l, 'Zur ersten Station', 'Go to the first step'),
    inputs: [
    { id: 'land', label: T(l, 'Wo gründen Sie?', 'Where are you starting?'), def: 0, choisir: T(l, 'Land wählen', 'Choose a country'), options: landOpts(l) },
    { id: 'art', label: T(l, 'Was tun Sie?', 'What will you do?'), def: 0, choisir: T(l, 'Tätigkeit wählen', 'Choose your activity'), options: [{ value: '1', label: T(l, 'Handel, Dienstleistung, Online-Geschäft', 'Trade, services, online business') }, { value: '2', label: T(l, 'Handwerk', 'Craft trade') }, { value: '3', label: T(l, 'Freier Beruf (Arzt, Anwalt, Ingenieur, Journalist, Lehrer, Künstler)', 'Liberal profession (doctor, lawyer, engineer, journalist, teacher, artist)') }] },
    { id: 'personen', label: T(l, 'Allein oder zu mehreren?', 'Alone or with partners?'), def: 0, choisir: T(l, 'Allein oder zu mehreren?', 'Alone or with partners?'), options: [{ value: '1', label: T(l, 'Allein', 'Alone') }, { value: '2', label: T(l, 'Zu zweit oder mehr', 'Two or more') }] },
    { id: 'haftung', label: T(l, 'Soll Ihr Privatvermögen geschützt sein (Haftung beschränkt)?', 'Should your private assets be protected (limited liability)?'), def: 0, choisir: T(l, 'Haftung wählen', 'Choose liability'), options: [{ value: '1', label: T(l, 'Nein', 'No') }, { value: '2', label: T(l, 'Ja', 'Yes') }] },
  ],
  run: (v) => {
    const land = v.land, frei = v.art === 3, mehr = v.personen === 2, ltd = v.haftung === 2;
    const rows: Array<[string, string]> = [];
    let head: [string, string], go: [string, string];
    if (land === 1) {
      const form = ltd ? T(l, 'UG oder GmbH', 'UG or GmbH') : mehr ? T(l, 'GbR', 'civil-law partnership (GbR)') : T(l, 'Einzelunternehmen', 'sole trader');
      head = [T(l, 'Ihre Rechtsform in Deutschland', 'Your legal form in Germany'), form];
      if (ltd) { rows.push([T(l, '1. Notar und Handelsregister', '1. Notary and commercial register'), T(l, 'Kosten berechnen', 'see the costs')]); rows.push([T(l, '2. Gewerbeanmeldung', '2. Trade registration'), frei ? T(l, 'als Kapitalgesellschaft auch bei freiem Beruf', 'required for a company even in a liberal profession') : T(l, 'nach dem Eintrag', 'after registration')]); go = [T(l, 'UG- und GmbH-Kosten berechnen →', 'Work out UG and GmbH costs →'), de(l, 'ug-gruendung-kosten', 'ug-formation-cost')]; }
      else if (frei) { rows.push([T(l, '1. Finanzamt', '1. Tax office'), T(l, 'Fragebogen binnen eines Monats', 'questionnaire within one month')]); rows.push([T(l, '2. Gewerbeamt', '2. Trade office'), T(l, 'keine Anmeldung', 'no registration')]); go = [T(l, 'Wo Freiberufler sich melden →', 'Where freelancers register →'), de(l, 'freiberufler-anmelden', 'freelancer-registration')]; }
      else { rows.push([T(l, '1. Gewerbeamt', '1. Trade office'), T(l, 'Anmeldung am ersten Tag', 'register on day one')]); rows.push([T(l, '2. Finanzamt', '2. Tax office'), T(l, 'Fragebogen binnen eines Monats', 'questionnaire within one month')]); if (v.art === 2) rows.push([T(l, '3. Handwerkskammer', '3. Chamber of crafts'), T(l, 'Handwerksrolle prüfen', 'check the crafts register')]); go = [T(l, 'Ihr Fahrplan mit Daten →', 'Your dated timeline →'), de(l, 'selbststaendig-machen', 'self-employment-timeline')]; }
    } else if (land === 2) {
      head = [T(l, 'Ihre Rechtsform in Österreich', 'Your legal form in Austria'), ltd ? T(l, 'GmbH oder FlexCo', 'GmbH or FlexCo') : mehr ? T(l, 'GesbR, OG oder KG', 'GesbR, OG or KG') : T(l, 'Einzelunternehmen', 'sole trader')];
      rows.push([T(l, '1. Gewerbe', '1. Trade licence'), frei ? T(l, 'freie Berufe meist ohne Gewerbe', 'liberal professions mostly without') : T(l, 'Anmeldung gebührenfrei', 'registration free of charge')]);
      if (ltd) rows.push([T(l, '2. Firmenbuch', '2. Company register'), T(l, 'Gerichtsgebühr, mit NeuFöG weniger', 'court fee, less with NeuFöG')]);
      go = ltd ? [T(l, 'GmbH-Kosten Österreich →', 'GmbH costs in Austria →'), de(l, 'gmbh-gruenden-oesterreich', 'austria-gmbh-formation-cost')] : [T(l, 'GesbR, OG, KG im Vergleich →', 'GesbR, OG and KG compared →'), de(l, 'gesbr-gruenden', 'austria-partnership-gesbr')];
    } else {
      head = [T(l, 'Ihre Rechtsform in der Schweiz', 'Your legal form in Switzerland'), ltd ? T(l, 'GmbH oder AG', 'GmbH or AG') : T(l, 'Einzelfirma', 'sole proprietorship')];
      rows.push([T(l, '1. Handelsregister', '1. Commercial register'), ltd ? T(l, 'Pflicht, nach öffentlicher Beurkundung', 'compulsory, after a notarial deed') : T(l, 'ab einem bestimmten Umsatz Pflicht', 'compulsory above a turnover level')]);
      rows.push([T(l, '2. AHV-Ausgleichskasse', '2. Old-age insurance fund'), T(l, 'Anmeldung als Selbständige', 'register as self-employed')]);
      go = ltd ? [T(l, 'GmbH-Kosten je Kanton →', 'GmbH costs by canton →'), de(l, 'schweizer-gmbh-gruenden', 'swiss-gmbh-formation-cost')] : [T(l, 'Einzelfirma: Pflichten und Kosten →', 'Sole proprietorship: duties and costs →'), de(l, 'einzelfirma-gruenden-schweiz', 'swiss-sole-proprietorship')];
    }
    return { head, rows, go, note: T(l, 'Die Beträge stehen auf der verlinkten Seite, mit Quelle.', 'Amounts are on the linked page, with their source.') };
  },
});
