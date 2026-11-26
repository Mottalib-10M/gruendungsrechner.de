import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const A = (H: Helpers) => H.M.AT;
const g = (H: Helpers, neufoeg: boolean, elektronisch = true) => H.M.atGmbh({ neufoeg, elektronisch });

export default defineGuide({
  id: 'gmbh-gruenden-oesterreich',
  group: 'alpen',
  order: 50,
  mini: 'atgmbh',
  tool: 'mini',
  miniHref: 'stammkapital-gmbh',
  related: ['gesbr-gruenden', 'stammkapital-gmbh', 'gmbh-gruendung-kosten', 'gmbh-aufloesen'],
  sources: ['atGmbhg', 'atFlexkapgg', 'atGgg', 'atNeufoeg', 'atKstg'],
  de: {
    slug: 'gmbh-gruenden-oesterreich',
    nav: 'GmbH in Österreich',
    card: 'Firmenbuchgebühren, NeuFöG-Befreiung und Mindest-KöSt für Ihre GmbH oder FlexCo in Österreich.',
    title: 'GmbH gründen Österreich 2026: Firmenbuch, NeuFöG, KöSt',
    description: 'GmbH gründen in Österreich 2026: Gerichtsgebühren beim Firmenbuch mit und ohne NeuFöG, vereinfachte Gründung ohne Notariatsakt, Mindest-KöSt und Bareinzahlung.',
    h1: 'GmbH in Österreich gründen: was das Firmenbuch kostet',
    intro: 'Eine GmbH in Österreich gründen heißt: Stammkapital einzahlen und ins Firmenbuch eintragen lassen; wer neu gründet, zahlt dafür mit dem bestätigten NeuFöG-Formular keine Gerichtsgebühren. Wählen Sie den Gründungsweg und ob Sie als Neugründerin befreit sind: der Rechner zeigt die Gerichtsgebühren, die Bareinzahlung und die jährliche Mindest-Körperschaftsteuer.',
    resume: (H) => `Eine GmbH in Österreich braucht seit 2024 ein Stammkapital von ${H.eur(A(H).gmbh.stammkapitalMin)}, davon mindestens ${H.eur(A(H).gmbh.barMin)} bar eingezahlt. Das Firmenbuchgericht verlangt eine Eintragungsgebühr von ${H.eur(A(H).firmenbuch.eintragungGmbh)} und eine Eingabengebühr von ${H.eur(A(H).firmenbuch.eingabeGmbh)}, bei Papiereingabe mehr. Wer neu gründet und das Formular nach dem Neugründungs-Förderungsgesetz vorlegt, zahlt beide nicht: die Gerichtsgebühren sinken dann auf ${H.eur(g(H, true).firmenbuch)}. Das bestätigte Formular muss spätestens ${A(H).neufoegFrist} Tage nach dem Antrag beim Gericht sein. Gründet eine einzige Person, die zugleich einzige Geschäftsführerin ist, kann sie den vereinfachten Weg nach § 9a GmbHG wählen: ohne Notariatsakt, mit einer Erklärung bei der Bank. Sonst beurkundet ein Notar den Gesellschaftsvertrag; ein amtlicher Pauschaltarif für dieses Honorar lag uns nicht vor, der Rechner zeigt es deshalb nicht. Jede GmbH zahlt außerdem eine Mindestkörperschaftsteuer von ${H.eur(A(H).mindestKoest.jahr)} im Jahr, auch ohne Gewinn.`,
    body: (H) => `<h2>GmbH in Österreich gründen: Gerichtsgebühren beim Firmenbuch</h2>
${H.table(['Fall', 'Eintragung', 'Eingabe', 'Zusammen'], [
  ['Ohne NeuFöG, elektronisch', H.eur(g(H, false).eintragung), H.eur(g(H, false).eingabe), H.eur(g(H, false).firmenbuch)],
  ['Ohne NeuFöG, Papier', H.eur(g(H, false, false).eintragung), H.eur(g(H, false, false).eingabe), H.eur(g(H, false, false).firmenbuch)],
  ['Mit NeuFöG, elektronisch', H.eur(g(H, true).eintragung), H.eur(g(H, true).eingabe), H.eur(g(H, true).firmenbuch)],
], `${H.src('atGgg', 'Gerichtsgebührengesetz, Tarifpost 10')}, Stand seit 1. August 2026`, ['l', 'r', 'r', 'r'])}
<p>Die Eintragungsgebühr wurde zum 1. August 2026 angehoben; für 2027 ist keine neue Verordnung veröffentlicht. Die Befreiung nach ${H.src('atNeufoeg', '§ 1 NeuFöG')} umfasst die Gerichtsgebühren für die Eintragungen; nach Anmerkung 8 zur Tarifpost 10 gilt das samt den Eingabengebühren. Die Neugründung muss durch das amtliche Formular bestätigt sein; es darf bis spätestens ${A(H).neufoegFrist} Tage nach dem Antrag beim Gericht einlangen, wenn Sie die Befreiung im Antrag ausdrücklich beanspruchen und das Nachreichen ankündigen.</p>
<h2>GmbH oder FlexCo</h2>
<p>Die Flexible Kapitalgesellschaft nach dem ${H.src('atFlexkapgg', 'FlexKapGG')} hat dasselbe Mindestkapital, erlaubt aber Anteile ab einem Euro und Unternehmenswert-Anteile für Mitarbeitende. Bei der GmbH muss jede Stammeinlage mindestens ${H.eur(A(H).gmbh.einlageMin)} betragen. Die Firmenbuchgebühren sind für beide gleich.</p>
<h2>Mindest-KöSt</h2>
<p>Nach ${H.src('atKstg', '§ 24 Abs. 4 KStG 1988')} zahlt jede GmbH mindestens ${H.eur(A(H).mindestKoest.jahr)} Körperschaftsteuer im Jahr, vierteljährlich ${H.eur(A(H).mindestKoest.quartal)}. Die Mindest-KöSt wird mit späteren Gewinnen verrechnet.</p>
<h2>Was der Rechner nicht enthält</h2>
<p>Das Honorar des Notars beim Weg mit Notariatsakt, Bankspesen für das Gründungskonto und die Kosten der Beratung fehlen bewusst: dafür haben wir keine amtliche Quelle gelesen. Auch die Gewerbeanmeldung ist nicht Teil der Rechnung; sie ist in Österreich gebührenfrei.</p>
<p>Wie viel vor der Eintragung einzuzahlen ist, vergleicht ${H.a('stammkapital-gmbh', 'der Stammkapitalrechner')} für alle drei Länder.</p>`,
    faqs: (H) => [
      { q: 'Für wen gilt die vereinfachte Gründung ohne Notar?', a: 'Nur für eine Ein-Personen-GmbH, deren Gesellschafterin zugleich einzige Geschäftsführerin ist und die Mustersatzung verwendet. Die Identität prüft dann die Bank bei der Einzahlung des Stammkapitals. Die Gründungskosten, die die Gesellschaft tragen darf, sind in diesem Fall gesetzlich gedeckelt; der Rechner zeigt den Betrag.' },
      { q: 'Wer bestätigt die Neugründung nach dem NeuFöG?', a: `Die Wirtschaftskammer oder eine andere gesetzliche Berufsvertretung berät die Gründerin und bestätigt das Formular; bei Gründungen über das Unternehmensserviceportal genügt auch eine Erklärung dort. Ohne diese Bestätigung fallen die Gebühren voll an. Legen Sie das Formular mit der Eingabe vor oder kündigen Sie es im Antrag an und reichen Sie es binnen ${A(H).neufoegFrist} Tagen nach.` },
      { q: 'Muss ich die Mindest-KöSt auch im ersten Jahr zahlen?', a: 'Ja, ab dem ersten Quartal nach der Eintragung, auch ohne Umsatz. Die Zahlungen gehen aber nicht verloren: sie werden als Guthaben vorgetragen und mit der Körperschaftsteuer späterer Jahre verrechnet, sobald die GmbH Gewinn macht. Erst bei Auflösung ohne Gewinn ist das Geld endgültig weg.' },
      { q: 'Braucht die GmbH in Österreich eine Gewerbeberechtigung?', a: 'Wenn sie ein Gewerbe ausübt, ja. Die Gewerbeanmeldung selbst ist in Österreich gebührenfrei. Für reglementierte Gewerbe braucht die GmbH einen gewerberechtlichen Geschäftsführer mit Befähigungsnachweis. Die Anmeldung erfolgt nach der Eintragung im Firmenbuch, meist online über das Gewerbeinformationssystem Austria. Die Gewerbebehörde prüft dabei auch den gewerberechtlichen Geschäftsführer.' },
    ],
  },
  en: {
    slug: 'austria-gmbh-formation-cost',
    nav: 'GmbH in Austria',
    card: 'Company register fees, NeuFöG exemption and minimum corporate tax for your GmbH or FlexCo in Austria.',
    title: 'GmbH gründen Österreich 2026: register fees, NeuFöG, tax',
    description: 'Forming an Austrian GmbH in 2026: company register fees with and without NeuFöG, simplified formation without a notarial deed, minimum corporate tax and cash.',
    h1: 'GmbH gründen in Österreich: what the company register costs',
    intro: 'GmbH gründen in Österreich, forming a GmbH in Austria, means paying in the share capital and entering the company register; new founders with the confirmed NeuFöG form pay no court fees for it. Choose the route and whether you qualify as a new founder: the calculator shows the court fees, the cash payment and the minimum corporate tax.',
    resume: (H) => `Since 2024 an Austrian GmbH needs share capital of ${H.eur(A(H).gmbh.stammkapitalMin)}, of which at least ${H.eur(A(H).gmbh.barMin)} must be paid in cash. The company register court charges a registration fee of ${H.eur(A(H).firmenbuch.eintragungGmbh)} and a filing fee of ${H.eur(A(H).firmenbuch.eingabeGmbh)}, more for paper filings. If you form a new business and submit the form under the New Business Promotion Act (NeuFöG), you pay neither: court fees then fall to ${H.eur(g(H, true).firmenbuch)}. The confirmed form must reach the court no later than ${A(H).neufoegFrist} days after the application. If one person forms the company and is also the sole managing director, the simplified route under § 9a of the Austrian GmbH Act is open: no notarial deed, with a declaration at the bank. Otherwise a notary records the articles; we had no official flat tariff for that fee, so the calculator does not show it. Every GmbH also pays minimum corporate tax of ${H.eur(A(H).mindestKoest.jahr)} a year, even without profit.`,
    body: (H) => `<h2>GmbH gründen in Österreich: company register court fees</h2>
${H.table(['Case', 'Registration', 'Filing', 'Total'], [
  ['Without NeuFöG, electronic', H.eur(g(H, false).eintragung), H.eur(g(H, false).eingabe), H.eur(g(H, false).firmenbuch)],
  ['Without NeuFöG, paper', H.eur(g(H, false, false).eintragung), H.eur(g(H, false, false).eingabe), H.eur(g(H, false, false).firmenbuch)],
  ['With NeuFöG, electronic', H.eur(g(H, true).eintragung), H.eur(g(H, true).eingabe), H.eur(g(H, true).firmenbuch)],
], `${H.src('atGgg', 'Court Fees Act, tariff item 10')}, in force since 1 August 2026`, ['l', 'r', 'r', 'r'])}
<p>The registration fee was raised on 1 August 2026; no new ordinance has been published for 2027. The exemption under ${H.src('atNeufoeg', '§ 1 NeuFöG')} covers court fees for the entries; under note 8 to tariff item 10 this includes the filing fees. The new formation must be confirmed on the official form; it may reach the court up to ${A(H).neufoegFrist} days after the application if you expressly claim the exemption in the application and announce that the form will follow.</p>
<h2>GmbH or FlexCo</h2>
<p>The flexible company under the ${H.src('atFlexkapgg', 'FlexKapGG')} has the same minimum capital but allows shares from one euro and enterprise value shares for staff. In a GmbH each contribution must be at least ${H.eur(A(H).gmbh.einlageMin)}. Company register fees are the same for both.</p>
<h2>Minimum corporate tax</h2>
<p>Under ${H.src('atKstg', '§ 24(4) KStG 1988')} every GmbH pays at least ${H.eur(A(H).mindestKoest.jahr)} corporate tax a year, ${H.eur(A(H).mindestKoest.quartal)} a quarter. Minimum tax is set off against later profits.</p>
<p>How much must be paid in before registration is compared for all three countries by ${H.a('stammkapital-gmbh', 'the share capital calculator')}.</p>`,
    faqs: (H) => [
      { q: 'Who can use the simplified formation without a notary?', a: 'Only a single-member GmbH whose shareholder is also the sole managing director and uses the model articles. The bank then checks identity when the share capital is paid in. The formation costs the company may bear are capped by law in this case; the calculator shows the amount.' },
      { q: 'Who confirms a new formation under the NeuFöG?', a: `The economic chamber or another statutory professional body advises the founder and confirms the form; for formations through the business service portal a declaration there is enough. Without this confirmation the fees are charged in full. Submit the form with the filing, or announce it in the application and send it within ${A(H).neufoegFrist} days.` },
      { q: 'Must I pay minimum corporate tax in the first year?', a: 'Yes, from the first quarter after registration, even without turnover. The payments are not lost, though: they are carried forward as a credit and set off against corporate tax in later years once the GmbH makes a profit. Only on dissolution without profit is the money gone for good.' },
      { q: 'Does an Austrian GmbH need a trade licence?', a: 'If it carries on a trade, yes. Registering a trade is free of charge in Austria. For regulated trades the GmbH needs a trade law managing director with a certificate of competence. Registration follows entry in the company register, usually online through the trade information system.' },
    ],
  },
});
