import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const C = (H: Helpers) => H.M.CH;
const kap = (H: Helpers) => H.M.P.exemple.valeurs.kapitalCH;
const g = (H: Helpers, k: 'zh' | 'be' | 'bs' | 'zg', form: 'gmbh' | 'ag' = 'gmbh', kapital = kap(H)) => H.M.chGruendung(form, kapital, k);
const zeilen = (H: Helpers) => H.M.KANTONE.map((k) => [C(H).notar[k].name, H.spanne(g(H, k).notar, 'chf'), H.chf(g(H, k).hr), `<strong>${H.spanne(g(H, k).summe, 'chf')}</strong>`]);

export default defineGuide({
  id: 'schweizer-gmbh-gruenden',
  group: 'alpen',
  order: 52,
  mini: 'chgmbh',
  tool: 'mini',
  miniHref: 'stammkapital-gmbh',
  related: ['einzelfirma-gruenden-schweiz', 'stammkapital-gmbh', 'gmbh-gruenden-oesterreich', 'gmbh-aufloesen'],
  sources: ['chOr', 'chGebv', 'chVshab', 'chHregv', 'chStg', 'notarZH', 'notarBE', 'notarBS', 'notarZG'],
  de: {
    slug: 'schweizer-gmbh-gruenden',
    nav: 'GmbH oder AG in der Schweiz',
    card: 'Notar nach kantonalem Tarif, Handelsregister und Emissionsabgabe für Ihre GmbH oder AG, in Franken.',
    title: 'GmbH gründen in der Schweiz 2026: Kosten nach Kanton in CHF',
    description: 'Schweizer GmbH gründen 2026: Beurkundung nach dem Tarif von Zürich, Bern, Basel-Stadt oder Zug, Handelsregister und Emissionsabgabe, für GmbH und AG in CHF.',
    h1: 'GmbH oder AG in der Schweiz: was die Gründung kostet',
    intro: (H) => `Eine GmbH in der Schweiz gründen kostet Notar und Handelsregister: in Zürich zusammen ${H.spanne(g(H, 'zh').summe, 'chf')} bei ${H.chf(kap(H))} Stammkapital. Wählen Sie Rechtsform, Kapital und Kanton: der Rechner zeigt Notar, Handelsregister und Emissionsabgabe einzeln. Gelesen haben wir die Tarife von Zürich, Bern, Basel-Stadt und Zug.`,
    resume: (H) => `Eine Schweizer GmbH braucht ein Stammkapital von mindestens ${H.chf(C(H).gmbh.stammkapitalMin)}, voll einbezahlt; eine AG mindestens ${H.chf(C(H).ag.aktienkapitalMin)}, wovon ein Fünftel, mindestens aber ${H.chf(C(H).ag.liberierungMin)}, einbezahlt sein muss. Die Gründung wird öffentlich beurkundet. Was die Urkundsperson dafür verlangt, regelt jeder Kanton selbst: in Zürich ein Promille des Kapitals mit Mindest- und Höchstbetrag, in Zug zwei Promille, in Bern eine Pauschale innerhalb eines Rahmens, in Basel-Stadt ein Rahmen bis zu einem Kapital von hunderttausend Franken und darüber ein Zuschlag. Das Handelsregister berechnet für die Eintragung einer GmbH oder AG ${H.chf(C(H).hr.gmbhAg)}; die Publikation im Schweizerischen Handelsamtsblatt ist darin enthalten. Die Emissionsabgabe von einem Prozent fällt erst auf Kapital über ${H.chf(C(H).emission.freibetrag)} an, für eine normale Gründung also nicht. Eine GmbH mit ${H.chf(kap(H))} in Zürich kostet damit ${H.spanne(g(H, 'zh').summe, 'chf')} ohne Mehrwertsteuer und Auslagen der Urkundsperson. Alle Beträge sind in Franken.`,
    body: (H) => `<h2>GmbH in der Schweiz gründen: Kosten nach Kanton</h2>
${H.table(['Kanton', 'Beurkundung', 'Handelsregister', 'Zusammen'], zeilen(H), `GmbH mit ${H.chf(kap(H))} Stammkapital; kantonale Tarife ${H.src('notarZH', 'Zürich')}, ${H.src('notarBE', 'Bern')}, ${H.src('notarBS', 'Basel-Stadt')}, ${H.src('notarZG', 'Zug')}`, ['l', 'r', 'r', 'r'])}
<p>Eine Spanne bedeutet: der Tarif lässt einen Rahmen offen, die Urkundsperson legt den Betrag nach Aufwand fest. Für Bern haben wir den Tarif nur bis zu einem Kapital von ${H.chf(C(H).notar.be.bis)} gelesen; darüber zeigt der Rechner keinen Betrag.</p>
<h2>Handelsregister und Emissionsabgabe</h2>
<p>Die Gebühren des Handelsregisters stehen im Anhang der ${H.src('chGebv', 'Gebührenverordnung')} und gelten in allen Kantonen. Die Emissionsabgabe nach dem ${H.src('chStg', 'Stempelsteuergesetz')} beträgt ${H.pct(C(H).emission.satz, 0)} auf Beteiligungsrechte; die erste Million ist bei der Gründung frei. Bei einer AG mit dem Anderthalbfachen dieser Freigrenze in Zug fallen ${H.chf(g(H, 'zg', 'ag', C(H).emission.freibetrag * 1.5).emission)} an.</p>
<h2>Einzahlung auf das Sperrkonto</h2>
<p>Bareinlagen gehen auf ein Sperrkonto bei einer Bank, die der Urkundsperson die Einzahlung bestätigt. Nach der Eintragung gibt die Bank das Geld frei. Den Vergleich mit Deutschland und Österreich zeigt ${H.a('stammkapital-gmbh', 'der Stammkapitalrechner')}.</p>`,
    faqs: (H) => [
      { q: 'Kann ich die Beurkundung in einem anderen Kanton machen?', a: 'Ja. Die Gründung kann in jedem Kanton beurkundet werden, unabhängig vom späteren Sitz der Gesellschaft. Manche Gründer wählen deshalb einen Kanton mit günstigem Tarif. Das Handelsregister des Sitzkantons trägt die Gesellschaft dann ein. Die Gebühren des Handelsregisters sind überall gleich, weil sie der Bund festlegt.' },
      { q: 'Kommt die Mehrwertsteuer auf die Notarkosten dazu?', a: 'Bei freiberuflich tätigen Notaren in der Regel ja, zum Normalsatz der Mehrwertsteuer. Amtsnotariate, wie es sie in einigen Kantonen gibt, erheben Gebühren ohne Mehrwertsteuer. Der Rechner zeigt die Tarifbeträge ohne Mehrwertsteuer und ohne Auslagen wie Kopien oder Beglaubigungen. Fragen Sie vorab nach einer Kostenschätzung.' },
      { q: 'Wie lange dauert die Gründung einer GmbH in der Schweiz?', a: 'Mit vorbereiteten Statuten und Sperrkonto oft zwei bis drei Wochen. Die Bank eröffnet das Konto und bestätigt die Einzahlung, die Urkundsperson beurkundet, das Handelsregisteramt prüft und trägt ein. Die Publikation im Handelsamtsblatt folgt wenige Tage später; erst dann wirkt die Eintragung gegenüber Dritten.' },
      { q: 'Muss ich als Gründer in der Schweiz wohnen?', a: 'Nein, aber die Gesellschaft muss durch eine Person mit Wohnsitz in der Schweiz vertreten werden können. Das kann ein Geschäftsführer oder ein Direktor sein, der nicht Gesellschafter ist. Wer im Ausland lebt, setzt deshalb oft eine Person vor Ort mit Einzel- oder Kollektivunterschrift ein.' },
    ],
  },
  en: {
    slug: 'swiss-gmbh-formation-cost',
    nav: 'Swiss GmbH or AG',
    card: 'Notary by cantonal tariff, commercial register and issue stamp duty for your GmbH or AG, in francs.',
    title: 'GmbH formation in Switzerland 2026: costs by canton in CHF',
    description: 'Schweizer GmbH in English: notarial deed under the tariffs of Zurich, Bern, Basel-Stadt or Zug, register fee and stamp duty on issue, for a GmbH and an AG.',
    h1: 'GmbH or AG in Switzerland: what formation costs',
    intro: (H) => `GmbH formation in Switzerland costs the notary and the commercial register: ${H.spanne(g(H, 'zh').summe, 'chf')} together in Zurich with ${H.chf(kap(H))} share capital. Choose legal form, capital and canton: the calculator shows the notary, the commercial register and the stamp duty separately. We read the tariffs of Zurich, Bern, Basel-Stadt and Zug.`,
    resume: (H) => `A Swiss GmbH needs share capital of at least ${H.chf(C(H).gmbh.stammkapitalMin)}, fully paid in; an AG at least ${H.chf(C(H).ag.aktienkapitalMin)}, of which a fifth, but at least ${H.chf(C(H).ag.liberierungMin)}, must be paid in. Formation is done by public deed. Each canton sets what the notary charges: in Zurich one per mille of capital with a minimum and a maximum, in Zug two per mille, in Bern a flat fee within a range, in Basel-Stadt a range up to capital of a hundred thousand francs and a supplement above it. The commercial register charges ${H.chf(C(H).hr.gmbhAg)} for entering a GmbH or AG; publication in the Swiss Official Gazette of Commerce is included. The one per cent stamp duty on issue only applies to capital above ${H.chf(C(H).emission.freibetrag)}, so not to an ordinary formation. A GmbH with ${H.chf(kap(H))} in Zurich therefore costs ${H.spanne(g(H, 'zh').summe, 'chf')}, excluding VAT and the notary’s expenses. All amounts are in francs.`,
    body: (H) => `<h2>GmbH formation in Switzerland: costs by canton</h2>
${H.table(['Canton', 'Notarial deed', 'Commercial register', 'Total'], zeilen(H), `GmbH with ${H.chf(kap(H))} share capital; cantonal tariffs of ${H.src('notarZH', 'Zurich')}, ${H.src('notarBE', 'Bern')}, ${H.src('notarBS', 'Basel-Stadt')}, ${H.src('notarZG', 'Zug')}`, ['l', 'r', 'r', 'r'])}
<p>A range means the tariff leaves a bracket open and the notary sets the amount by effort. For Bern we read the tariff only up to capital of ${H.chf(C(H).notar.be.bis)}; above that, the calculator shows no amount.</p>
<h2>Commercial register and stamp duty</h2>
<p>The register fees are in the annex to the ${H.src('chGebv', 'fee ordinance')} and apply in every canton. The stamp duty on issue under the ${H.src('chStg', 'Stamp Duty Act')} is ${H.pct(C(H).emission.satz, 0)} on equity; the first million is exempt at formation. For an AG in Zug with one and a half times that threshold, ${H.chf(g(H, 'zg', 'ag', C(H).emission.freibetrag * 1.5).emission)} is due.</p>
<h2>Payment into a blocked account</h2>
<p>Cash contributions go into a blocked bank account, and the bank confirms the payment to the notary. After registration the bank releases the money. The comparison with Germany and Austria is on ${H.a('stammkapital-gmbh', 'the share capital calculator')}.</p>`,
    faqs: (H) => [
      { q: 'Can the deed be done in another canton?', a: 'Yes. Formation can be recorded in any canton, whatever the company’s future seat. Some founders therefore choose a canton with a lower tariff. The commercial register of the canton of the seat then enters the company. Register fees are the same everywhere, because the federal government sets them.' },
      { q: 'Is VAT added to the notary’s fees?', a: 'With notaries in private practice, usually yes, at the standard VAT rate. Official notaries, which exist in some cantons, charge fees without VAT. The calculator shows tariff amounts excluding VAT and excluding expenses such as copies or certifications. Ask for a cost estimate in advance.' },
      { q: 'How long does forming a GmbH in Switzerland take?', a: 'With articles prepared and a blocked account, often two to three weeks. The bank opens the account and confirms payment, the notary records the deed, and the register office checks and enters it. Publication in the gazette follows a few days later; only then does the entry take effect against third parties.' },
      { q: 'Do I have to live in Switzerland as a founder?', a: 'No, but the company must be capable of being represented by a person resident in Switzerland. That can be a managing director or officer who is not a shareholder. Founders living abroad therefore often appoint a local person with sole or joint signing authority.' },
    ],
  },
});
