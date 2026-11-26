import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const kap = (H: Helpers) => H.M.P.exemple.valeurs.kapitalGmbH;
const s = (H: Helpers, a: 'gf' | 'prokura' | 'adresse' | 'ekAenderung' | 'ekLoeschung' | 'aufloesung') => H.M.spaetereEintragung(a, kap(H));
const zeilen = (H: Helpers, de: boolean) => ([
  ['gf', 'Neuer Geschäftsführer', 'New managing director'],
  ['prokura', 'Prokura erteilen', 'Grant Prokura'],
  ['adresse', 'Neue Geschäftsanschrift', 'New business address'],
  ['ekAenderung', 'Änderung beim e.K.', 'Change for an e.K.'],
  ['ekLoeschung', 'Erlöschen der Firma e.K.', 'e.K. name lapses'],
  ['aufloesung', 'Auflösung und Liquidator', 'Dissolution and liquidator'],
] as const).map(([a, d, e]) => [de ? d : e, H.eur(s(H, a).notarBrutto, 2), H.eur(s(H, a).registerSumme, 2), `<strong>${H.eur(s(H, a).gesamt, 2)}</strong>`]);

export default defineGuide({
  id: 'handelsregistereintrag',
  group: 'spaeter',
  order: 40,
  mini: 'hreintrag',
  tool: 'mini',
  miniHref: 'gmbh-aufloesen',
  related: ['gmbh-gruendung-kosten', 'einzelunternehmen-gruenden', 'gmbh-aufloesen', 'gewerbe-ummelden'],
  sources: ['hreggebv', 'gnotkg105', 'gnotkgKV', 'gnotkg92', 'hgb29'],
  de: {
    slug: 'handelsregistereintrag',
    nav: 'Handelsregister: Änderungen',
    card: 'Was eine spätere Eintragung kostet: Geschäftsführer, Prokura, Anschrift, Änderung oder Löschung.',
    title: 'Handelsregistereintrag Kosten 2026: Änderungen und Löschung',
    description: 'Handelsregistereintrag Kosten 2026: Notar und Registergericht für Geschäftsführerwechsel, Prokura, neue Anschrift, Änderung beim e.K. oder GmbH-Auflösung.',
    h1: 'Handelsregistereintrag: was eine Änderung kostet',
    intro: 'Ein Handelsregistereintrag kostet zweimal: beim Notar und beim Registergericht. Wählen Sie, was eingetragen werden soll, und bei einer GmbH ihr Stammkapital: der Rechner zeigt Beglaubigung, XML-Daten und Registergebühr.',
    resume: (H) => `Nach der Gründung bleibt das Handelsregister ein Kostenpunkt: jede eintragungspflichtige Tatsache muss angemeldet werden, mit notarieller Beglaubigung und gegen Gebühr des Registergerichts. Ein neuer Geschäftsführer einer GmbH mit ${H.eur(kap(H))} Stammkapital kostet nach dem Rechner dieser Seite ${H.eur(s(H, 'gf').gesamt, 2)}: die Abberufung des alten und die Bestellung des neuen sind zwei Tatsachen, und das Gericht berechnet beide. Die Prokura kostet weniger, eine neue Geschäftsanschrift noch weniger, weil das Gesetz sie als Tatsache ohne wirtschaftliche Bedeutung behandelt. Der Notar rechnet bei der GmbH mit einem Prozent des Stammkapitals als Geschäftswert, mindestens aber mit einem gesetzlichen Mindestwert. Beim Einzelkaufmann ist der Wert fest. Das Erlöschen der Firma eines Einzelkaufmanns und die Löschung einer GmbH nach der Liquidation sind beim Registergericht gebührenfrei; nur der Notar berechnet die Beglaubigung. Auf jede Registergebühr kommt ein Drittel für die Bereitstellung der Daten. Satzungsänderungen wie eine Kapitalerhöhung oder ein Sitzwechsel sind nicht im Rechner.`,
    body: (H) => `<h2>Handelsregistereintrag: Kosten der häufigsten Eintragungen</h2>
${H.table(['Eintragung', 'Notar mit USt', 'Register', 'Zusammen'], zeilen(H, true), `GmbH mit ${H.eur(kap(H))} Stammkapital; gerechnet mit dem Rechner dieser Seite`, ['l', 'r', 'r', 'r'])}
<h2>Wie der Notar den Wert bestimmt</h2>
<p>Für spätere Anmeldungen einer Kapitalgesellschaft gilt nach ${H.src('gnotkg105', '§ 105 Abs. 4 GNotKG')} ein Prozent des eingetragenen Stammkapitals, mindestens der gesetzliche Mindestwert. Bei einer GmbH mit dem Mindestkapital greift also immer der Mindestwert. Eine Anmeldung ohne wirtschaftliche Bedeutung, etwa die neue Anschrift, hat einen festen, niedrigen Wert. Der Notar entwirft die Anmeldung und beglaubigt die Unterschrift; für einen vollständigen Entwurf berechnet er nach ${H.src('gnotkg92', '§ 92 Abs. 2 GNotKG')} den Höchstsatz des Gebührenrahmens, die Beglaubigung ist darin enthalten.</p>
<h2>Gebühren des Registergerichts</h2>
<p>Das ${H.src('hreggebv', 'Gebührenverzeichnis')} unterscheidet die erste spätere Tatsache von jeder weiteren Tatsache derselben Anmeldung. Wer zwei Änderungen zusammen anmeldet, spart deshalb gegenüber zwei getrennten Anmeldungen. Erlöschen der Firma und Löschung der Gesellschaft sind gebührenfrei.</p>
<h2>Fristen</h2>
<p>Das Gesetz verlangt die Anmeldung „unverzüglich“. Das Registergericht kann sie mit Zwangsgeld durchsetzen. Ein Geschäftsführerwechsel wirkt gegenüber Dritten, die ihn nicht kennen, erst ab der Eintragung.</p>`,
    faqs: (H) => [
      { q: 'Muss ich für eine neue Adresse wirklich zum Notar?', a: 'Ja. Jede Anmeldung zum Handelsregister braucht eine öffentlich beglaubigte Unterschrift, auch die neue Geschäftsanschrift. Seit 2022 geht das auch per Video mit dem System der Bundesnotarkammer. Die Kosten bleiben niedrig, weil das Gesetz für Tatsachen ohne wirtschaftliche Bedeutung einen kleinen Geschäftswert vorsieht.' },
      { q: 'Wird die Gesellschafterliste bei einem Anteilsverkauf mitgerechnet?', a: 'Nein, nicht in diesem Rechner. Die neue Gesellschafterliste reicht bei einem Anteilsverkauf der Notar ein, der den Verkauf beurkundet hat; seine Gebühren richten sich nach dem Kaufpreis. Das Registergericht nimmt die Liste ohne eigene Eintragungsgebühr auf. Der Rechner bildet nur Eintragungen ins Register ab.' },
      { q: 'Kann ich Änderungen sammeln und zusammen anmelden?', a: 'Ja, und das spart Geld. Das Registergericht berechnet für jede weitere Tatsache derselben Anmeldung eine niedrigere Gebühr als für die erste. Beim Notar fällt nur eine Anmeldung an. Warten dürfen Sie aber nicht beliebig lange: die Anmeldung muss unverzüglich erfolgen, sobald die Tatsache eingetreten ist.' },
      { q: 'Was kostet ein Sitzwechsel in eine andere Stadt?', a: 'Ein Sitzwechsel ist eine Satzungsänderung: der Notar beurkundet den Beschluss, und das Gericht des neuen Sitzes trägt ein. Die Registergebühr ist dafür höher als für eine einfache Tatsache. Der Rechner bildet Satzungsänderungen nicht ab, weil der Beschluss je nach Inhalt unterschiedlich bewertet wird.' },
    ],
  },
  en: {
    slug: 'commercial-register-entry-cost',
    nav: 'Register changes',
    card: 'What a later entry costs: managing director, Prokura, address, change or deletion.',
    title: 'Handelsregistereintrag 2026: cost of changes and deletion',
    description: 'Handelsregister entry cost in English: notary and register court for a new director, Prokura, a new address, changes for an e.K. or the dissolution of a GmbH.',
    h1: 'Handelsregistereintrag: what a change to the commercial register costs',
    intro: 'A Handelsregistereintrag, an entry in the commercial register, is charged by both the notary and the register court. Choose what is to be registered and, for a GmbH, its share capital: the calculator shows certification, XML data and the register fee.',
    resume: (H) => `After formation, the commercial register remains a cost: every fact that must be registered has to be filed, with notarial certification and against a fee from the register court. A new managing director of a GmbH with ${H.eur(kap(H))} share capital costs ${H.eur(s(H, 'gf').gesamt, 2)} according to this page’s calculator: removing the old one and appointing the new one are two facts, and the court charges for both. Granting Prokura, a general commercial power of attorney, costs less, and a new business address less still, because the law treats it as a fact without economic significance. For a GmbH, the notary uses one per cent of share capital as the value, but at least a statutory minimum. For a sole merchant the value is fixed. The lapse of a sole merchant’s business name and the deletion of a GmbH after liquidation are free at the register court; only the notary charges for certification. One third is added to every register fee for providing the data. Amendments to the articles, such as a capital increase or a change of seat, are not in the calculator.`,
    body: (H) => `<h2>Six common Handelsregistereintrag changes</h2>
${H.table(['Entry', 'Notary incl. VAT', 'Register', 'Total'], zeilen(H, false), `GmbH with ${H.eur(kap(H))} share capital; computed with this page’s calculator`, ['l', 'r', 'r', 'r'])}
<h2>How the notary sets the value</h2>
<p>For later filings by a corporation, ${H.src('gnotkg105', '§ 105(4) GNotKG')} sets one per cent of the registered share capital, at least the statutory minimum value. For a GmbH with minimum capital, the minimum value therefore always applies. A filing without economic significance, such as a new address, has a fixed low value. The notary drafts the filing and certifies the signature; for a complete draft ${H.src('gnotkg92', '§ 92(2) GNotKG')} requires the top rate of the fee range, and the certification is included.</p>
<h2>Register court fees</h2>
<p>The ${H.src('hreggebv', 'fee schedule')} distinguishes the first later fact from each further fact in the same filing. Filing two changes together therefore saves money compared with two separate filings. The lapse of a business name and the deletion of a company are free.</p>
<h2>Deadlines</h2>
<p>The law requires filing “without undue delay”. The register court can enforce it with a penalty payment. A change of director only takes effect against third parties who do not know of it from the date of entry.</p>`,
    faqs: (H) => [
      { q: 'Do I really need a notary for a new address?', a: 'Yes. Every filing with the commercial register needs a publicly certified signature, including a new business address. Since 2022 this can also be done by video using the federal notary chamber’s system. The cost stays low because the law gives facts without economic significance a small value.' },
      { q: 'Is the shareholder list included when shares are sold?', a: 'No, not in this calculator. When shares are sold, the notary who recorded the sale files the new shareholder list; their fees depend on the purchase price. The register court records the list without a separate entry fee. The calculator only covers entries in the register.' },
      { q: 'Can I collect changes and file them together?', a: 'Yes, and it saves money. The register court charges a lower fee for each further fact in the same filing than for the first. At the notary there is only one filing. But you may not wait indefinitely: the filing must be made without undue delay once the fact has occurred.' },
      { q: 'What does moving the registered seat to another city cost?', a: 'A change of seat is an amendment of the articles: the notary records the resolution and the court at the new seat makes the entry. The register fee for this is higher than for a simple fact. The calculator does not cover amendments to the articles, because the resolution is valued differently depending on its content.' },
    ],
  },
});
