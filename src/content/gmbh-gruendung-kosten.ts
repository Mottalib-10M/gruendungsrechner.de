import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const D = (H: Helpers) => H.M.DE.gmbh;
const kap = (H: Helpers) => H.M.P.exemple.valeurs.kapitalGmbH;
const fall = (H: Helpers, gesellschafter: number, muster: boolean, sach = false, faktor = 1) => H.M.gruendungKapGes({ kapital: kap(H) * faktor, gesellschafter, muster, sach });
const faelle = (H: Helpers, de: boolean): Array<[string, ReturnType<typeof fall>]> => [
  [de ? 'Musterprotokoll, eine Gesellschafterin' : 'Model protocol, one shareholder', fall(H, 1, true)],
  [de ? 'Eigene Satzung, eine Gesellschafterin' : 'Custom articles, one shareholder', fall(H, 1, false)],
  [de ? 'Eigene Satzung, zwei Gesellschafter' : 'Custom articles, two shareholders', fall(H, 2, false)],
  [de ? 'Sachgründung, eine Gesellschafterin' : 'Contribution in kind, one shareholder', fall(H, 1, false, true)],
  [de ? `Eigene Satzung, zwei Gesellschafter, ${H.eur(kap(H) * 4)} Kapital` : `Custom articles, two shareholders, ${H.eur(kap(H) * 4)} capital`, fall(H, 2, false, false, 4)],
];

