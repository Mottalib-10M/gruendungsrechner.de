import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const G = (H: Helpers) => H.M.DE.gewerbe;
const U = (H: Helpers) => H.M.DE.ustg;
const start = (H: Helpers) => H.M.isoAus(H.M.P.exemple.valeurs.startJahr, H.M.P.exemple.valeurs.startMonat, 1);

export default defineGuide({
  id: 'kleinunternehmer-anmelden',
  group: 'start',
  order: 13,
  mini: 'fragebogen',
  tool: 'mini',
  miniHref: 'selbststaendig-machen',
  related: ['selbststaendig-machen', 'freiberufler-anmelden', 'gewerbe-anmelden', 'kleingewerbe-anmelden'],
  sources: ['ao138', 'ustg19'],
  de: {
    slug: 'kleinunternehmer-anmelden',
    nav: 'Fragebogen Finanzamt',
    card: 'Bis wann der Fragebogen zur steuerlichen Erfassung fällig ist, und was Sie im Gründungsjahr dort ankreuzen.',
    title: 'Kleinunternehmer anmelden 2026: Fragebogen und Frist',
    description: 'Kleinunternehmer anmelden 2026: bis wann der Fragebogen zur steuerlichen Erfassung beim Finanzamt sein muss und was Sie im Gründungsjahr dort ankreuzen.',
    h1: 'Kleinunternehmer anmelden: der Fragebogen fürs Finanzamt',
    intro: 'Als Kleinunternehmer anmelden heißt: im Fragebogen zur steuerlichen Erfassung die Kleinunternehmerregelung wählen. Geben Sie Startmonat und erwarteten Umsatz bis Jahresende ein: der Rechner nennt den letzten Tag für den Fragebogen und was Sie im Gründungsjahr ankreuzen können.',
    resume: (H) => `Als Kleinunternehmer „anmelden“ heißt in der Praxis: im Fragebogen zur steuerlichen Erfassung das richtige Kästchen ankreuzen. Einen eigenen Antrag gibt es nicht. Den Fragebogen schulden alle, die eine gewerbliche, freiberufliche oder land- und forstwirtschaftliche Tätigkeit aufnehmen, nach § 138 Abs. 1b AO elektronisch über ELSTER und binnen ${G(H).fragebogenMonate} Monat nach Beginn. Wer am ${H.date(start(H))} startet, muss bis ${H.date(H.M.fristEnde(start(H), G(H).fragebogenMonate))} abgeben. Im Gründungsjahr gilt für die Kleinunternehmerregelung eine eigene Prüfung: es gibt kein Vorjahr, also zählt der Umsatz des laufenden Jahres, und er darf ${H.eur(U(H).kuVorjahr)} nicht übersteigen. Diese Grenze wird nicht auf zwölf Monate hochgerechnet. Wird sie im Lauf des Jahres überschritten, fällt Umsatzsteuer schon ab dem Umsatz an, der die Grenze überschreitet. Im Fragebogen schätzen Sie daher ehrlich den Umsatz bis zum 31. Dezember. Das Finanzamt erteilt danach die Steuernummer und setzt gegebenenfalls Vorauszahlungen fest.`,
    body: (H) => `<h2>Was der Fragebogen abfragt</h2>
<p>Der Fragebogen hat feste Abschnitte: Angaben zur Person und zum Betrieb, Bankverbindung, voraussichtliche Einkünfte im Gründungsjahr und im Folgejahr, Gewinnermittlungsart, Umsatzsteuer und gegebenenfalls Lohnsteuer für Angestellte. Für Personengesellschaften und Kapitalgesellschaften gibt es eigene Fassungen. Die Schätzung der Einkünfte bestimmt die Vorauszahlungen; zu hoch geschätzt bindet sie Geld, zu niedrig führt sie zu einer Nachzahlung.</p>
<h2>Das Kästchen zur Kleinunternehmerregelung</h2>
<p>Im Abschnitt Umsatzsteuer geben Sie den erwarteten Gesamtumsatz des Gründungsjahres an und erklären, ob Sie die Regelung nach ${H.src('ustg19', '§ 19 UStG')} anwenden. Wer darunter bleibt, weist keine Umsatzsteuer aus und zieht keine Vorsteuer ab. Was nach dem Gründungsjahr gilt, ist eine Frage der laufenden Besteuerung und nicht Thema dieser Seite.</p>
${H.table(['Gründung im', 'Fragebogen spätestens'], [1, 4, 7, 10].map((m) => { const s = H.M.isoAus(H.M.P.exemple.valeurs.startJahr, m, 1); return [H.date(s), H.date(H.M.fristEnde(s, G(H).fragebogenMonate))]; }), 'Frist nach § 138 Abs. 4 AO, Fristberechnung nach § 187 und § 188 BGB', ['l', 'l'])}
<h2>Wer den Fragebogen nicht abgibt</h2>
<p>Das Finanzamt erinnert, setzt eine Frist und kann ein Zwangsgeld festsetzen. Ohne Steuernummer bleiben Ihre Rechnungen unvollständig. Den Fragebogen können Sie nicht beim Gewerbeamt abgeben: die Gemeinde meldet nur die Gewerbeanzeige weiter.</p>`,
    faqs: (H) => [
      { q: 'Gilt die Frist auch, wenn ich das Gewerbe schon angemeldet habe?', a: 'Ja. Die Gewerbeanzeige informiert das Finanzamt zwar, ersetzt den Fragebogen aber nicht. Er ist eine eigene Pflicht nach der Abgabenordnung, und die Frist von einem Monat läuft ab der Aufnahme der Tätigkeit, nicht ab dem Tag, an dem das Finanzamt sich meldet. Warten Sie also nicht auf Post.' },
      { q: 'Ich gründe im Dezember. Welches Jahr zählt für die Grenze?', a: `Das Gründungsjahr, auch wenn es nur wenige Wochen hat. Der Umsatz dieser Wochen darf ${H.eur(U(H).kuVorjahr)} nicht übersteigen; hochgerechnet wird nicht. Im Folgejahr prüfen Sie dann die Grenzen für Vorjahr und laufendes Jahr. Im Fragebogen geben Sie deshalb beide Jahre an, getrennt geschätzt.` },
      { q: 'Kann ich den Fragebogen auf Papier abgeben?', a: 'Nur ausnahmsweise. Das Gesetz verlangt die elektronische Übermittlung; das Finanzamt kann auf Antrag eine Härtefallausnahme zulassen, etwa wenn Ihnen die Technik nicht zumutbar ist. Für ELSTER brauchen Sie ein Benutzerkonto, dessen Freischaltung per Post einige Tage dauert. Beantragen Sie es deshalb vor dem Start.' },
      { q: 'Was passiert, wenn ich den Umsatz falsch geschätzt habe?', a: 'Nichts Schlimmes, solange Sie ehrlich geschätzt haben. Maßgeblich ist der tatsächliche Umsatz. Überschreiten Sie die Grenze im Gründungsjahr, sind Sie ab dem Umsatz, der sie überschreitet, umsatzsteuerpflichtig und müssen ab dann Umsatzsteuer ausweisen. Teilen Sie dem Finanzamt die Änderung umgehend mit.' },
    ],
  },
  en: {
    slug: 'tax-registration-questionnaire',
    nav: 'Tax questionnaire',
    card: 'When the tax registration questionnaire is due, and which VAT box to tick in your first year.',
    title: 'Fragebogen zur steuerlichen Erfassung 2026: due date and VAT',
    description: 'Fragebogen zur steuerlichen Erfassung in English: when the tax registration questionnaire is due and which small-business box you can tick in the first year.',
    h1: 'Fragebogen zur steuerlichen Erfassung: the tax office questionnaire',
    intro: 'The Fragebogen zur steuerlichen Erfassung is the tax office questionnaire every new business files. Enter your start month and expected turnover to year end: the calculator gives the last day for the questionnaire and what you can tick in your first year.',
    resume: (H) => `“Registering” as a small business (Kleinunternehmer) in Germany means, in practice, ticking the right box in the tax registration questionnaire. There is no separate application. Everyone who starts a trade, a liberal profession or a farming business owes the questionnaire, electronically via ELSTER under § 138(1b) of the Fiscal Code and within ${G(H).fragebogenMonate} month of starting. If you start on ${H.date(start(H))}, it is due by ${H.date(H.M.fristEnde(start(H), G(H).fragebogenMonate))}. In the first year the small-business VAT scheme has its own test: there is no previous year, so the current year’s turnover counts, and it must not exceed ${H.eur(U(H).kuVorjahr)}. This limit is not scaled up to twelve months. If it is exceeded during the year, VAT is due from the very sale that crosses the limit. So estimate your turnover to 31 December honestly in the questionnaire. The tax office then issues your tax number and sets any advance payments.`,
    body: (H) => `<h2>What the Fragebogen zur steuerlichen Erfassung asks</h2>
<p>The questionnaire has fixed sections: personal and business details, bank account, expected income in the first and the following year, method of profit calculation, VAT and, if you have staff, wage tax. Partnerships and corporations have their own versions. Your income estimate sets the advance payments; too high ties up money, too low leads to a back payment.</p>
<h2>The small-business box</h2>
<p>In the VAT section you state the expected total turnover of the first year and declare whether you apply the scheme under ${H.src('ustg19', 's. 19 UStG')}. If you stay below the limit, you charge no VAT and deduct no input VAT. What applies after the first year is a matter of ongoing taxation and not the subject of this page.</p>
${H.table(['Start on', 'Questionnaire due by'], [1, 4, 7, 10].map((m) => { const s = H.M.isoAus(H.M.P.exemple.valeurs.startJahr, m, 1); return [H.date(s), H.date(H.M.fristEnde(s, G(H).fragebogenMonate))]; }), 'Deadline under § 138(4) AO, computed under § 187 and § 188 BGB', ['l', 'l'])}
<h2>If you do not file it</h2>
<p>The tax office sends a reminder, sets a deadline and can impose a penalty payment. Without a tax number your invoices are incomplete. You cannot file the questionnaire with the trade office: the municipality only forwards the trade notice.</p>`,
    faqs: (H) => [
      { q: 'Does the deadline apply if I have already registered a trade?', a: 'Yes. The trade notice does inform the tax office, but it does not replace the questionnaire. That is a separate duty under the Fiscal Code, and the one-month period runs from the start of your activity, not from the day the tax office writes. So do not wait for a letter.' },
      { q: 'I start in December. Which year counts for the limit?', a: `The first year, even if it lasts only a few weeks. Turnover in those weeks must not exceed ${H.eur(U(H).kuVorjahr)}; nothing is scaled up. In the following year you then check the limits for the previous and the current year. So the questionnaire asks for both years, estimated separately.` },
      { q: 'Can I file the questionnaire on paper?', a: 'Only by exception. The law requires electronic filing; the tax office can allow a hardship exemption on request, for example if the technology cannot reasonably be expected of you. ELSTER needs a user account, whose activation by post takes a few days, so apply for it before you start.' },
      { q: 'What if my turnover estimate was wrong?', a: 'Nothing serious, as long as you estimated honestly. The actual turnover is what counts. If you exceed the limit in the first year, you are liable for VAT from the sale that crosses it and must charge VAT from then on. Tell the tax office about the change promptly.' },
    ],
  },
});
