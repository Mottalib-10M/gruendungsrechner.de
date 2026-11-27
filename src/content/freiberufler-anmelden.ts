import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const G = (H: Helpers) => H.M.DE.gewerbe;

export default defineGuide({
  id: 'freiberufler-anmelden',
  group: 'start',
  order: 12,
  mini: 'freiberuf',
  tool: 'mini',
  miniHref: 'kleinunternehmer-anmelden',
  related: ['kleinunternehmer-anmelden', 'gewerbe-anmelden', 'selbststaendig-machen', 'gbr-gruenden'],
  sources: ['estg18', 'ao138', 'ihkg2', 'sgb7'],
  de: {
    slug: 'freiberufler-anmelden',
    nav: 'Freiberufler anmelden',
    card: 'Freier Beruf oder Gewerbe? Wo Sie sich melden, wenn Sie kein Gewerbe anmelden müssen.',
    title: 'Freiberufler anmelden 2026: wo und bis wann Sie sich melden',
    description: 'Freiberufler anmelden 2026: prüfen Sie, ob Ihr Beruf frei ist, und bei welchen Stellen Sie sich melden, mit der Frist für den Fragebogen ans Finanzamt.',
    h1: 'Freiberufler anmelden: wo, wann und bei wem?',
    intro: 'Wer als Freiberufler anmelden will, geht zum Finanzamt, nicht zum Gewerbeamt. Wählen Sie Ihren Beruf und den Startmonat: der Rechner ordnet ihn ein und nennt jede Stelle, bei der Sie sich melden, mit Datum.',
    resume: (H) => `Freiberufler melden kein Gewerbe an. Das Gewerbeamt ist für sie nicht zuständig, weil die freien Berufe nach § 18 EStG kein Gewerbe sind. Dazu gehören die Katalogberufe wie Ärztin, Rechtsanwalt, Steuerberaterin, Architekt, Ingenieurin, Journalist oder Dolmetscherin, die Tätigkeiten von Künstlern, Schriftstellern, Lehrern und Erziehern sowie Berufe, die einem Katalogberuf ähnlich sind. Ihre erste und oft einzige Stelle ist das Finanzamt: binnen ${G(H).fragebogenMonate} Monat nach Beginn reichen Sie den Fragebogen zur steuerlichen Erfassung über ELSTER ein. Wer einen verkammerten Beruf ausübt, wird zusätzlich Pflichtmitglied seiner Berufskammer und meist eines Versorgungswerks. Die Berufsgenossenschaft müssen Freiberufler selbst informieren, binnen ${G(H).berufsgenossenschaftTage} Tagen, weil keine Gewerbeanzeige sie benachrichtigt. Eine IHK-Mitgliedschaft entsteht nicht. Ob Ihre Tätigkeit wirklich frei ist, entscheidet das Finanzamt nach dem Fragebogen. Bei IT-Berufen, Beratung und Coaching ist das oft strittig; der Rechner zeigt, wo die Grenze verläuft.`,
    body: (H) => `<h2>Drei Wege zum freien Beruf</h2>
<p>${H.src('estg18', '§ 18 Abs. 1 Nr. 1 EStG')} nennt drei Gruppen. Die Katalogberufe sind namentlich aufgezählt. Die Tätigkeitsberufe sind wissenschaftliche, künstlerische, schriftstellerische, unterrichtende und erzieherische Arbeit, unabhängig vom Abschluss. Die ähnlichen Berufe gleichen einem Katalogberuf in Ausbildung und Tätigkeit; das ist der Fall der Softwareentwicklerin, die wie eine Ingenieurin arbeitet und deren Wissen einem Studium entspricht.</p>
${H.table(['Gruppe', 'Beispiele', 'Kammer'], [
  ['Kammerberufe', 'Ärztin, Anwalt, Steuerberaterin, Architekt', 'Pflicht'],
  ['Katalogberufe ohne Kammer', 'Ingenieur, Journalistin, Übersetzer', 'keine'],
  ['Tätigkeitsberufe', 'Künstlerin, Autor, Dozentin', 'keine'],
  ['Ähnliche Berufe', 'IT-Beraterin mit Ingenieurwissen', 'keine, Einzelfall'],
  ['Kein freier Beruf', 'Unternehmensberater, Coach, Makler, Händler', 'IHK, über das Gewerbe'],
], 'Einordnung nach § 18 EStG', ['l', 'l', 'l'])}
<h2>Die Meldungen im Einzelnen</h2>
<p>Das Finanzamt erfährt von Freiberuflern nur durch sie selbst: ${H.src('ao138', '§ 138 Abs. 1 AO')} verpflichtet Sie, die Aufnahme der Tätigkeit mitzuteilen, und Absatz 1b verlangt dafür den elektronischen Fragebogen. Die Berufsgenossenschaft melden Sie nach ${H.src('sgb7', '§ 192 SGB VII')} selbst. Für Künstlerinnen und Publizisten kommt die Künstlersozialkasse in Betracht.</p>
<p>Gründen mehrere Freiberufler zusammen, entsteht meist eine GbR oder Partnerschaftsgesellschaft; dazu ${H.a('gbr-gruenden', 'die Seite zur GbR')}.</p>`,
    faqs: (H) => [
      { q: 'Was passiert, wenn das Finanzamt meine Tätigkeit als Gewerbe einstuft?', a: 'Dann melden Sie ein Gewerbe an, werden IHK-Mitglied und zahlen Gewerbesteuer, sobald der Freibetrag überschritten ist. Das Finanzamt teilt die Einstufung nach dem Fragebogen mit, oft erst mit dem ersten Bescheid. Gegen die Einstufung können Sie Einspruch einlegen und Ausbildung und Arbeitsweise belegen.' },
      { q: 'Brauche ich einen Nachweis, dass mein Beruf frei ist?', a: 'Bei Kammerberufen genügt die Zulassung. Bei ähnlichen Berufen erwartet das Finanzamt Belege, etwa Zeugnisse, Kurse oder Projektbeschreibungen, die zeigen, dass Ihr Wissen einem Studium gleicht. Legen Sie diese am besten schon dem Fragebogen bei, damit die Einstufung nicht später angefochten wird.' },
      { q: 'Muss ich als Freiberufler eine Rechtsform wählen?', a: 'Nein. Allein arbeiten Sie einfach unter Ihrem Namen, ohne Eintragung. Wer mit anderen zusammenarbeitet, kann eine GbR oder eine Partnerschaftsgesellschaft gründen; Letztere wird im Partnerschaftsregister eingetragen. Eine GmbH ist für viele freie Berufe möglich, für manche gelten berufsrechtliche Sonderregeln, etwa zur Mehrheit der Berufsträger.' },
      { q: 'Bekomme ich als Freiberufler eine Steuernummer ohne Gewerbeanmeldung?', a: 'Ja. Die Steuernummer erteilt das Finanzamt auf Grundlage des Fragebogens, unabhängig vom Gewerbeamt. Rechnen Sie mit einigen Wochen. Brauchen Sie für Geschäfte im EU-Ausland eine Umsatzsteuer-Identifikationsnummer, beantragen Sie sie im selben Fragebogen beim Bundeszentralamt für Steuern mit. Sie kommt per Post, getrennt von der Steuernummer.' },
    ],
  },
  en: {
    slug: 'freelancer-registration',
    nav: 'Freelancer registration',
    card: 'Liberal profession or trade? Where you register when you do not register a trade.',
    title: 'Freiberufler 2026: freelancer registration, where and when',
    description: 'Freiberufler registration in 2026: check whether your profession is a liberal one and which offices you report to, with the deadline for the tax questionnaire.',
    h1: 'Freiberufler registration: where, when and with whom?',
    intro: 'A Freiberufler, a freelancer in a liberal profession, reports to the tax office, not to the trade office. Choose your profession and start month: the calculator classifies it and names each office you report to, with a date.',
    resume: (H) => `Freelancers in the liberal professions (Freiberufler) do not register a trade. The trade office has no say, because liberal professions under s. 18 of the Income Tax Act are not a trade. They include the listed professions such as doctor, lawyer, tax adviser, architect, engineer, journalist or interpreter, the work of artists, writers, teachers and educators, and professions similar to a listed one. Your first and often only office is the tax office: within ${G(H).fragebogenMonate} month of starting you file the tax registration questionnaire via ELSTER. Members of a regulated profession also become compulsory members of their professional chamber and usually a professional pension scheme. Freelancers must inform the statutory accident insurer themselves within ${G(H).berufsgenossenschaftTage} days, because no trade notice does it for them. No chamber of commerce membership arises. The tax office decides, after the questionnaire, whether your work really is a liberal profession. For IT, consulting and coaching this is often disputed; the calculator shows where the line runs.`,
    body: (H) => `<h2>Three routes to Freiberufler status</h2>
<p>${H.src('estg18', 's. 18(1) no. 1 EStG')} names three groups. The listed professions are named one by one. The activity professions are scientific, artistic, literary, teaching and educational work, regardless of qualifications. Similar professions match a listed one in training and work; that is the case of a software developer who works like an engineer and whose knowledge equals a degree.</p>
${H.table(['Group', 'Examples', 'Chamber'], [
  ['Regulated professions', 'Doctor, lawyer, tax adviser, architect', 'compulsory'],
  ['Listed, no chamber', 'Engineer, journalist, translator', 'none'],
  ['Activity professions', 'Artist, author, lecturer', 'none'],
  ['Similar professions', 'IT consultant with engineering knowledge', 'none, case by case'],
  ['Not a liberal profession', 'Business consultant, coach, broker, trader', 'chamber of commerce, via the trade'],
], 'Classification under s. 18 EStG', ['l', 'l', 'l'])}
<h2>The reports in detail</h2>
<p>The tax office only learns of freelancers from the freelancers themselves: ${H.src('ao138', 's. 138(1) AO')} obliges you to report the start, and subsection 1b requires the electronic questionnaire for it. You report to the accident insurer yourself under ${H.src('sgb7', 's. 192 SGB VII')}. Artists and writers should also look at the artists’ social insurance fund.</p>
<p>When several freelancers team up, a GbR or a professional partnership usually arises; see ${H.a('gbr-gruenden', 'the GbR page')}.</p>`,
    faqs: (H) => [
      { q: 'What if the tax office classifies my work as a trade?', a: 'Then you register a trade, become a chamber of commerce member and pay trade tax once the allowance is exceeded. The tax office tells you its classification after the questionnaire, often only with the first assessment. You can object and provide evidence of your training and the way you work.' },
      { q: 'Do I need proof that my profession is a liberal one?', a: 'For regulated professions, your admission is enough. For similar professions the tax office expects evidence, such as certificates, courses or project descriptions showing that your knowledge equals a degree. Ideally attach these to the questionnaire so the classification is not challenged later.' },
      { q: 'Do I have to choose a legal form as a freelancer?', a: 'No. Working alone, you simply trade under your own name, without registration. If you work with others, you can form a GbR or a professional partnership, which is entered in the partnership register. A GmbH is possible for many liberal professions; some have special professional rules.' },
      { q: 'Do I get a tax number without registering a trade?', a: 'Yes. The tax office issues the tax number based on the questionnaire, independently of the trade office. Allow a few weeks. If you need a VAT identification number for business in other EU countries, apply for it with the Federal Central Tax Office in the same questionnaire.' },
    ],
  },
});
