import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const G = (H: Helpers) => H.M.DE.gewerbe;
const start = (H: Helpers) => H.M.isoAus(H.M.P.exemple.valeurs.startJahr, H.M.P.exemple.valeurs.startMonat, 1);

export default defineGuide({
  id: 'selbststaendig-machen',
  group: 'start',
  order: 10,
  mini: 'fahrplan',
  tool: 'mini',
  miniHref: 'firma-gruenden',
  related: ['firma-gruenden', 'gewerbe-anmelden', 'freiberufler-anmelden', 'kleinunternehmer-anmelden', 'nebenberuflich-selbststaendig'],
  sources: ['gewo14', 'sgb7', 'ao138', 'sgb5'],
  de: {
    slug: 'selbststaendig-machen',
    nav: 'Selbstständig machen',
    card: 'Ihr datierter Fahrplan: Gewerbeamt, Berufsgenossenschaft, Finanzamt und Krankenkasse.',
    title: 'Selbstständig machen 2026: Ihr Fahrplan mit allen Fristen',
    description: 'Selbstständig machen 2026: geben Sie Ihr Startdatum ein und erhalten Sie die Fristen für Gewerbeamt, Berufsgenossenschaft, Finanzamt und Krankenkasse.',
    h1: 'Selbstständig machen: was Sie wann erledigen',
    intro: 'Wer sich selbstständig machen will, hat mehrere Stellen mit eigenen Fristen vor sich. Geben Sie Ihren Starttag und die Art Ihrer Tätigkeit ein: der Rechner setzt jede gesetzliche Frist als Datum in Ihren Kalender.',
    resume: (H) => `Wer sich selbstständig macht, hat in Deutschland vier Stellen zu bedienen, und für jede gilt eine eigene Frist. Das Gewerbeamt erwartet die Anzeige am ersten Tag der gewerblichen Tätigkeit; Freiberufler sind davon ausgenommen. Die Berufsgenossenschaft muss binnen ${G(H).berufsgenossenschaftTage} Tagen von der Eröffnung erfahren; bei Gewerbetreibenden erledigt das die Gewerbeanzeige, Freiberufler melden sich selbst. Das Finanzamt erwartet binnen ${G(H).fragebogenMonate} Monat den Fragebogen zur steuerlichen Erfassung, elektronisch über ELSTER. Und Ihre Krankenkasse muss erfahren, dass Sie selbstständig sind, weil sich Ihr Status und Ihre Beiträge ändern können. Wer zum Beispiel am ${H.date(start(H))} startet, gibt den Fragebogen spätestens am ${H.date(H.M.fristEnde(start(H), G(H).fragebogenMonate))} ab. Die Rechtsform beeinflusst die Reihenfolge: eine GmbH oder UG muss erst beim Notar gegründet und eingetragen werden, bevor sie das Gewerbe anmeldet. Der Rechner zeigt den Fahrplan für Einzelunternehmen und Freiberufler.`,
    body: (H) => `<h2>Selbstständig machen: die vier Stellen und ihre Fristen</h2>
${H.table(['Stelle', 'Frist', 'Rechtsgrundlage'], [
  ['Gewerbeamt', 'gleichzeitig mit dem Beginn', H.src('gewo14', '§ 14 GewO')],
  ['Berufsgenossenschaft', `binnen ${G(H).berufsgenossenschaftTage} Tagen`, H.src('sgb7', '§ 192 SGB VII')],
  ['Finanzamt (Fragebogen)', `binnen ${G(H).fragebogenMonate} Monat`, H.src('ao138', '§ 138 Abs. 1b, 4 AO')],
  ['Krankenkasse', 'sofort', H.src('sgb5', 'SGB V')],
], 'Fristen ab dem Tag, an dem die Tätigkeit beginnt', ['l', 'l', 'l'])}
<h2>Die Reihenfolge, die Ärger spart</h2>
<p>Klären Sie zuerst, ob Ihre Tätigkeit ein Gewerbe ist oder ein freier Beruf, und ob eine Erlaubnis nötig ist. Dann wählen Sie die Rechtsform, wie ${H.a('firma-gruenden', 'der Rechtsform-Rechner')} zeigt. Erst danach melden Sie an, denn eine spätere Umstellung vom Einzelunternehmen zur GmbH bedeutet Abmeldung und neue Anmeldung.</p>
<p>Das Geschäftskonto ist keine Pflicht für Einzelunternehmen, aber sinnvoll, weil es Privates und Geschäftliches trennt. Für die GmbH ist es Pflicht: auf dieses Konto zahlen die Gesellschafter das Stammkapital ein.</p>
<h2>Was nicht in den Fahrplan gehört</h2>
<p>Steuervorauszahlungen setzt das Finanzamt erst nach dem Fragebogen fest. Die Kammer meldet sich von selbst. Ein Businessplan ist nur Pflicht, wenn Sie Fördermittel oder einen Gründungszuschuss beantragen. Diese Seite datiert nur die gesetzlichen Fristen. Fällt ein Fristende auf einen Samstag, Sonntag oder Feiertag, endet die Frist am nächsten Werktag.</p>`,
    faqs: (H) => [
      { q: 'Was zählt als erster Tag der Selbstständigkeit?', a: 'Der Tag, an dem Sie nach außen tätig werden: der erste Auftrag, das erste Angebot an Kunden, die Eröffnung des Shops. Vorbereitungen wie Website, Visitenkarten oder Einkauf von Ausstattung sind noch keine Aufnahme der Tätigkeit, können aber steuerlich schon Betriebsausgaben sein. Im Zweifel nehmen Sie den früheren Tag.' },
      { q: 'Muss ich mich bei der Berufsgenossenschaft versichern?', a: 'Die Meldung ist Pflicht, die Versicherung nicht immer. Viele Berufsgenossenschaften versichern Unternehmer nicht automatisch; Sie können sich freiwillig versichern. In einigen Branchen sieht die Satzung eine Pflichtversicherung des Unternehmers vor. Die zuständige Genossenschaft schreibt Ihnen nach der Meldung und klärt das.' },
      { q: 'Kann ich vor der Anmeldung schon Rechnungen schreiben?', a: 'Rechtlich beginnt die Anzeigepflicht mit der Tätigkeit, also melden Sie spätestens am Tag der ersten Rechnung an. Eine Steuernummer brauchen Sie auf der Rechnung, sobald Sie sie haben; bis dahin dürfen Sie die Rechnung ausstellen und die Nummer später nachreichen. Prüfen Sie dann, ob Sie Umsatzsteuer ausweisen.' },
      { q: 'Gilt der Fahrplan auch für eine GmbH?', a: 'Nur teilweise. Vor die Gewerbeanmeldung schieben sich Notartermin, Einzahlung des Stammkapitals und Eintragung ins Handelsregister. Die Gesellschaft meldet ihr Gewerbe erst an, wenn sie tätig wird, meist nach der Eintragung. Die Fristen für Fragebogen und Berufsgenossenschaft laufen dann ab diesem Tag.' },
    ],
  },
  en: {
    slug: 'self-employment-timeline',
    nav: 'Self-employment timeline',
    card: 'Your dated timeline: trade office, accident insurer, tax office and health insurer.',
    title: 'Selbstständig machen 2026: your timeline with all deadlines',
    description: 'Selbstständig machen in 2026: enter your start date and get the deadlines for the trade office, accident insurer, tax office and health insurer, as dates.',
    h1: 'Selbstständig machen: what to do when',
    intro: 'Selbstständig machen, going self-employed, means reporting to several bodies, each with its own deadline. Enter your start day and type of activity: the calculator turns each legal deadline into a date in your calendar.',
    resume: (H) => `Going self-employed in Germany means dealing with four bodies, each with its own deadline. The trade office expects your notice on the first day of trading; liberal professions are exempt. The statutory accident insurer (Berufsgenossenschaft) must learn of the start within ${G(H).berufsgenossenschaftTage} days; for traders the trade notice takes care of this, while freelancers report themselves. The tax office expects the tax registration questionnaire within ${G(H).fragebogenMonate} month, electronically via ELSTER. And your health insurer must learn that you are self-employed, because your status and contributions may change. If you start on ${H.date(start(H))}, for example, the questionnaire is due by ${H.date(H.M.fristEnde(start(H), G(H).fragebogenMonate))} at the latest. The legal form affects the order: a GmbH or UG must first be formed before a notary and registered before it registers its trade. The calculator shows the timeline for sole traders and freelancers.`,
    body: (H) => `<h2>Selbstständig machen: the four bodies and their deadlines</h2>
${H.table(['Body', 'Deadline', 'Legal basis'], [
  ['Trade office', 'when you start', H.src('gewo14', 's. 14 GewO')],
  ['Accident insurer', `within ${G(H).berufsgenossenschaftTage} days`, H.src('sgb7', '§ 192 SGB VII')],
  ['Tax office (questionnaire)', `within ${G(H).fragebogenMonate} month`, H.src('ao138', '§ 138(1b), (4) AO')],
  ['Health insurer', 'straight away', H.src('sgb5', 'SGB V')],
], 'Deadlines counted from the day your activity starts', ['l', 'l', 'l'])}
<h2>The order that saves trouble</h2>
<p>First settle whether your activity is a trade or a liberal profession, and whether it needs a licence. Then choose the legal form, as shown by ${H.a('firma-gruenden', 'the legal form calculator')}. Only then register, because switching later from sole trader to GmbH means closing and registering again.</p>
<p>A business account is not compulsory for sole traders but sensible, because it separates private and business money. For a GmbH it is compulsory: the shareholders pay the share capital into it.</p>
<h2>What is not in the timeline</h2>
<p>The tax office sets advance tax payments only after the questionnaire. The chamber gets in touch on its own. A business plan is only required if you apply for grants or a start-up subsidy. This page dates only the legal deadlines.</p>`,
    faqs: (H) => [
      { q: 'What counts as the first day of self-employment?', a: 'The day you act outwardly: the first job, the first offer to clients, the shop opening. Preparations such as a website, business cards or buying equipment are not yet the start of trading, though they may already be deductible expenses. When in doubt, take the earlier day.' },
      { q: 'Do I have to insure myself with the accident insurer?', a: 'Reporting is compulsory, insurance not always. Many accident insurers do not cover business owners automatically; you can take out voluntary cover. In some sectors the insurer’s statutes make cover compulsory for the owner. The competent insurer writes to you after the report and settles this.' },
      { q: 'Can I issue invoices before registering?', a: 'The duty to notify starts with the activity, so register at the latest on the day of your first invoice. You need a tax number on the invoice once you have it; until then you may issue the invoice and supply the number later. Then check whether you must show VAT.' },
      { q: 'Does the timeline apply to a GmbH?', a: 'Only partly. The notary appointment, paying in the share capital and entry in the commercial register come before the trade notice. The company registers its trade only once it starts trading, usually after registration. The deadlines for the questionnaire and the accident insurer then run from that day.' },
    ],
  },
});
