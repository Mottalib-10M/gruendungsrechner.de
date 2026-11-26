import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const tabelle = (H: Helpers, de: boolean) => H.table(
  de ? ['Stadt', 'Einzelperson', 'GmbH oder UG', 'Ummeldung'] : ['City', 'Individual', 'GmbH or UG', 'Change'],
  H.M.STAEDTE.map((s) => [H.M.stadt(s).name, H.spanne(H.M.anmeldeGebuehr(s, 'person')), H.spanne(H.M.anmeldeGebuehr(s, 'jp')), H.spanne(H.M.ummeldeGebuehr(s))]),
  de ? `Gebühren laut Gebührenseite der Stadt, gelesen am ${H.date(H.P.retrieved_at)}` : `Fees from each city’s fee page, read on ${H.date(H.P.retrieved_at)}`,
  ['l', 'r', 'r', 'r'],
);
const koeln = (H: Helpers) => H.M.anmeldeGebuehr('koeln', 'person');

export default defineGuide({
  id: 'kosten-gewerbeanmeldung',
  group: 'gewerbe',
  order: 2,
  mini: 'gewerbekosten',
  tool: 'mini',
  miniHref: 'gewerbeschein-beantragen',
  related: ['gewerbe-anmelden', 'gewerbe-ummelden', 'gewerbe-abmelden', 'gewerbeschein-beantragen', 'einzelunternehmen-gruenden'],
  sources: ['gewBerlin', 'gewHamburg', 'gewMuenchen', 'gewKoeln', 'gewStuttgart', 'gewLeipzig', 'gewNrw'],
  de: {
    slug: 'kosten-gewerbeanmeldung',
    nav: 'Kosten Gewerbeanmeldung',
    card: 'Was die Gewerbeanmeldung in Ihrer Stadt kostet, als Einzelperson, Gesellschaft oder online.',
    title: 'Gewerbeanmeldung Kosten 2026: Gebühren in sechs Städten',
    description: 'Gewerbeanmeldung Kosten 2026: Gebühr für Einzelperson, GbR oder GmbH in Berlin, Hamburg, München, Köln, Stuttgart und Leipzig, aus der Gebührenordnung gelesen.',
    h1: 'Was kostet die Gewerbeanmeldung in Ihrer Stadt?',
    intro: (H) => `Die Kosten der Gewerbeanmeldung legt jedes Land oder jede Stadt selbst fest: in Köln zahlt eine Einzelperson ${H.spanne(koeln(H))}, in München ${H.spanne(H.M.anmeldeGebuehr('muenchen', 'person'))}. Wählen Sie Ihre Stadt und wer anmeldet: der Rechner zeigt die Gebühr von der Gebührenseite der Stadt, für Personengesellschaften je Gesellschafter.`,
    resume: (H) => `Die Gewerbeanmeldung kostet keine bundesweit einheitliche Gebühr. Jedes Land setzt sie in seiner Verwaltungsgebührenordnung fest, manche Städte innerhalb eines Rahmens. Für eine Einzelperson in Köln sind es ${H.spanne(koeln(H))}, in München liegt die Spanne bei ${H.spanne(H.M.anmeldeGebuehr('muenchen', 'person'))}. Bei einer GbR oder OHG meldet jeder Gesellschafter einzeln an, die Gebühr fällt also mehrfach an. Eine GmbH oder UG zahlt in vielen Städten einen höheren Satz und für jeden weiteren Geschäftsführer einen Zuschlag. Für Hamburg veröffentlicht die Stadt keinen Betrag für Einzelunternehmen; der Rechner zeigt dort keinen erfundenen Wert. Für Frankfurt, Hannover, Dresden und Düsseldorf haben wir die Gebührenseite nicht lesen können; diese Städte fehlen deshalb bewusst. Die Gebühr zahlen Sie bei der Anmeldung, online meist per Kartenzahlung. Braucht Ihr Gewerbe eine Erlaubnis, kommt deren eigene Gebühr dazu.`,
    body: (H) => `<h2>Gewerbeanmeldung: Kosten in den sechs gelesenen Städten</h2>
${tabelle(H, true)}
<p>„Spanne“ heißt: die Gebührenordnung erlaubt einen Rahmen, und das Amt setzt die Gebühr im Einzelfall fest. Bei Köln stützt sich der Betrag auf den ${H.src('gewNrw', 'Allgemeinen Gebührentarif in Nordrhein-Westfalen')}; die Stadt nennt ihn auf ihrer Seite.</p>
<h2>Was zusätzlich anfallen kann</h2>
<p>Für ein erlaubnisfreies Gewerbe bleibt es bei der Anmeldegebühr. Eine Zweitschrift der Bescheinigung kostet extra, in Köln und Hamburg je ${H.eur(H.M.stadt('koeln').zweitschrift ?? 0)}. Wer eine Erlaubnis braucht, zahlt dafür eine eigene Gebühr und meist ein Führungszeugnis und eine Auskunft aus dem Gewerbezentralregister: je ${H.eur(H.M.DE.gewerbe.fuehrungszeugnis)} beim Bundesamt für Justiz. Dazu mehr auf ${H.a('gewerbeschein-beantragen', 'Gewerbeschein und Erlaubnis')}.</p>
<h2>Online oder am Schalter</h2>
<p>Viele Städte nehmen die Anzeige über ein Online-Portal an. Berlin verlangt online einen niedrigeren Betrag (${H.spanne(H.M.anmeldeGebuehr('berlin', 'person', 1, 1, true))}) als am Schalter. In den übrigen gelesenen Städten ist die Gebühr gleich.</p>
<h2>Warum Ihre Stadt fehlen kann</h2>
<p>Wir zeigen nur Beträge, deren Quelle wir gelesen haben. Ihre Stadt nicht dabei? Die Gebühr steht auf der Seite „Gewerbeanmeldung“ Ihrer Stadt oder in der Verwaltungsgebührenordnung Ihres Landes.</p>`,
    faqs: (H) => [
      { q: 'Zahlt bei einer GbR jeder Gesellschafter die volle Gebühr?', a: 'In der Regel ja. Gewerbetreibende einer GbR oder OHG sind die Gesellschafter selbst, nicht die Gesellschaft. Jeder erstattet seine eigene Anzeige, und die Gebühr fällt pro Person an. Hamburg weist das ausdrücklich so aus. Manche Ämter bearbeiten die Anzeigen gemeinsam, die Gebühr bleibt trotzdem pro Gesellschafter.' },
      { q: 'Kostet die Gewerbeanmeldung in Hamburg nichts?', a: 'Das wissen wir nicht. Die Seite der Stadt nennt Gebühren für Gesellschafter und Zweitschrift, aber keinen Betrag für Einzelunternehmen. Wir zeigen dort deshalb „kein veröffentlichter Betrag“. Fragen Sie beim zuständigen Bezirksamt nach, bevor Sie in Ihrer Planung mit null Euro rechnen.' },
      { q: 'Kann ich die Gebühr von der Steuer absetzen?', a: 'Ja. Die Gebühr ist eine Betriebsausgabe Ihres Unternehmens, auch wenn sie vor dem ersten Umsatz anfällt. Bewahren Sie den Zahlungsbeleg oder den Gebührenbescheid auf. Das gilt ebenso für Führungszeugnis, Registerauskunft und eine spätere Ummeldung. Fällt die Gebühr vor der Gründung einer GmbH an, kann die Gesellschaft sie als Gründungsaufwand übernehmen, wenn die Satzung das vorsieht.' },
      { q: 'Warum ist eine GmbH teurer als eine Einzelperson?', a: 'Weil das Amt mehr prüft: die Gesellschaft, ihren Registerauszug und jeden Geschäftsführer, für den es eine eigene Auskunft einholt. In Köln und Berlin gibt es deshalb einen Zuschlag für jeden weiteren Vertreter. Der Rechner fragt danach, sobald Sie GmbH oder UG wählen.' },
    ],
  },
  en: {
    slug: 'trade-registration-cost',
    nav: 'Trade registration cost',
    card: 'What registering a trade costs in your city, as an individual, a partnership or online.',
    title: 'Gewerbeanmeldung cost 2026: trade registration fees by city',
    description: 'Gewerbeanmeldung cost 2026: the fee for an individual, a partnership or a GmbH in Berlin, Hamburg, Munich, Cologne, Stuttgart and Leipzig, from the fee rules.',
    h1: 'What does registering a trade cost in your city?',
    intro: (H) => `Gewerbeanmeldung cost, the fee for registering a trade, is set by each state or city: one person pays ${H.spanne(koeln(H))} in Cologne and ${H.spanne(H.M.anmeldeGebuehr('muenchen', 'person'))} in Munich. Choose your city and who registers: the calculator shows the fee from the city’s fee page, per partner for partnerships.`,
    resume: (H) => `Registering a trade in Germany has no single national fee. Each state sets it in its administrative fee rules, some cities within a range. For an individual in Cologne it is ${H.spanne(koeln(H))}; in Munich the range is ${H.spanne(H.M.anmeldeGebuehr('muenchen', 'person'))}. In a GbR or OHG each partner registers separately, so the fee is charged several times. A GmbH or UG pays a higher rate in many cities, with a surcharge for each further managing director. Hamburg publishes no amount for sole traders; the calculator shows no invented figure there. We could not read the fee pages of Frankfurt, Hanover, Dresden and Düsseldorf, so those cities are left out on purpose. You pay the fee when you register, online usually by card. If your trade needs a licence, its own fee comes on top.`,
    body: (H) => `<h2>Gewerbeanmeldung cost in the six cities we read</h2>
${tabelle(H, false)}
<p>A range means the fee rules allow a bracket and the office sets the fee case by case. Cologne’s figure rests on the ${H.src('gewNrw', 'general fee tariff of North Rhine-Westphalia')}, which the city quotes on its page.</p>
<h2>What may come on top</h2>
<p>For a trade without a licence, the registration fee is all. A duplicate certificate costs extra: ${H.eur(H.M.stadt('koeln').zweitschrift ?? 0)} in Cologne and Hamburg. If you need a licence, it has its own fee, and usually a certificate of good conduct and an extract from the central trade register: ${H.eur(H.M.DE.gewerbe.fuehrungszeugnis)} each from the Federal Office of Justice. See ${H.a('gewerbeschein-beantragen', 'trade licences and permits')}.</p>
<h2>Online or at the counter</h2>
<p>Many cities accept the notice through an online portal. Berlin charges less online (${H.spanne(H.M.anmeldeGebuehr('berlin', 'person', 1, 1, true))}) than at the counter. In the other cities we read the fee is the same.</p>
<h2>Why your city may be missing</h2>
<p>We only show amounts whose source we have read. If your city is not listed, its fee is on the city’s “Gewerbeanmeldung” page or in your state’s administrative fee rules.</p>`,
    faqs: (H) => [
      { q: 'Does every partner of a GbR pay the full fee?', a: 'As a rule, yes. In a GbR or OHG the traders are the partners themselves, not the partnership. Each files a separate notice, and the fee is charged per person. Hamburg states this explicitly. Some offices process the notices together, but the fee remains per partner.' },
      { q: 'Is registering a trade free in Hamburg?', a: 'We do not know. The city’s page lists fees for partners and duplicates, but no amount for sole traders. That is why we show “no published fee” there. Ask the competent district office before you plan with a fee of zero euros.' },
      { q: 'Can I deduct the fee from my taxes?', a: 'Yes. The fee is a business expense, even if it is paid before your first sale. Keep the receipt or the fee notice. The same applies to the certificate of good conduct, the register extract and a later change of registration.' },
      { q: 'Why does a GmbH pay more than an individual?', a: 'Because the office checks more: the company, its register extract and each managing director, for whom it obtains a separate record. Cologne and Berlin therefore add a surcharge for each further representative. The calculator asks for this as soon as you choose GmbH or UG.' },
    ],
  },
});
