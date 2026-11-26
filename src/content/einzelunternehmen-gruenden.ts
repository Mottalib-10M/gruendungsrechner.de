import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ek = (H: Helpers) => H.M.eintragungEk();

export default defineGuide({
  id: 'einzelunternehmen-gruenden',
  group: 'start',
  order: 15,
  mini: 'ekkosten',
  tool: 'mini',
  miniHref: 'kleingewerbe-anmelden',
  related: ['kleingewerbe-anmelden', 'kosten-gewerbeanmeldung', 'firma-gruenden', 'handelsregistereintrag'],
  sources: ['hgb29', 'gnotkg105', 'gnotkgKV', 'hreggebv', 'gewKoeln'],
  de: {
    slug: 'einzelunternehmen-gruenden',
    nav: 'Einzelunternehmen gründen',
    card: 'Was Ihr Einzelunternehmen kostet: Gewerbeamt Ihrer Stadt, mit oder ohne Eintragung als e.K.',
    title: 'Einzelunternehmen gründen 2026: Kosten mit oder ohne e.K.',
    description: 'Einzelunternehmen gründen 2026: Kosten der Gewerbeanmeldung in Ihrer Stadt und, wenn Sie Kaufmann sind, von Notar und Handelsregister für das e.K. im Detail.',
    h1: 'Einzelunternehmen gründen: was es wirklich kostet',
    intro: 'Ein Einzelunternehmen gründen Sie mit der Gewerbeanmeldung, auf Wunsch mit Eintrag als e.K. Wählen Sie Ihre Stadt und ob Sie als eingetragener Kaufmann ins Handelsregister gehen: der Rechner addiert Gewerbeamt, Notar und Registergericht.',
    resume: (H) => `Das Einzelunternehmen ist die günstigste Rechtsform: es gibt kein Stammkapital, keinen Gesellschaftsvertrag und für Kleingewerbetreibende keinen Notar. Die einzige Gebühr ist die der Gewerbeanmeldung, in Köln ${H.spanne(H.M.anmeldeGebuehr('koeln', 'person'))}. Freiberufler zahlen nicht einmal diese. Teurer wird es, wenn Ihr Betrieb ein Handelsgewerbe ist oder Sie sich freiwillig als eingetragener Kaufmann eintragen lassen. Dann beglaubigt ein Notar die Anmeldung zum Handelsregister, und das Registergericht trägt Sie ein. Der Rechner dieser Seite ergibt dafür ${H.eur(ek(H).gesamt, 2)}: ${H.eur(ek(H).notarBrutto, 2)} für den Notar mit Umsatzsteuer und ${H.eur(ek(H).registerSumme, 2)} für das Gericht. Der Notar rechnet mit einem festen Geschäftswert, weil das Gesetz für die Erstanmeldung eines Einzelkaufmanns einen Wert vorgibt. Der Gesamtbetrag ist deshalb für jeden Kaufmann gleich, unabhängig vom Umsatz. Was das Einzelunternehmen nicht kostet, ist Kapital: dafür haften Sie mit allem, was Sie besitzen.`,
    body: (H) => `<h2>Einzelunternehmen gründen: die Posten beim e.K.</h2>
${H.table(['Posten', 'Betrag'], [
  ['Notar netto (Entwurf und Beglaubigung, XML, Pauschale)', H.eur(ek(H).notarNetto, 2)],
  ['Umsatzsteuer', H.eur(ek(H).ust, 2)],
  ['Registergericht (Eintragung und Bereitstellung)', H.eur(ek(H).registerSumme, 2)],
  ['<strong>Zusammen</strong>', `<strong>${H.eur(ek(H).gesamt, 2)}</strong>`],
], 'Erstanmeldung eines Einzelkaufmanns, gerechnet mit dem Rechner dieser Seite', ['l', 'r'])}
<p>Den Geschäftswert für die Anmeldung eines Einzelkaufmanns legt ${H.src('gnotkg105', '§ 105 Abs. 3 GNotKG')} fest. Auf den Wert wendet der Notar die halbe Gebühr für den Entwurf der Anmeldung an, dazu die Gebühr für die XML-Daten nach dem ${H.src('gnotkgKV', 'Kostenverzeichnis')}. Das Gericht berechnet die Eintragung nach dem ${H.src('hreggebv', 'Gebührenverzeichnis der HRegGebV')} und ein Drittel davon für die Bereitstellung der Daten.</p>
<h2>Wann sich die Eintragung lohnt</h2>
<p>Pflicht ist sie nur, wenn Ihr Betrieb einen kaufmännischen Geschäftsbetrieb braucht, wie ${H.a('kleingewerbe-anmelden', 'der Kaufmann-Test')} zeigt. Freiwillig lohnt sie sich, wenn Sie unter einem Firmennamen auftreten wollen, der nicht Ihr eigener ist, oder wenn Kunden einen Registereintrag erwarten. Mit der Eintragung kommen Bilanzpflicht, sofern Sie die Grenzen überschreiten, und die strengeren Regeln des Handelsrechts.</p>
<h2>Was nicht im Rechner steht</h2>
<p>Laufende Kosten wie Buchhaltung, Versicherungen oder Kammerbeitrag gehören nicht zur Gründung. Die Dokumentenpauschale des Notars für Kopien beträgt meist wenige Euro. Auch die Gebühr für Registerabrufe, die der Notar weiterberechnet, ist nicht enthalten.</p>`,
    faqs: (H) => [
      { q: 'Muss ich als Einzelunternehmer einen Firmennamen haben?', a: 'Nein. Ohne Eintragung treten Sie unter Ihrem Vor- und Nachnamen auf und dürfen eine Geschäftsbezeichnung hinzufügen, etwa „Maria Schulz, Grafikdesign“. Eine reine Fantasiebezeichnung als Firma dürfen nur eingetragene Kaufleute führen, mit dem Zusatz „e.K.“. Auf Rechnungen und im Impressum muss Ihr voller Name stehen.' },
      { q: 'Wie lange dauert die Eintragung als e.K.?', a: 'Den Notartermin bekommen Sie meist binnen weniger Tage, die Anmeldung schickt der Notar elektronisch ans Gericht. Die Eintragung folgt oft in ein bis drei Wochen, je nach Amtsgericht. Sie dürfen schon vorher arbeiten; die Kaufmannseigenschaft hängt bei einem Handelsgewerbe nicht vom Eintrag ab.' },
      { q: 'Kann das Gewerbeamt die Gebühr erlassen?', a: 'Grundsätzlich nicht, die Gebühr folgt aus der Gebührenordnung. Manche Länder sehen Ermäßigungen in Härtefällen vor, etwa für Empfänger von Sozialleistungen, die sich selbstständig machen. Fragen Sie beim Amt nach, bevor Sie die Anzeige einreichen, und legen Sie den Nachweis gleich bei.' },
      { q: 'Kostet die Löschung des e.K. später wieder?', a: 'Beim Notar ja, für die Beglaubigung der Anmeldung. Das Registergericht verlangt für das Erlöschen der Firma eines Einzelkaufmanns keine Gebühr. Was eine spätere Änderung oder Löschung genau kostet, berechnet der Rechner für Handelsregistereinträge, mit denselben Gebührentabellen wie hier und mit jedem einzelnen Posten.' },
    ],
  },
  en: {
    slug: 'sole-trader-cost',
    nav: 'Sole trader cost',
    card: 'What your sole trader business costs: your city’s trade office, with or without e.K. registration.',
    title: 'Einzelunternehmen 2026: sole trader cost, e.K. or not',
    description: 'Einzelunternehmen cost in 2026: the trade registration fee in your city and, if you are a merchant, the notary and commercial register fees for an e.K.',
    h1: 'Einzelunternehmen: what starting as a sole trader really costs',
    intro: 'An Einzelunternehmen, a sole trader business, starts with the trade registration and may add a register entry as e.K. Choose your city and whether you register as a merchant (e.K.): the calculator adds up the trade office, notary and register court.',
    resume: (H) => `The sole trader (Einzelunternehmen) is the cheapest legal form in Germany: no share capital, no articles and, for small traders, no notary. The only fee is for the trade registration, ${H.spanne(H.M.anmeldeGebuehr('koeln', 'person'))} in Cologne. Freelancers do not even pay that. It costs more if your business is a commercial one or you choose to register as a merchant (eingetragener Kaufmann, e.K.). A notary then certifies the filing with the commercial register, and the register court enters you. This page’s calculator gives ${H.eur(ek(H).gesamt, 2)}: ${H.eur(ek(H).notarBrutto, 2)} for the notary including VAT and ${H.eur(ek(H).registerSumme, 2)} for the court. The notary works from a fixed value, because the law sets one for a sole merchant’s first filing. The total is therefore the same for every merchant, whatever the turnover. What a sole trader business does not cost is capital: in return you are liable with everything you own.`,
    body: (H) => `<h2>Einzelunternehmen as e.K.: the items</h2>
${H.table(['Item', 'Amount'], [
  ['Notary, net (draft and certification, XML, flat fee)', H.eur(ek(H).notarNetto, 2)],
  ['VAT', H.eur(ek(H).ust, 2)],
  ['Register court (entry and data provision)', H.eur(ek(H).registerSumme, 2)],
  ['<strong>Total</strong>', `<strong>${H.eur(ek(H).gesamt, 2)}</strong>`],
], 'First filing of a sole merchant, computed with this page’s calculator', ['l', 'r'])}
<p>The value for a sole merchant’s filing is fixed by ${H.src('gnotkg105', 's. 105(3) GNotKG')}. The notary applies half the fee for drafting the filing to it, plus the fee for the XML data under the ${H.src('gnotkgKV', 'cost schedule')}. The court charges the entry under the ${H.src('hreggebv', 'HRegGebV fee schedule')} and one third of it for providing the data.</p>
<h2>When registering pays off</h2>
<p>It is compulsory only if your business needs a commercial operation, as ${H.a('kleingewerbe-anmelden', 'the merchant test')} shows. It is worth doing voluntarily if you want to trade under a name other than your own, or if clients expect a register entry. With the entry come balance-sheet accounting, once you exceed the limits, and the stricter rules of commercial law.</p>
<h2>What the calculator leaves out</h2>
<p>Running costs such as bookkeeping, insurance or chamber fees are not part of formation. The notary’s document fee for copies is usually a few euros.</p>`,
    faqs: (H) => [
      { q: 'Do I need a business name as a sole trader?', a: 'No. Without registration you trade under your first name and surname and may add a business description, such as “Maria Schulz, graphic design”. Only registered merchants may use an invented name as their business name, with the suffix “e.K.”. Your full name must appear on invoices and in the legal notice.' },
      { q: 'How long does registering as an e.K. take?', a: 'You usually get a notary appointment within a few days, and the notary files electronically with the court. The entry often follows in one to three weeks, depending on the local court. You may work before that; for a commercial business, merchant status does not depend on the entry.' },
      { q: 'Can the trade office waive the fee?', a: 'In principle not, the fee follows from the fee rules. Some states allow reductions in hardship cases, for instance for people on benefits who become self-employed. Ask the office before you file the notice, and attach the proof straight away.' },
      { q: 'Does deleting the e.K. cost money later?', a: 'At the notary, yes, for certifying the filing. The register court charges no fee for the lapse of a sole merchant’s business name. What a later change or deletion costs exactly is worked out by the register entry calculator, with the same fee tables as here.' },
    ],
  },
});
