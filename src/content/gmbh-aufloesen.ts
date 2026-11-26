import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const kap = (H: Helpers) => H.M.P.exemple.valeurs.kapitalGmbH;
const auf = (H: Helpers) => H.M.spaetereEintragung('aufloesung', kap(H));
const loe = (H: Helpers) => H.M.loeschungGmbh(kap(H));
const pub = (H: Helpers) => H.M.isoAus(H.M.P.exemple.valeurs.startJahr, H.M.P.exemple.valeurs.startMonat, 1);
const CH = (H: Helpers) => H.M.CH;

export default defineGuide({
  id: 'gmbh-aufloesen',
  group: 'spaeter',
  order: 42,
  mini: 'sperrjahr',
  tool: 'mini',
  miniHref: 'handelsregistereintrag',
  related: ['handelsregistereintrag', 'gewerbe-abmelden', 'gmbh-gruendung-kosten', 'schweizer-gmbh-gruenden'],
  sources: ['gmbhg65', 'gmbhg73', 'atGmbhg', 'chOr', 'chGebv', 'chVshab', 'hreggebv'],
  de: {
    slug: 'gmbh-aufloesen',
    nav: 'GmbH auflösen',
    card: 'Ab wann eine aufgelöste GmbH ihr Vermögen verteilen und gelöscht werden darf: Sperrjahr in DE, AT, CH.',
    title: 'GmbH auflösen 2026: Sperrjahr, Löschung und Registerkosten',
    description: 'GmbH auflösen 2026: berechnen Sie das Ende des Sperrjahrs ab dem Gläubigeraufruf in Deutschland, Österreich oder der Schweiz und die Kosten im Register.',
    h1: 'GmbH auflösen: ab wann darf verteilt und gelöscht werden?',
    intro: 'Wer eine GmbH auflösen will, wartet in Deutschland vor der Verteilung des Vermögens das Sperrjahr ab. Wählen Sie das Land und den Tag, an dem der Aufruf an die Gläubiger veröffentlicht wurde: der Rechner nennt den frühesten Tag der Verteilung.',
    resume: (H) => `Eine GmbH endet nicht mit einem Beschluss. Die Gesellschafter beschließen die Auflösung, der Liquidator wird eingetragen, das Unternehmen wird abgewickelt, und erst danach wird die Gesellschaft gelöscht. Dazwischen liegt in Deutschland das Sperrjahr: nach § 73 GmbHG darf das restliche Vermögen erst verteilt werden, wenn ein Jahr seit der Bekanntmachung des Gläubigeraufrufs vergangen ist. Wird der Aufruf am ${H.date(pub(H))} veröffentlicht, ist die Verteilung frühestens am ${H.date(H.M.sperrfrist('de', pub(H)).ab)} erlaubt. Österreich verlangt nur drei Monate ab der Aufforderung an die Gläubiger. In der Schweiz gilt ebenfalls ein Jahr, das auf drei Monate sinkt, wenn ein zugelassener Revisionsexperte bestätigt, dass die Schulden getilgt sind. Die Registerkosten sind in Deutschland überschaubar: die Eintragung von Auflösung und Liquidator kostet bei ${H.eur(kap(H))} Stammkapital ${H.eur(auf(H).gesamt, 2)}, die spätere Löschung beim Register nichts, beim Notar ${H.eur(loe(H).notarBrutto, 2)}. Teurer sind Abschlüsse und Steuererklärungen der Liquidationszeit.`,
    body: (H) => `<h2>GmbH auflösen: die Schritte in Deutschland</h2>
${H.table(['Schritt', 'Kosten', 'Rechtsgrundlage'], [
  ['Auflösungsbeschluss, Anmeldung von Auflösung und Liquidator', H.eur(auf(H).gesamt, 2), H.src('gmbhg65', '§ 65 GmbHG')],
  ['Gläubigeraufruf in den Gesellschaftsblättern', 'Veröffentlichungskosten, nicht gerechnet', H.src('gmbhg65', '§ 65 Abs. 2 GmbHG')],
  ['Sperrjahr', '–', H.src('gmbhg73', '§ 73 GmbHG')],
  ['Anmeldung der Löschung', H.eur(loe(H).gesamt, 2), H.src('hreggebv', 'HRegGebV')],
], `GmbH mit ${H.eur(kap(H))} Stammkapital; Notar mit Umsatzsteuer und Register, gerechnet mit dem Rechner dieser Seite`, ['l', 'r', 'l'])}
<p>Während des Sperrjahrs führt der Liquidator die Geschäfte zu Ende, verkauft das Vermögen und bezahlt die Schulden. Bekannte Gläubiger müssen befriedigt oder gesichert sein. Wer vor Ablauf verteilt, haftet als Liquidator persönlich, und die Gesellschafter müssen zurückzahlen.</p>
<h2>Österreich und die Schweiz</h2>
${H.table(['Land', 'Sperrfrist', 'Verteilung frühestens'], [
  ['Deutschland', '12 Monate', H.date(H.M.sperrfrist('de', pub(H)).ab)],
  ['Österreich', '3 Monate', H.date(H.M.sperrfrist('at', pub(H)).ab)],
  ['Schweiz', '12 Monate', H.date(H.M.sperrfrist('ch', pub(H)).ab)],
  ['Schweiz, mit Bestätigung', '3 Monate', H.date(H.M.sperrfrist('ch', pub(H), true).ab)],
], `Aufruf veröffentlicht am ${H.date(pub(H))}`, ['l', 'l', 'l'])}
<p>In der Schweiz kostet die Eintragung der Auflösung ${H.chf(CH(H).hr.aufloesung)}, die Löschung ${H.chf(CH(H).hr.loeschung)} (${H.src('chGebv', 'Gebührenverordnung')}); jede Publikation des Schuldenrufs im Handelsamtsblatt kostet ${H.chf(CH(H).hr.schuldenruf)} (${H.src('chVshab', 'Verordnung über das SHAB')}). Für Österreich haben wir die Gebühren der Löschung nicht gelesen.</p>
<h2>Was vorher kommt</h2>
<p>Das Gewerbe meldet der Liquidator ab, sobald die Tätigkeit endet; dazu ${H.a('gewerbe-abmelden', 'die Seite zur Abmeldung')}.</p>`,
    faqs: (H) => [
      { q: 'Kann ich das Sperrjahr abkürzen?', a: 'In Deutschland nicht. Das Jahr läuft ab der Bekanntmachung des Gläubigeraufrufs und gilt auch, wenn keine Schulden bestehen. Eine schnellere Alternative ist der Verkauf der GmbH als Ganzes, etwa als Vorratsgesellschaft, oder eine Verschmelzung auf eine andere Gesellschaft. Beide Wege kosten Notar und Register, sparen aber die Wartezeit.' },
      { q: 'Muss die GmbH im Sperrjahr noch Steuererklärungen abgeben?', a: 'Ja. Die Gesellschaft besteht fort und bleibt steuerpflichtig. Für den Liquidationszeitraum wird ein Abwicklungsgewinn ermittelt, und für die Zeit davor ein Rumpfgeschäftsjahr abgeschlossen. Auch Jahresabschlüsse und deren Offenlegung bleiben Pflicht, bis die Löschung eingetragen ist. Erst danach erlischt die Gesellschaft auch steuerlich.' },
      { q: 'Was passiert mit Schulden, die nach der Löschung auftauchen?', a: 'Taucht noch Vermögen auf, etwa eine Steuererstattung, wird eine Nachtragsliquidation durchgeführt, und das Gericht bestellt einen Nachtragsliquidator. Für Schulden haften die Gesellschafter grundsätzlich nicht, wenn das Sperrjahr eingehalten wurde. Hat der Liquidator zu früh verteilt, haftet er persönlich, und die Empfänger müssen das Erhaltene zurückzahlen.' },
      { q: 'Ist die Löschung beim Registergericht wirklich gebührenfrei?', a: 'Ja. Das Gebührenverzeichnis der Handelsregistergebührenverordnung stellt die Löschung einer Gesellschaft gebührenfrei. Kosten entstehen nur beim Notar, der die Anmeldung beglaubigt, und bei der vorherigen Eintragung von Auflösung und Liquidator. Diese Eintragung ist kostenpflichtig, weil sie zwei Tatsachen umfasst: die Auflösung selbst und die Person des Liquidators.' },
    ],
  },
  en: {
    slug: 'dissolve-gmbh-blocking-year',
    nav: 'Dissolve a GmbH',
    card: 'When a dissolved GmbH may distribute its assets and be struck off: blocking year in DE, AT, CH.',
    title: 'GmbH auflösen 2026: blocking year, deletion, register cost',
    description: 'GmbH auflösen in English: work out when the blocking year ends after the notice to creditors in Germany, Austria or Switzerland, and the register costs.',
    h1: 'Dissolving a GmbH: when can assets be distributed and the company struck off?',
    intro: 'GmbH auflösen, dissolving a GmbH, means waiting out the blocking year in Germany before assets are distributed. Choose the country and the day the notice to creditors was published: the calculator gives the earliest day of distribution.',
    resume: (H) => `A GmbH does not end with a resolution. The shareholders resolve to dissolve it, the liquidator is registered, the business is wound up, and only then is the company struck off. In Germany the blocking year (Sperrjahr) lies in between: under § 73 of the GmbH Act, remaining assets may only be distributed once a year has passed since the notice to creditors was published. If the notice is published on ${H.date(pub(H))}, distribution is allowed at the earliest on ${H.date(H.M.sperrfrist('de', pub(H)).ab)}. Austria requires only three months from the call to creditors. Switzerland also applies a year, cut to three months if a licensed audit expert confirms that the debts have been paid. Register costs in Germany are modest: entering the dissolution and the liquidator costs ${H.eur(auf(H).gesamt, 2)} with ${H.eur(kap(H))} share capital, the later deletion nothing at the register and ${H.eur(loe(H).notarBrutto, 2)} at the notary. Accounts and tax returns for the liquidation period cost more.`,
    body: (H) => `<h2>GmbH auflösen: the steps in Germany</h2>
${H.table(['Step', 'Cost', 'Legal basis'], [
  ['Dissolution resolution, filing dissolution and liquidator', H.eur(auf(H).gesamt, 2), H.src('gmbhg65', '§ 65 GmbHG')],
  ['Notice to creditors in the company gazette', 'publication cost, not included', H.src('gmbhg65', '§ 65(2) GmbHG')],
  ['Blocking year', '–', H.src('gmbhg73', '§ 73 GmbHG')],
  ['Filing the deletion', H.eur(loe(H).gesamt, 2), H.src('hreggebv', 'HRegGebV')],
], `GmbH with ${H.eur(kap(H))} share capital; notary incl. VAT and register, computed with this page’s calculator`, ['l', 'r', 'l'])}
<p>During the blocking year the liquidator completes business, sells the assets and pays the debts. Known creditors must be paid or secured. A liquidator who distributes before the year is up is personally liable, and the shareholders must pay back.</p>
<h2>Austria and Switzerland</h2>
${H.table(['Country', 'Blocking period', 'Earliest distribution'], [
  ['Germany', '12 months', H.date(H.M.sperrfrist('de', pub(H)).ab)],
  ['Austria', '3 months', H.date(H.M.sperrfrist('at', pub(H)).ab)],
  ['Switzerland', '12 months', H.date(H.M.sperrfrist('ch', pub(H)).ab)],
  ['Switzerland, with confirmation', '3 months', H.date(H.M.sperrfrist('ch', pub(H), true).ab)],
], `Notice published on ${H.date(pub(H))}`, ['l', 'l', 'l'])}
<p>In Switzerland, entering the dissolution costs ${H.chf(CH(H).hr.aufloesung)}, the deletion ${H.chf(CH(H).hr.loeschung)} (${H.src('chGebv', 'fee ordinance')}); each publication of the call to creditors in the official gazette costs ${H.chf(CH(H).hr.schuldenruf)} (${H.src('chVshab', 'gazette ordinance')}). For Austria we have not read the deletion fees.</p>
<h2>What comes first</h2>
<p>The liquidator deregisters the trade once trading ends; see ${H.a('gewerbe-abmelden', 'the deregistration page')}.</p>`,
    faqs: (H) => [
      { q: 'Can I shorten the blocking year?', a: 'Not in Germany. The year runs from the publication of the notice to creditors and applies even if there are no debts. A faster alternative is selling the whole GmbH, for instance as a shelf company, or merging it into another company. Both cost a notary and the register but save the wait.' },
      { q: 'Must the GmbH still file tax returns during the blocking year?', a: 'Yes. The company continues to exist and remains liable to tax. A winding-up profit is determined for the liquidation period, and a short financial year is closed for the time before. Annual accounts and their publication also remain compulsory until the deletion is registered.' },
      { q: 'What happens to debts that surface after deletion?', a: 'If assets surface, such as a tax refund, a supplementary liquidation takes place and the court appoints a supplementary liquidator. Shareholders are generally not liable for debts if the blocking year was observed. A liquidator who distributed too early is personally liable.' },
      { q: 'Is deletion at the register court really free?', a: 'Yes. The commercial register fee schedule makes the deletion of a company free of charge. Costs arise only at the notary who certifies the filing, and for the earlier entry of dissolution and liquidator. That entry is charged because it covers two facts.' },
    ],
  },
});
