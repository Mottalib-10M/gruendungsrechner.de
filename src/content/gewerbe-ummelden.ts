import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const tab = (H: Helpers, de: boolean) => H.table(
  de ? ['Stadt', 'Ummeldung', 'Abmeldung'] : ['City', 'Change notice', 'Deregistration'],
  H.M.STAEDTE.map((s) => [H.M.stadt(s).name, H.spanne(H.M.ummeldeGebuehr(s)), H.spanne(H.M.abmeldeGebuehr(s))]),
  de ? `Gebührenseiten der Städte, gelesen am ${H.date(H.P.retrieved_at)}` : `City fee pages, read on ${H.date(H.P.retrieved_at)}`,
  ['l', 'r', 'r'],
);

export default defineGuide({
  id: 'gewerbe-ummelden',
  group: 'gewerbe',
  order: 6,
  mini: 'ummeldung',
  tool: 'mini',
  miniHref: 'gewerbe-abmelden',
  related: ['gewerbe-abmelden', 'kosten-gewerbeanmeldung', 'gewerbe-anmelden', 'handelsregistereintrag', 'gmbh-gruenden'],
  sources: ['gewo14', 'gewHamburg', 'gewMuenchen', 'gewKoeln'],
  de: {
    slug: 'gewerbe-ummelden',
    nav: 'Gewerbe ummelden',
    card: 'Umzug, neue Tätigkeit, neue Rechtsform: Ummeldung, Abmeldung oder neue Anmeldung?',
    title: 'Gewerbe ummelden 2026: Umzug, Tätigkeit, Rechtsform, Kosten',
    description: 'Gewerbe ummelden 2026: welches Formular bei Umzug, neuer Tätigkeit oder Wechsel zur GmbH gilt und was die Ummeldung in Köln, München und Hamburg kostet.',
    h1: 'Gewerbe ummelden: welches Formular für Ihre Änderung?',
    intro: 'Wählen Sie, was sich ändert, und Ihre Stadt: der Rechner sagt, ob eine Ummeldung reicht oder ob Sie ab- und neu anmelden müssen.',
    resume: (H) => `Ändert sich an Ihrem Gewerbe etwas Wesentliches, verlangt § 14 GewO eine neue Anzeige, und zwar gleichzeitig mit der Änderung. Die Gewerbeanzeigeverordnung kennt drei Vordrucke: die Anmeldung (GewA 1), die Ummeldung (GewA 2) und die Abmeldung (GewA 3). Eine Ummeldung genügt, wenn Sie innerhalb derselben Gemeinde umziehen, Ihre Tätigkeit wechseln oder ausdehnen, oder wenn sich der eingetragene Firmenname ändert. Ziehen Sie in eine andere Gemeinde, melden Sie bei der alten ab und bei der neuen an. Wechseln Sie die Rechtsform, etwa vom Einzelunternehmen zur GmbH, entsteht ein neuer Gewerbetreibender: Sie melden Ihr Einzelunternehmen ab, und die GmbH meldet ihr Gewerbe neu an. Die Ummeldung kostet in Köln ${H.spanne(H.M.ummeldeGebuehr('koeln'))}, in München ${H.spanne(H.M.ummeldeGebuehr('muenchen'))} und in Hamburg ${H.spanne(H.M.ummeldeGebuehr('hamburg'))}. Für Berlin, Stuttgart und Leipzig nennt die gelesene Seite keinen Betrag für die Ummeldung.`,
    body: (H) => `<h2>Gewerbe ummelden: welche Änderung welche Anzeige auslöst</h2>
${H.table(['Änderung', 'Anzeige'], [
  ['Umzug in derselben Gemeinde', 'Ummeldung'],
  ['Umzug in eine andere Gemeinde', 'Abmeldung alt, Anmeldung neu'],
  ['Neue oder zusätzliche Tätigkeit', 'Ummeldung'],
  ['Tätigkeit teilweise aufgegeben', 'Ummeldung'],
  ['Neue Rechtsform, neue Gesellschafter einer GbR', 'Abmeldung und neue Anmeldung'],
], 'Nach § 14 GewO und den Vordrucken der Gewerbeanzeigeverordnung', ['l', 'l'])}
<p>Ein neuer Gesellschafter in einer GbR meldet selbst an, weil er Gewerbetreibender wird; der ausscheidende meldet ab. Bei einer GmbH bleibt die Gesellschaft dieselbe: ein Wechsel der Geschäftsführung ist eine Ummeldung, im Handelsregister aber eine eigene Eintragung, deren Kosten ${H.a('handelsregistereintrag', 'der Registerrechner')} zeigt.</p>
<h2>Was es kostet</h2>
${tab(H, true)}
<p>Die Gebühren stammen aus der Gebührenseite der jeweiligen Stadt. Fehlt ein Betrag, hat die Stadt ihn auf der gelesenen Seite nicht veröffentlicht.</p>
<h2>Wer informiert wird</h2>
<p>Wie bei der ersten Anmeldung leitet die Gemeinde die Ummeldung an Finanzamt, Kammer und Berufsgenossenschaft weiter. Ändert sich die Anschrift, prüfen Sie trotzdem selbst, ob ein anderes Finanzamt zuständig wird; das neue fordert Sie gegebenenfalls zu Angaben auf.</p>`,
    faqs: (H) => [
      { q: 'Muss ich ummelden, wenn ich nur privat umziehe?', a: 'Nur wenn sich die Betriebsstätte ändert. Führen Sie Ihr Gewerbe von der Wohnung aus, ist die neue Wohnung die neue Betriebsstätte, und Sie melden um oder in der neuen Gemeinde an. Haben Sie ein Büro, das bleibt, ändert der private Umzug am Gewerbe nichts; dem Finanzamt teilen Sie die neue Adresse trotzdem mit.' },
      { q: 'Reicht eine Ummeldung, wenn ich meine GbR zur GmbH mache?', a: 'Nein. Die GmbH ist eine neue Person und meldet ihr Gewerbe selbst an, sobald sie eingetragen ist. Die Gesellschafter der GbR melden ihre bisherigen Gewerbe ab. Das kostet zweimal Gebühr, ist aber rechtlich zwingend, weil der Gewerbetreibende wechselt und nicht nur ein Merkmal seines Betriebs.' },
      { q: 'Kann ich zwei verschiedene Tätigkeiten in einer Anmeldung führen?', a: 'Ja. Eine Anmeldung kann mehrere Tätigkeiten aufzählen. Kommt später eine hinzu, ist das eine Ummeldung, keine zweite Anmeldung. Wichtig ist eine genaue Beschreibung, denn das Amt prüft danach, ob für eine der Tätigkeiten eine Erlaubnis oder ein Handwerkseintrag nötig ist.' },
      { q: 'Was passiert, wenn ich die Ummeldung vergesse?', a: 'Auch die verspätete Ummeldung ist eine Ordnungswidrigkeit nach der Gewerbeordnung. Praktisch wichtiger: Briefe von Kammer und Finanzamt gehen an die alte Anschrift, Fristen laufen trotzdem. Holen Sie die Anzeige deshalb nach, sobald Sie es bemerken, und geben Sie das tatsächliche Datum der Änderung an.' },
    ],
  },
  en: {
    slug: 'change-trade-registration',
    nav: 'Change trade registration',
    card: 'Moving, new activity, new legal form: change notice, deregistration or a fresh registration?',
    title: 'Gewerbe ummelden 2026: change your trade registration',
    description: 'Gewerbe ummelden in English: which form applies when you move, change activity or switch to a GmbH, and what a change costs in Cologne, Munich and Hamburg.',
    h1: 'Gewerbe ummelden: which form for your change?',
    intro: 'Gewerbe ummelden means changing your German trade registration. Choose what changes and your city: the calculator tells you whether a change notice is enough or whether you must close and register again.',
    resume: (H) => `When something essential about your trade changes, s. 14 of the Trade Regulation Act requires a new notice, at the same time as the change. The Trade Notification Ordinance has three forms: registration (GewA 1), change (GewA 2) and deregistration (GewA 3). A change notice is enough if you move within the same municipality, change or extend your activity, or if your registered business name changes. If you move to another municipality, you deregister with the old one and register with the new one. If you change legal form, for instance from sole trader to GmbH, a new trader comes into being: you close your sole business and the GmbH registers its own trade. A change notice costs ${H.spanne(H.M.ummeldeGebuehr('koeln'))} in Cologne, ${H.spanne(H.M.ummeldeGebuehr('muenchen'))} in Munich and ${H.spanne(H.M.ummeldeGebuehr('hamburg'))} in Hamburg. For Berlin, Stuttgart and Leipzig the page we read gives no amount for a change notice, so we leave it open.`,
    body: (H) => `<h2>Gewerbe ummelden: which change triggers which notice</h2>
${H.table(['Change', 'Notice'], [
  ['Moving within the same municipality', 'Change notice'],
  ['Moving to another municipality', 'Deregister old, register new'],
  ['New or additional activity', 'Change notice'],
  ['Part of the activity given up', 'Change notice'],
  ['New legal form, new partners in a GbR', 'Deregister and register again'],
], 'Under s. 14 GewO and the forms of the Trade Notification Ordinance', ['l', 'l'])}
<p>A new partner in a GbR registers personally, because they become a trader; the departing partner deregisters. In a GmbH the company stays the same: a change of director is a change notice for the trade office, but a separate entry in the commercial register, whose cost is shown by ${H.a('handelsregistereintrag', 'the register calculator')}.</p>
<h2>What it costs</h2>
${tab(H, false)}
<p>The fees come from each city’s fee page. Where an amount is missing, the city did not publish it on the page we read.</p>
<h2>Who is informed</h2>
<p>As with the first registration, the municipality forwards the change to the tax office, the chamber and the accident insurer. If your address changes, still check whether a different tax office becomes responsible; the new one will ask you for details if needed.</p>`,
    faqs: (H) => [
      { q: 'Do I need to file a change if I only move home?', a: 'Only if the place of business changes. If you run the trade from home, the new flat is the new place of business, and you file a change or register in the new municipality. If you have an office that stays, moving home changes nothing for the trade; still tell the tax office your new address.' },
      { q: 'Is a change notice enough when my GbR becomes a GmbH?', a: 'No. The GmbH is a new person and registers its own trade once it is entered in the register. The partners of the GbR deregister their previous trades. That means two fees, but it is legally required, because the trader changes, not merely a feature of the business.' },
      { q: 'Can one registration cover two different activities?', a: 'Yes. One registration can list several activities. If one is added later, that is a change notice, not a second registration. Describe each activity precisely, because the office checks whether any of them needs a licence or an entry in the crafts register.' },
      { q: 'What happens if I forget the change notice?', a: 'A late change notice is also an administrative offence under the Trade Regulation Act. More importantly in practice, letters from the chamber and the tax office go to the old address, and deadlines still run. File the notice as soon as you notice, stating the actual date of the change.' },
    ],
  },
});
