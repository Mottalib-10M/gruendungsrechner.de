import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'gewerbe-abmelden',
  group: 'gewerbe',
  order: 7,
  mini: 'abmeldung',
  tool: 'mini',
  miniHref: 'gewerbe-ummelden',
  related: ['gewerbe-ummelden', 'gewerbe-anmelden', 'gmbh-aufloesen', 'nebengewerbe-anmelden'],
  sources: ['gewo14', 'ao138', 'ihkg2', 'gewKoeln', 'gewHamburg', 'gewMuenchen'],
  de: {
    slug: 'gewerbe-abmelden',
    nav: 'Gewerbe abmelden',
    card: 'Gewerbe aufgeben: Abmeldung am richtigen Tag, Gebühr Ihrer Stadt und was danach bleibt.',
    title: 'Gewerbe abmelden 2026: Frist, Gebühr und was danach bleibt',
    description: 'Gewerbe abmelden 2026: wann die Abmeldung fällig ist, was sie in Köln, München oder Hamburg kostet und welche Pflichten beim Finanzamt danach bleiben.',
    h1: 'Gewerbe abmelden: was bis wann zu tun ist',
    intro: 'Geben Sie den letzten Tag Ihrer Tätigkeit und Ihre Stadt an: der Rechner zeigt das Datum der Abmeldung, die Gebühr und was danach noch kommt.',
    resume: (H) => `Wer sein Gewerbe aufgibt, zeigt das nach § 14 GewO gleichzeitig mit der Aufgabe an, mit dem Vordruck GewA 3. Gleichzeitig heißt: am letzten Tag der Tätigkeit oder unmittelbar danach, nicht erst, wenn die letzte Rechnung bezahlt ist. Die Gebühr ist niedrig oder null: Köln und Hamburg verlangen ${H.spanne(H.M.abmeldeGebuehr('koeln'))}, München ${H.spanne(H.M.abmeldeGebuehr('muenchen'))}. Für Berlin, Stuttgart und Leipzig haben wir keinen Betrag gelesen. Die Gemeinde unterrichtet das Finanzamt, die Industrie- und Handelskammer und die Berufsgenossenschaft; Sie müssen diese Stellen nicht selbst anschreiben. Was bleibt, sind Ihre eigenen Pflichten: die Steuererklärungen für das letzte Jahr mit dem Zeitpunkt der Aufgabe, die Aufbewahrung der Unterlagen und offene Beiträge. Eine GmbH oder UG beendet ihr Gewerbe ebenfalls mit der Abmeldung, besteht als Gesellschaft aber fort, bis sie im Handelsregister gelöscht ist. Dafür gilt das Sperrjahr.`,
    body: (H) => `<h2>Die Abmeldung Schritt für Schritt</h2>
<p>Sie füllen den Vordruck GewA 3 aus, online oder am Schalter, und geben den Tag der Aufgabe und den Grund an. Bei einer Personengesellschaft meldet jeder Gesellschafter ab. Bei einer GmbH unterschreibt die Geschäftsführung oder der Liquidator. Das Amt stellt eine Abmeldebescheinigung aus, die Sie aufbewahren.</p>
${H.table(['Stadt', 'Abmeldung'], H.M.STAEDTE.map((s) => [H.M.stadt(s).name, H.spanne(H.M.abmeldeGebuehr(s))]), `Gebührenseiten der Städte, gelesen am ${H.date(H.P.retrieved_at)}`, ['l', 'r'])}
<h2>Was nach der Abmeldung bleibt</h2>
<p>Das Finanzamt erfährt die Aufgabe über die Gemeinde (${H.src('ao138', '§ 138 AO')}). Sie geben für das letzte Jahr noch die Einkommensteuer-, Umsatzsteuer- und gegebenenfalls Gewerbesteuererklärung ab. Verkaufen Sie das Unternehmen oder nehmen Sie Wirtschaftsgüter ins Privatvermögen, entsteht ein Aufgabegewinn, den das Finanzamt gesondert erfasst. Ihre Kammermitgliedschaft nach ${H.src('ihkg2', '§ 2 IHKG')} endet; für das Jahr der Aufgabe kann ein anteiliger Beitrag bleiben.</p>
<h2>Abmelden oder ruhen lassen?</h2>
<p>Ein Gewerbe „ruht“ rechtlich nicht. Solange es angemeldet ist, bleiben Sie Mitglied der Kammer und erhalten Post vom Finanzamt. Wer nur pausiert, kann angemeldet bleiben; wer endgültig aufhört, meldet ab. Wer nur umzieht oder die Tätigkeit wechselt, braucht keine Abmeldung, sondern ${H.a('gewerbe-ummelden', 'eine Ummeldung')}.</p>`,
    faqs: (H) => [
      { q: 'Kann ich rückwirkend abmelden?', a: 'Sie können die Abmeldung nachholen und das tatsächliche Datum der Aufgabe angeben. Das Amt trägt dieses Datum ein. Die verspätete Anzeige bleibt eine Ordnungswidrigkeit, wird aber selten verfolgt. Wichtiger ist, dass Finanzamt und Kammer bis dahin von einem laufenden Betrieb ausgehen und Vorauszahlungen oder Beiträge festsetzen können.' },
      { q: 'Muss ich der IHK oder der Berufsgenossenschaft kündigen?', a: 'Nein. Beide erhalten die Abmeldung vom Gewerbeamt. Eine Kündigung ist bei Pflichtmitgliedschaften weder nötig noch möglich. Prüfen Sie aber, ob Sie freiwillige Verträge haben, etwa eine Betriebshaftpflicht oder eine freiwillige Unternehmerversicherung: die laufen weiter, bis Sie sie selbst und fristgerecht kündigen.' },
      { q: 'Wie lange muss ich Unterlagen nach der Abmeldung aufheben?', a: 'Die Aufbewahrungsfristen der Abgabenordnung gelten weiter: Bücher, Abschlüsse und Buchungsbelege acht oder zehn Jahre je nach Art, Geschäftsbriefe sechs Jahre. Die Frist beginnt mit dem Ende des Jahres, in dem die Unterlage entstanden ist. Die Abmeldung verkürzt nichts davon, auch nicht für eine aufgelöste Gesellschaft.' },
      { q: 'Reicht die Abmeldung, um meine GmbH zu beenden?', a: 'Nein. Die Abmeldung beendet nur das Gewerbe. Die GmbH selbst wird aufgelöst, abgewickelt und nach dem Sperrjahr im Handelsregister gelöscht. Bis dahin bestehen Buchführungs- und Steuerpflichten fort. Die Daten und Kosten dieser Schritte zeigt die Seite GmbH auflösen, mit dem frühesten Tag der Verteilung.' },
    ],
  },
  en: {
    slug: 'deregister-a-trade',
    nav: 'Deregister a trade',
    card: 'Closing your trade: deregister on the right day, your city’s fee and what remains afterwards.',
    title: 'Gewerbeabmeldung 2026: deregister a trade, deadline and fee',
    description: 'Gewerbeabmeldung in English: when deregistration is due, what it costs in Cologne, Munich or Hamburg, and which duties to the tax office remain afterwards.',
    h1: 'Gewerbeabmeldung: deregistering a trade, what to do by when',
    intro: 'Gewerbeabmeldung is the notice that closes a trade in Germany. Enter your last day of trading and your city: the calculator shows the deregistration date, the fee and what still follows.',
    resume: (H) => `If you give up your trade, s. 14 of the Trade Regulation Act requires you to report it at the same time, using form GewA 3. At the same time means on your last day of trading or straight after, not once the last invoice has been paid. The fee is low or nil: Cologne and Hamburg charge ${H.spanne(H.M.abmeldeGebuehr('koeln'))}, Munich ${H.spanne(H.M.abmeldeGebuehr('muenchen'))}. For Berlin, Stuttgart and Leipzig we read no amount. The municipality informs the tax office, the chamber of commerce and the accident insurer; you do not have to write to them yourself. What remains are your own duties: the tax returns for the final year stating the closing date, keeping your records and any outstanding contributions. A GmbH or UG also ends its trade by deregistering, but the company continues to exist until it is struck off the commercial register. The blocking year applies to that.`,
    body: (H) => `<h2>Gewerbeabmeldung step by step</h2>
<p>You fill in form GewA 3, online or at the counter, stating the closing date and the reason. In a partnership each partner deregisters. For a GmbH the managing director or the liquidator signs. The office issues a deregistration certificate, which you keep.</p>
${H.table(['City', 'Deregistration'], H.M.STAEDTE.map((s) => [H.M.stadt(s).name, H.spanne(H.M.abmeldeGebuehr(s))]), `City fee pages, read on ${H.date(H.P.retrieved_at)}`, ['l', 'r'])}
<h2>What remains after deregistering</h2>
<p>The tax office learns of the closure from the municipality (${H.src('ao138', 's. 138 AO')}). For the final year you still file income tax, VAT and, where relevant, trade tax returns. If you sell the business or take assets into private use, a gain on cessation arises, which the tax office records separately. Your chamber membership under ${H.src('ihkg2', 's. 2 IHKG')} ends; a pro rata fee may remain for the year of closure.</p>
<h2>Deregister or let it rest?</h2>
<p>Legally, a trade cannot “rest”. As long as it is registered, you remain a chamber member and receive letters from the tax office. If you are only pausing, you can stay registered; if you are stopping for good, deregister. If you are only moving or changing activity, you need ${H.a('gewerbe-ummelden', 'a change notice')} rather than deregistration.</p>`,
    faqs: (H) => [
      { q: 'Can I deregister retroactively?', a: 'You can file late and state the actual closing date. The office records that date. The late notice remains an administrative offence but is rarely pursued. More important: until then, the tax office and the chamber assume the business is running and may set advance payments or fees.' },
      { q: 'Do I have to cancel with the chamber or the accident insurer?', a: 'No. Both receive the deregistration from the trade office. Cancelling is neither necessary nor possible for compulsory membership. Do check for voluntary contracts, though, such as business liability insurance or voluntary accident cover: they continue until you end them yourself.' },
      { q: 'How long must I keep records after deregistering?', a: 'The retention periods of the Fiscal Code still apply: books, annual accounts and accounting vouchers for eight or ten years depending on the type, business letters for six years. The period starts at the end of the year in which the document was created. Deregistering shortens none of this.' },
      { q: 'Does deregistering end my GmbH?', a: 'No. Deregistering ends only the trade. The GmbH itself is dissolved, wound up and struck off the commercial register after the blocking year. Until then, bookkeeping and tax duties continue. The dates and costs of those steps are on the page about dissolving a GmbH.' },
    ],
  },
});