export default defineGuide({
  id: 'gmbh-gruendung-kosten',
  group: 'kapges',
  order: 33,
  mini: 'gmbhkosten',
  tool: 'mini',
  miniHref: 'stammkapital-gmbh',
  related: ['ug-gruendung-kosten', 'gmbh-gruenden', 'stammkapital-gmbh', 'handelsregistereintrag', 'holding-gruenden'],
  sources: ['gnotkg34', 'gnotkg105', 'gnotkg106', 'gnotkg107', 'gnotkg92', 'gnotkgKV', 'hreggebv', 'gmbhg5'],
  de: {
    slug: 'gmbh-gruendung-kosten',
    nav: 'GmbH-Gründung: Kosten',
    card: 'Notar und Handelsregister für Ihre GmbH: Satzung, mehrere Gesellschafter, Sachgründung, höheres Kapital.',
    title: 'GmbH Gründung Kosten 2026: Notar und Handelsregister exakt',
    description: 'GmbH Gründung Kosten 2026: Notar nach GNotKG und Registergericht für Ihre GmbH, mit eigener Satzung, mehreren Gesellschaftern, Sachgründung, höherem Kapital.',
    h1: 'GmbH gründen: was Notar und Register genau kosten',
    intro: (H) => `Die Kosten einer GmbH-Gründung: mit ${H.eur(D(H).stammkapitalMin)} Stammkapital, einer Gründerin und Musterprotokoll sind es ${H.eur(fall(H, 1, true).gesamt, 2)} bei Notar und Registergericht zusammen. Geben Sie Stammkapital, Gesellschafter, Gründungsweg und Art der Einlage ein: der Rechner zeigt jeden Posten der Notarrechnung und der Registergebühr.`,
    resume: (H) => `Eine GmbH mit dem Mindestkapital von ${H.eur(D(H).stammkapitalMin)} kostet bei Notar und Registergericht zusammen je nach Weg zwischen ${H.eur(fall(H, 1, true).gesamt, 2)} mit Musterprotokoll und ${H.eur(fall(H, 2, false).gesamt, 2)} mit eigener Satzung und zwei Gesellschaftern. Der Unterschied zur UG liegt im Geschäftswert: bei der GmbH ist das Stammkapital hoch, und mit eigener Satzung gilt ohnehin der Mindestwert von ${H.eur(H.M.DE.notar.wertGesellschaftsvertragMin)}. Teurer wird es durch drei Dinge. Erstens mehrere Gesellschafter: das Gründungsprotokoll ist dann ein Vertrag mit doppeltem Gebührensatz. Zweitens eine eigene Satzung: die Bestellung der Geschäftsführung ist ein eigener Beschluss, und die Gesellschafterliste kostet eine Vollzugsgebühr. Drittens die Sachgründung: das Registergericht verlangt eine höhere Eintragungsgebühr, weil es den Wert der Sacheinlage prüft, und das Musterprotokoll ist ausgeschlossen. Ein höheres Stammkapital erhöht die Notargebühren, aber nicht die Registergebühr, die fest ist. Alle Beträge enthalten die Umsatzsteuer auf die Notarkosten.`,
    body: (H) => `<h2>Kosten der GmbH-Gründung: fünf typische Fälle</h2>
${H.table(['Fall', 'Notar mit USt', 'Register', 'Zusammen'], faelle(H, true).map(([t, k]) => [t, H.eur(k.notarBrutto, 2), H.eur(k.registerSumme, 2), `<strong>${H.eur(k.gesamt, 2)}</strong>`]), `GmbH mit ${H.eur(kap(H))} Stammkapital, wenn nicht anders angegeben; gerechnet mit dem Rechner dieser Seite`, ['l', 'r', 'r', 'r'])}
<h2>Wie der Notar bei eigener Satzung rechnet</h2>
<p>Gesellschaftsvertrag und Bestellung der Geschäftsführung sind zwei Gegenstände. Für den Vertrag gilt mindestens der Wert aus ${H.src('gnotkg107', '§ 107 Abs. 1 GNotKG')}; der Beschluss über die Geschäftsführung wird nach ${H.src('gnotkg105', '§ 105 Abs. 4 GNotKG')} bewertet und mit doppeltem Satz berechnet. Der Notar darf beide Gebühren nicht einfach addieren, wenn eine Gebühr aus der Summe der Werte günstiger ist; das Gesetz verlangt den niedrigeren Betrag. Höchstwert ist für den Vertrag ${H.eur(H.M.DE.notar.wertGesellschaftsvertragMax)} (§ 107 Abs. 1), für die Anmeldung ${H.eur(H.M.DE.notar.wertAnmeldungMax)} nach ${H.src('gnotkg106', '§ 106 GNotKG')}.</p>
<h2>Mehrere Geschäftsführer</h2>
<p>Ob eine oder drei Personen die Geschäftsführung übernehmen, ändert am Wert des Bestellungsbeschlusses nichts, wohl aber an der Anmeldung: jede neue Geschäftsführerin versichert, dass keine Bestellungshindernisse vorliegen, und unterschreibt beim Notar oder per Video. Das Musterprotokoll erlaubt nur eine Person in der Geschäftsführung.</p>
<h2>Was nicht enthalten ist</h2>
<p>Gewerbeanmeldung, Transparenzregister, Kontoeröffnung und Beratung sind nicht Teil der Rechnung. Die Gebühr für das Transparenzregister zieht der Bundesanzeiger Verlag jährlich ein. Was später eine Eintragung kostet, etwa ein neuer Geschäftsführer, zeigt ${H.a('handelsregistereintrag', 'der Registerrechner')}.</p>`,
    faqs: (H) => [
      { q: 'Kann ich die Notarkosten verhandeln?', a: 'Nein. Notare sind an das Gerichts- und Notarkostengesetz gebunden; ein Rabatt oder ein Pauschalhonorar ist ihnen verboten. Unterschiede zwischen zwei Notaren entstehen nur, wenn sie unterschiedliche Dinge beurkunden, etwa einen umfangreicheren Gesellschaftsvertrag. Vergleichen lohnt sich daher nur beim Inhalt, nicht beim Preis.' },
      { q: 'Warum ist die Sachgründung beim Register teurer?', a: 'Das Gebührenverzeichnis sieht für die Ersteintragung einer GmbH mit Sacheinlagen einen höheren Betrag vor, weil das Gericht den Wert der eingebrachten Sachen prüft. Dazu kommt beim Notar der Sachgründungsbericht nicht als eigene Gebühr, wohl aber die eigene Satzung, weil das Musterprotokoll Sacheinlagen nicht zulässt.' },
      { q: 'Kostet ein höheres Stammkapital beim Register mehr?', a: 'Nein. Die Gebühr für die Ersteintragung einer GmbH ist ein Festbetrag, unabhängig vom Kapital. Mehr kostet nur der Notar, weil seine Gebühren am Geschäftswert hängen. Bei vier Mal so viel Kapital steigt die Notarrechnung deshalb spürbar, die Registerrechnung bleibt gleich.' },
      { q: 'Wann werden die Gebühren fällig?', a: 'Die Notarrechnung kommt nach der Beurkundung, oft mit der Bitte um Zahlung, bevor die Anmeldung ans Gericht geht. Die Kostenrechnung des Gerichts folgt nach der Eintragung, adressiert an die Gesellschaft. Beide Rechnungen darf die GmbH bezahlen, wenn die Satzung die Gründungskosten der Gesellschaft zuweist.' },
    ],
  },
  en: {
    slug: 'gmbh-formation-cost',
    nav: 'GmbH formation cost',
    card: 'Notary and commercial register for your GmbH: custom articles, several shareholders, assets in kind, more capital.',
    title: 'GmbH Gründung Kosten 2026: exact notary and register fees',
    description: 'GmbH Gründung Kosten in English: notary and register court fees for your GmbH, with custom articles, several shareholders, assets in kind or higher capital.',
    h1: 'GmbH Gründung Kosten: what the notary and register charge exactly',
    intro: (H) => `GmbH Gründung Kosten, the costs of forming a GmbH: with ${H.eur(D(H).stammkapitalMin)} share capital, one founder and the model protocol, notary and register court together charge ${H.eur(fall(H, 1, true).gesamt, 2)}. Enter share capital, shareholders, route and type of contribution: the calculator shows every item of the notary’s bill and the register fee.`,
    resume: (H) => `A German GmbH with the minimum capital of ${H.eur(D(H).stammkapitalMin)} costs between ${H.eur(fall(H, 1, true).gesamt, 2)} with the model protocol and ${H.eur(fall(H, 2, false).gesamt, 2)} with custom articles and two shareholders, notary and register court together. The difference from a UG lies in the value of the transaction: a GmbH has high share capital, and with custom articles the ${H.eur(H.M.DE.notar.wertGesellschaftsvertragMin)} minimum value applies anyway. Three things make it dearer. First, several shareholders: the formation protocol is then a contract at a double fee rate. Second, custom articles: appointing the management is a separate resolution, and the shareholder list carries a completion fee. Third, contributions in kind: the register court charges a higher entry fee because it checks the value of the assets, and the model protocol is excluded. Higher share capital raises the notary’s fees but not the register fee, which is fixed. All amounts include VAT on the notary’s costs.`,
    body: (H) => `<h2>GmbH Gründung Kosten: five typical formations</h2>
${H.table(['Case', 'Notary incl. VAT', 'Register', 'Total'], faelle(H, false).map(([t, k]) => [t, H.eur(k.notarBrutto, 2), H.eur(k.registerSumme, 2), `<strong>${H.eur(k.gesamt, 2)}</strong>`]), `GmbH with ${H.eur(kap(H))} share capital unless stated; computed with this page’s calculator`, ['l', 'r', 'r', 'r'])}
<h2>How the notary charges for custom articles</h2>
<p>The articles and the appointment of management are two separate matters. The articles are valued at least at the amount in ${H.src('gnotkg107', '§ 107(1) GNotKG')}; the management resolution is valued under ${H.src('gnotkg105', '§ 105(4) GNotKG')} and charged at a double rate. The notary may not simply add both fees if a single fee on the sum of the values is cheaper; the law requires the lower amount. The maximum value is ${H.eur(H.M.DE.notar.wertGesellschaftsvertragMax)} for the articles (§ 107(1)) and ${H.eur(H.M.DE.notar.wertAnmeldungMax)} for the filing under ${H.src('gnotkg106', '§ 106 GNotKG')}.</p>
<h2>Several managing directors</h2>
<p>Whether one or three people manage the company makes no difference to the value of the appointment resolution, but it does to the filing: each new director confirms that nothing bars the appointment and signs before the notary or by video. The model protocol allows only one person in management.</p>
<h2>What is not included</h2>
<p>Trade registration, the transparency register, opening an account and advice are not part of the bill. The transparency register fee is collected annually by the federal gazette publisher. The cost of a later entry, such as a new director, is shown by ${H.a('handelsregistereintrag', 'the register calculator')}.</p>`,
    faqs: (H) => [
      { q: 'Can I negotiate the notary’s fees?', a: 'No. German notaries are bound by the Court and Notary Fees Act; discounts and flat fees are forbidden. Differences between two notaries only arise if they record different things, such as more extensive articles. Comparing therefore only makes sense on content, not on price.' },
      { q: 'Why does a formation with assets in kind cost more at the register?', a: 'The fee schedule sets a higher amount for the first entry of a GmbH with contributions in kind, because the court checks the value of the assets. At the notary the formation report is not a separate fee, but you need custom articles, because the model protocol does not allow contributions in kind.' },
      { q: 'Does higher share capital cost more at the register?', a: 'No. The fee for the first entry of a GmbH is a fixed amount, whatever the capital. Only the notary costs more, because notary fees depend on the value. With four times the capital, the notary’s bill rises noticeably while the register’s stays the same.' },
      { q: 'When are the fees due?', a: 'The notary’s invoice comes after the deed, often with a request to pay before the filing goes to court. The court’s bill follows after registration, addressed to the company. The GmbH may pay both if the articles assign the formation costs to the company.' },
    ],
  },
});
