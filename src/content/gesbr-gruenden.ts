import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const e = (H: Helpers, f: 'gesbr' | 'og' | 'einzel', el = true) => H.M.atEintragung(f, el);

export default defineGuide({
  id: 'gesbr-gruenden',
  group: 'alpen',
  order: 51,
  mini: 'gesbr',
  tool: 'mini',
  miniHref: 'gmbh-gruenden-oesterreich',
  related: ['gmbh-gruenden-oesterreich', 'gbr-gruenden', 'firma-gruenden', 'stammkapital-gmbh'],
  sources: ['atAbgb', 'atGgg', 'atGewo'],
  de: {
    slug: 'gesbr-gruenden',
    nav: 'GesbR, OG oder e.U.',
    card: 'GesbR, OG, KG oder eingetragenes Einzelunternehmen in Österreich: was der Firmenbucheintrag kostet.',
    title: 'GesbR gründen 2026: OG, KG und e.U. im Firmenbuch, Gebühren',
    description: 'GesbR gründen 2026: warum die GesbR nicht ins Firmenbuch kommt und was die Eintragung einer OG, KG oder eines Einzelunternehmens in Österreich kostet.',
    h1: 'GesbR, OG oder Einzelunternehmen: was kostet das Firmenbuch?',
    intro: 'Eine GesbR gründen Sie ohne Firmenbuch; OG, KG und e.U. zahlen bei der Eintragung Gerichtsgebühren. Wählen Sie die Rechtsform und ob Sie elektronisch einreichen: der Rechner zeigt die Gerichtsgebühren des Firmenbuchs nach dem Gerichtsgebührengesetz.',
    resume: (H) => `In Österreich ist die Gesellschaft bürgerlichen Rechts, kurz GesbR, die einfachste Form der Zusammenarbeit. Sie entsteht durch einen formlosen Vertrag nach §§ 1175 ff. ABGB, hat kein Mindestkapital und kann nicht ins Firmenbuch eingetragen werden. Gerichtsgebühren fallen deshalb keine an. Die Gesellschafter haften persönlich und unbeschränkt, jeder meldet sein Gewerbe selbst an. Wächst die GesbR über die Schwelle der Rechnungslegungspflicht des Unternehmensgesetzbuchs, muss sie sich in eine offene Gesellschaft (OG) oder Kommanditgesellschaft (KG) umwandeln und eintragen lassen. Die Eintragung einer OG oder KG kostet ${H.eur(e(H, 'og').summe)} an Gerichtsgebühren, wenn elektronisch eingereicht wird. Ein Einzelunternehmer kann sich als „e.U.“ eintragen lassen; das kostet ${H.eur(e(H, 'einzel').summe)}. Auch hier gilt bei Neugründungen das NeuFöG, das Eintragungsgebühren erlässt. Die Unterschriften auf der Anmeldung beglaubigt ein Notar oder das Gericht; diese Kosten sind nicht im Rechner. Die Gewerbeanmeldung selbst ist in Österreich gebührenfrei.`,
    body: (H) => `<h2>Gebühren beim Firmenbuch</h2>
${H.table(['Rechtsform', 'Eintragung', 'Eingabe', 'Zusammen'], [
  ['GesbR', '–', '–', H.eur(e(H, 'gesbr').summe)],
  ['OG oder KG, elektronisch', H.eur(e(H, 'og').eintragung), H.eur(e(H, 'og').eingabe), H.eur(e(H, 'og').summe)],
  ['OG oder KG, Papier', H.eur(e(H, 'og', false).eintragung), H.eur(e(H, 'og', false).eingabe), H.eur(e(H, 'og', false).summe)],
  ['Einzelunternehmen (e.U.), elektronisch', H.eur(e(H, 'einzel').eintragung), H.eur(e(H, 'einzel').eingabe), H.eur(e(H, 'einzel').summe)],
], `${H.src('atGgg', 'Gerichtsgebührengesetz, Tarifpost 10')}, ohne NeuFöG`, ['l', 'r', 'r', 'r'])}
<h2>Wann aus der GesbR eine OG wird</h2>
<p>Die GesbR ist für Gelegenheitsgesellschaften, Arbeitsgemeinschaften und kleine Betriebe gedacht. Überschreitet das Unternehmen die Umsatzschwelle der Rechnungslegungspflicht nach § 189 UGB, ist es eintragungspflichtig, und die GesbR muss sich in eine OG oder KG umwandeln. Die genaue Schwelle haben wir im Gesetzestext für diese Seite nicht gelesen; der Rechner nennt sie deshalb nicht.</p>
<h2>Unterschied zur deutschen GbR</h2>
<p>Anders als in Deutschland gibt es für die österreichische GesbR kein eigenes Register. Für Grundstücke werden in Österreich die einzelnen Gesellschafter eingetragen. Die deutsche Regelung zur eGbR zeigt ${H.a('gbr-gruenden', 'die Seite zur GbR')}.</p>
<h2>Gewerbe</h2>
<p>Jeder Gesellschafter einer GesbR, der ein Gewerbe ausübt, braucht eine eigene Gewerbeberechtigung nach der ${H.src('atGewo', 'Gewerbeordnung 1994')}. Eine OG oder KG meldet das Gewerbe als Gesellschaft an und bestellt für reglementierte Gewerbe einen gewerberechtlichen Geschäftsführer.</p>
<h2>Was der Rechner nicht enthält</h2>
<p>Beglaubigung beim Notar oder Gericht, Beratung und laufende Kosten wie Sozialversicherung und Kammerumlage fehlen. Der Rechner zeigt nur die Gerichtsgebühren, deren Tarif wir gelesen haben.</p>`,
    faqs: (H) => [
      { q: 'Kann eine GesbR einen Firmennamen führen?', a: 'Nein, nicht im Sinne einer eingetragenen Firma. Die GesbR tritt unter den Namen ihrer Gesellschafter auf und darf eine Geschäftsbezeichnung verwenden, die nicht wie eine Firma wirkt. Wer einen geschützten Firmennamen will, muss eine OG, KG oder ein eingetragenes Einzelunternehmen gründen.' },
      { q: 'Wer haftet bei einer OG?', a: 'Alle Gesellschafter persönlich, unbeschränkt und solidarisch, wie bei der GesbR. Bei der KG haftet mindestens ein Komplementär unbeschränkt, die Kommanditisten nur bis zur Höhe ihrer eingetragenen Haftsumme. Wer gar nicht persönlich haften will, wählt eine GmbH als Komplementärin oder gleich eine GmbH.' },
      { q: 'Gilt die NeuFöG-Befreiung auch für OG und KG?', a: 'Ja, für Neugründungen. Das Neugründungs-Förderungsgesetz erlässt die Gerichtsgebühren für die Eintragungen, wenn die Neugründung auf dem amtlichen Formular bestätigt ist. Wie bei der GmbH sagt der Wortlaut nicht ausdrücklich, ob auch die Eingabengebühr entfällt; wir rechnen sie vorsichtshalber mit. Fragen Sie im Zweifel beim Firmenbuchgericht nach, bevor Sie die Eingabe einreichen.' },
      { q: 'Wer beglaubigt die Unterschriften für das Firmenbuch?', a: 'Ein Notar oder das Bezirksgericht. Die Anmeldung zum Firmenbuch braucht beglaubigte Unterschriften aller vertretungsbefugten Gesellschafter und Musterzeichnungen. Die Kosten dafür richten sich nach dem Notariatstarif oder dem Gerichtsgebührengesetz und sind nicht Teil dieses Rechners, weil sie vom Umfang der Anmeldung abhängen.' },
    ],
  },
  en: {
    slug: 'austria-partnership-gesbr',
    nav: 'GesbR, OG or e.U.',
    card: 'GesbR, OG, KG or registered sole trader in Austria: what the company register entry costs.',
    title: 'GesbR gründen 2026: OG, KG and e.U. company register fees',
    description: 'GesbR gründen in English: why an Austrian GesbR cannot be registered and what registering an OG, a KG or a sole trader in Austria costs in court fees.',
    h1: 'GesbR, OG or sole trader: what does the company register cost?',
    intro: 'GesbR gründen, forming a civil-law partnership in Austria, needs no company register entry; OG, KG and e.U. pay court fees when registered. Choose the legal form and whether you file electronically: the calculator shows the company register court fees under the Court Fees Act.',
    resume: (H) => `In Austria the civil-law partnership, the GesbR, is the simplest form of working together. It arises from an informal agreement under §§ 1175 ff. of the Civil Code (ABGB), has no minimum capital and cannot be entered in the company register (Firmenbuch). So no court fees arise. The partners are personally and fully liable, and each registers their own trade. If the GesbR grows beyond the accounting threshold of the Business Code (UGB), it must convert into a general partnership (OG) or limited partnership (KG) and register. Registering an OG or KG costs ${H.eur(e(H, 'og').summe)} in court fees when filed electronically. A sole trader can register as an “e.U.”; that costs ${H.eur(e(H, 'einzel').summe)}. For new businesses the NeuFöG also applies here and waives registration fees. A notary or the court certifies the signatures on the filing; those costs are not in the calculator. Registering a trade itself is free of charge in Austria.`,
    body: (H) => `<h2>Company register fees</h2>
${H.table(['Legal form', 'Registration', 'Filing', 'Total'], [
  ['GesbR', '–', '–', H.eur(e(H, 'gesbr').summe)],
  ['OG or KG, electronic', H.eur(e(H, 'og').eintragung), H.eur(e(H, 'og').eingabe), H.eur(e(H, 'og').summe)],
  ['OG or KG, paper', H.eur(e(H, 'og', false).eintragung), H.eur(e(H, 'og', false).eingabe), H.eur(e(H, 'og', false).summe)],
  ['Sole trader (e.U.), electronic', H.eur(e(H, 'einzel').eintragung), H.eur(e(H, 'einzel').eingabe), H.eur(e(H, 'einzel').summe)],
], `${H.src('atGgg', 'Court Fees Act, tariff item 10')}, without NeuFöG`, ['l', 'r', 'r', 'r'])}
<h2>When a GesbR becomes an OG</h2>
<p>The GesbR is meant for occasional partnerships, joint ventures and small businesses. If the business exceeds the turnover threshold for accounting under § 189 UGB, it must register, and the GesbR has to convert into an OG or KG. We have not read the exact threshold in the statute for this page, so the calculator does not state it.</p>
<h2>Difference from the German GbR</h2>
<p>Unlike in Germany, there is no separate register for the Austrian GesbR. For land, the individual partners are entered in the Austrian land register. The German eGbR rules are on ${H.a('gbr-gruenden', 'the GbR page')}.</p>
<h2>Trade</h2>
<p>Each partner of a GesbR who carries on a trade needs their own trade licence under the ${H.src('atGewo', 'Trade Act 1994')}. An OG or KG registers the trade as a company.</p>`,
    faqs: (H) => [
      { q: 'Can a GesbR use a business name?', a: 'No, not in the sense of a registered business name. The GesbR acts under the names of its partners and may use a business description that does not look like a registered name. If you want a protected business name, you must form an OG, a KG or a registered sole trader business.' },
      { q: 'Who is liable in an OG?', a: 'All partners, personally, without limit and jointly, as in a GesbR. In a KG at least one general partner is fully liable, the limited partners only up to their registered liability amount. If nobody should be personally liable, use a GmbH as general partner or simply form a GmbH.' },
      { q: 'Does the NeuFöG exemption apply to an OG or KG?', a: 'Yes, for new businesses. The New Business Promotion Act waives court fees for the entries if the new formation is confirmed on the official form. As with the GmbH, the wording does not say expressly whether the filing fee also lapses; we include it to be safe.' },
      { q: 'Who certifies signatures for the company register?', a: 'A notary or the district court. The filing needs certified signatures of all partners with power of representation, plus specimen signatures. Those costs follow the notary tariff or the Court Fees Act and are not part of this calculator, because they depend on the scope of the filing.' },
    ],
  },
});
