import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const D = (H: Helpers) => H.M.DE.gmbh;

export default defineGuide({
  id: 'firma-gruenden',
  group: 'start',
  order: 11,
  mini: 'rechtsform',
  tool: 'mini',
  miniHref: 'ug-gruendung-kosten',
  related: ['einzelunternehmen-gruenden', 'gbr-gruenden', 'ug-gruendung-kosten', 'gmbh-gruendung-kosten', 'kleingewerbe-anmelden'],
  sources: ['hgb1', 'bgb705', 'bgb707', 'gmbhg5', 'gmbhg5a', 'gmbhg7'],
  de: {
    slug: 'firma-gruenden',
    nav: 'Rechtsform wählen',
    card: 'Einzelunternehmen, GbR, UG oder GmbH: welche Rechtsform zu Ihnen passt, mit Kapital und Haftung.',
    title: 'Firma gründen 2026: welche Rechtsform passt, mit Kapital',
    description: 'Firma gründen 2026: Einzelunternehmen, e.K., GbR, OHG, UG oder GmbH. Der Rechner wählt nach Gründern, Haftung und Geld die Rechtsform, mit Mindestkapital.',
    h1: 'Firma gründen: welche Rechtsform passt zu Ihnen?',
    intro: 'Drei Fragen genügen: wie viele gründen, ob die Haftung beschränkt sein soll und wie viel Geld Sie einzahlen können. Der Rechner nennt die Rechtsform.',
    resume: (H) => `Die Rechtsform entscheidet drei Dinge: wer haftet, wie viel Kapital Sie mitbringen und ob ein Notar nötig ist. Wer allein gründet und unbeschränkt haften kann, wählt das Einzelunternehmen; ohne Notar, ohne Kapital, nur mit Gewerbeanmeldung oder Meldung beim Finanzamt. Wächst der Betrieb zu einem kaufmännischen Geschäft, wird daraus der eingetragene Kaufmann. Gründen mehrere ohne Haftungsbeschränkung, entsteht eine GbR, und mit kaufmännischem Betrieb eine OHG. Soll nur das Firmenvermögen haften, braucht es eine Kapitalgesellschaft: die GmbH mit mindestens ${H.eur(D(H).stammkapitalMin)} Stammkapital, von dem vor der Anmeldung mindestens ${H.eur(D(H).einzahlungGesamtMin)} eingezahlt sein müssen, oder die UG (haftungsbeschränkt), die schon mit einem Euro beginnt, ihr Kapital aber voll und bar einzahlt und jedes Jahr ein Viertel ihres Überschusses zurücklegen muss. Beide entstehen erst mit der Eintragung ins Handelsregister. Der Rechner nennt die Form; was sie kostet, zeigen die Kostenrechner der einzelnen Rechtsformen.`,
    body: (H) => `<h2>Firma gründen: die Rechtsformen im Vergleich</h2>
${H.table(['Rechtsform', 'Gründer', 'Haftung', 'Mindestkapital', 'Notar'], [
  ['Einzelunternehmen', 'eine Person', 'unbeschränkt', 'keins', 'nein'],
  ['e.K.', 'eine Person', 'unbeschränkt', 'keins', 'ja, Anmeldung'],
  ['GbR', 'ab zwei', 'unbeschränkt, gesamtschuldnerisch', 'keins', 'nur für das Register'],
  ['OHG', 'ab zwei', 'unbeschränkt', 'keins', 'ja, Anmeldung'],
  ['UG (haftungsbeschränkt)', 'ab einer', 'Gesellschaftsvermögen', H.eur(D(H).anteilMin), 'ja'],
  ['GmbH', 'ab einer', 'Gesellschaftsvermögen', H.eur(D(H).stammkapitalMin), 'ja'],
], 'Deutsches Recht: HGB, BGB, GmbHG', ['l', 'l', 'l', 'r', 'l'])}
<h2>Haftung ist nicht alles</h2>
<p>Die beschränkte Haftung schützt vor Schulden der Gesellschaft, nicht vor eigenen Fehlern: Geschäftsführer haften bei Pflichtverletzungen, und Banken verlangen für Kredite oft eine persönliche Bürgschaft. Dafür kostet die Kapitalgesellschaft mehr: Notar, Register, Bilanz und Offenlegung jedes Jahr. Wer allein und mit wenig Risiko startet, fängt oft als Einzelunternehmen an und gründet später eine GmbH.</p>
<h2>Was der Rechner nicht abwägt</h2>
<p>Die Steuerlast unterscheidet sich zwischen Einzelunternehmen und GmbH erheblich, hängt aber vom Gewinn, von der Entnahme und vom Hebesatz ab. Diese Seite bewertet nur die Gründungsfragen: Haftung, Kapital, Notar und Register. Für den Steuervergleich lohnt ein Gespräch mit einer Steuerberaterin, sobald der erwartete Gewinn feststeht. Die Kosten im Einzelnen: ${H.a('einzelunternehmen-gruenden', 'Einzelunternehmen')}, ${H.a('gbr-gruenden', 'GbR')}, ${H.a('ug-gruendung-kosten', 'UG')} und ${H.a('gmbh-gruendung-kosten', 'GmbH')}.</p>`,
    faqs: (H) => [
      { q: 'Kann ich mit einem Einzelunternehmen anfangen und später zur GmbH wechseln?', a: 'Ja, das ist häufig. Sie gründen eine GmbH und bringen Ihr Einzelunternehmen als Sacheinlage ein oder verkaufen es ihr. Bei der Sacheinlage verlangt das Gesetz einen Sachgründungsbericht, und das Register prüft den Wert. Steuerlich ist das ohne Aufdeckung stiller Reserven möglich, wenn die Voraussetzungen des Umwandlungssteuergesetzes erfüllt sind.' },
      { q: 'Haften Gesellschafter einer GbR für Schulden des Partners?', a: 'Für Schulden der Gesellschaft ja, und zwar jeder mit seinem ganzen Vermögen. Ein Gläubiger kann sich den Gesellschafter aussuchen, der am meisten hat. Für private Schulden des Partners haften Sie nicht. Wer das Risiko scheut, gründet eine UG oder GmbH mit mehreren Gesellschaftern.' },
      { q: 'Ist die UG eine eigene Rechtsform?', a: 'Nein. Die UG ist eine GmbH mit Sonderregeln: Kapital unter dem Mindestkapital, Pflicht zur Rücklage, Bareinzahlung und der Zusatz „haftungsbeschränkt“ im Namen. Erreicht sie durch Rücklage oder Einzahlung das Mindestkapital, kann sie sich in GmbH umbenennen, ohne neu zu gründen.' },
      { q: 'Brauche ich für eine GbR einen schriftlichen Vertrag?', a: 'Nein, eine GbR entsteht schon durch mündliche Vereinbarung oder gemeinsames Handeln. Ein schriftlicher Vertrag ist trotzdem dringend zu empfehlen: er regelt Gewinnverteilung, Geschäftsführung und Ausscheiden. Ohne ihn gelten die Regeln des BGB, die etwa Gesamtgeschäftsführung vorsehen, also gemeinsames Handeln aller Gesellschafter.' },
    ],
  },
  en: {
    slug: 'choose-legal-form',
    nav: 'Choose a legal form',
    card: 'Sole trader, GbR, UG or GmbH: which German legal form suits you, with capital and liability.',
    title: 'Rechtsform 2026: choosing a German legal form, with capital',
    description: 'Rechtsform choice in 2026: sole trader, e.K., GbR, OHG, UG or GmbH. The calculator picks the form from founders, liability and cash and shows minimum capital.',
    h1: 'Rechtsform: which legal form suits your company?',
    intro: 'Rechtsform is the German word for legal form: it decides liability, capital and costs. Three questions are enough: how many founders, whether liability should be limited and how much cash you can pay in. The calculator names the form.',
    resume: (H) => `The legal form decides three things: who is liable, how much capital you bring and whether a notary is needed. If you start alone and can accept unlimited liability, choose the sole trader (Einzelunternehmen): no notary, no capital, just a trade registration or a report to the tax office. If the business grows into a commercial operation, it becomes a registered merchant (e.K.). If several people start without limiting liability, a civil-law partnership (GbR) arises, and with a commercial operation a general partnership (OHG). If only the company’s assets should be liable, you need a corporation: the GmbH with at least ${H.eur(D(H).stammkapitalMin)} share capital, of which at least ${H.eur(D(H).einzahlungGesamtMin)} must be paid in before filing, or the UG (limited liability), which starts from one euro but must pay its capital in full and in cash and set aside a quarter of each year’s surplus. Both come into being only on entry in the commercial register. The calculator names the form; the cost calculators for each form show the price.`,
    body: (H) => `<h2>Each Rechtsform compared</h2>
${H.table(['Legal form', 'Founders', 'Liability', 'Minimum capital', 'Notary'], [
  ['Sole trader', 'one person', 'unlimited', 'none', 'no'],
  ['e.K.', 'one person', 'unlimited', 'none', 'yes, filing'],
  ['GbR', 'two or more', 'unlimited, joint and several', 'none', 'only for the register'],
  ['OHG', 'two or more', 'unlimited', 'none', 'yes, filing'],
  ['UG (limited liability)', 'one or more', 'company assets', H.eur(D(H).anteilMin), 'yes'],
  ['GmbH', 'one or more', 'company assets', H.eur(D(H).stammkapitalMin), 'yes'],
], 'German law: HGB, BGB, GmbHG', ['l', 'l', 'l', 'r', 'l'])}
<h2>Liability is not everything</h2>
<p>Limited liability protects you from the company’s debts, not from your own mistakes: directors are liable for breaches of duty, and banks often ask for a personal guarantee on loans. In return, a corporation costs more: notary, register, annual accounts and publication every year. Many who start alone with little risk begin as sole traders and form a GmbH later.</p>
<h2>What the calculator does not weigh</h2>
<p>The tax burden differs a lot between a sole trader and a GmbH, but depends on profit, withdrawals and the local multiplier. This page assesses only the formation questions. Costs in detail: ${H.a('einzelunternehmen-gruenden', 'sole trader')}, ${H.a('gbr-gruenden', 'GbR')}, ${H.a('ug-gruendung-kosten', 'UG')} and ${H.a('gmbh-gruendung-kosten', 'GmbH')}.</p>`,
    faqs: (H) => [
      { q: 'Can I start as a sole trader and switch to a GmbH later?', a: 'Yes, that is common. You form a GmbH and contribute your sole business as a contribution in kind or sell it to the company. A contribution in kind requires a formation report, and the register checks the value. For tax purposes this can be done without realising hidden reserves if the Reorganisation Tax Act conditions are met.' },
      { q: 'Are GbR partners liable for each other’s debts?', a: 'For the partnership’s debts, yes, each with all their assets. A creditor can pick the partner with the most money. You are not liable for a partner’s private debts. If that risk worries you, form a UG or GmbH with several shareholders instead.' },
      { q: 'Is the UG a separate legal form?', a: 'No. The UG is a GmbH with special rules: capital below the minimum, a compulsory reserve, cash contributions only and the words “haftungsbeschränkt” in its name. Once it reaches the minimum capital through the reserve or a payment, it can rename itself a GmbH without being formed anew.' },
      { q: 'Does a GbR need a written agreement?', a: 'No, a GbR can arise from an oral agreement or simply acting together. A written agreement is still strongly advised: it settles profit sharing, management and leaving. Without one, the Civil Code rules apply, which for example provide for joint management, meaning all partners must act together.' },
    ],
  },
});
