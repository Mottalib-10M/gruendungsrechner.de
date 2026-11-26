import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const B = (H: Helpers) => H.M.DE.hgb;

export default defineGuide({
  id: 'kleingewerbe-anmelden',
  group: 'gewerbe',
  order: 3,
  mini: 'kaufmann',
  tool: 'mini',
  miniHref: 'einzelunternehmen-gruenden',
  related: ['gewerbe-anmelden', 'einzelunternehmen-gruenden', 'handelsregistereintrag', 'firma-gruenden', 'kleinunternehmer-anmelden'],
  sources: ['hgb1', 'hgb29', 'hgb241a', 'ao141'],
  de: {
    slug: 'kleingewerbe-anmelden',
    nav: 'Kleingewerbe oder Kaufmann',
    card: 'Bleiben Sie Kleingewerbetreibender, oder sind Sie schon Kaufmann mit Registerpflicht?',
    title: 'Kleingewerbe anmelden 2026: oder schon Kaufmann nach HGB?',
    description: 'Kleingewerbe anmelden 2026: prüfen Sie, ob Ihr Betrieb Kleingewerbe bleibt oder als Handelsgewerbe ins Handelsregister muss, mit der Grenze für die Bilanz.',
    h1: 'Kleingewerbe oder Kaufmann: was gilt für Ihren Betrieb?',
    intro: 'Wer ein Kleingewerbe anmelden will, prüft zuerst, ob der Betrieb nicht schon ein Handelsgewerbe ist. Geben Sie Umsatz, Gewinn und Zuschnitt Ihres Betriebs an: der Rechner ordnet ihn nach § 1 HGB ein und zeigt, ob Bilanz und Handelsregister folgen.',
    resume: (H) => `„Kleingewerbe“ ist kein eigenes Formular, sondern eine Einordnung. Jedes Gewerbe ist nach § 1 HGB zunächst ein Handelsgewerbe; Sie sind dann Kaufmann und müssen sich ins Handelsregister eintragen lassen. Die Ausnahme: Ihr Betrieb braucht nach Art und Umfang keinen kaufmännisch eingerichteten Geschäftsbetrieb. Dann sind Sie Kleingewerbetreibender, melden nur beim Gewerbeamt an und führen eine einfache Einnahmenüberschussrechnung. Eine feste Umsatzgrenze nennt das HGB dafür nicht. Gerichte schauen auf Umsatz, Zahl der Beschäftigten, Lieferanten, Kredite, Lager und Komplexität. Fest sind dagegen die Grenzen für die Bilanz: ab ${H.eur(B(H).bilanzUmsatz)} Umsatz oder ${H.eur(B(H).bilanzUeberschuss)} Gewinn im Jahr müssen Sie bilanzieren, nach HGB als Kaufmann und nach der Abgabenordnung auf Aufforderung des Finanzamts. Wer darunter bleibt und einfach arbeitet, bleibt meist Kleingewerbe. Achtung: Kleingewerbe ist nicht dasselbe wie Kleinunternehmer; das eine regelt das Handelsrecht, das andere die Umsatzsteuer.`,
    body: (H) => `<h2>Kleingewerbe anmelden: woran das Handelsgewerbe erkannt wird</h2>
<p>Nach ${H.src('hgb1', '§ 1 Abs. 2 HGB')} ist jeder Gewerbebetrieb ein Handelsgewerbe, „es sei denn“, er erfordert keinen kaufmännischen Geschäftsbetrieb. Die Beweislast liegt also beim Unternehmer. In der Praxis sprechen für den Kaufmann: viele Geschäftsvorfälle, mehrere Angestellte, ein Lager, Kredite, Geschäfte mit Lieferanten auf Rechnung, mehrere Standorte. Ein Ein-Personen-Onlinebüro mit wenigen Kunden bleibt typischerweise Kleingewerbe.</p>
<h2>Was der Kaufmann zusätzlich tut</h2>
<p>Der Kaufmann muss seine Firma nach ${H.src('hgb29', '§ 29 HGB')} zur Eintragung anmelden, mit dem Zusatz „e.K.“. Das kostet Notar und Registergericht; die Seite ${H.a('einzelunternehmen-gruenden', 'Einzelunternehmen gründen')} rechnet es aus. Er führt Bücher nach HGB und stellt eine Bilanz auf, sofern er nicht unter den Grenzen von ${H.src('hgb241a', '§ 241a HGB')} bleibt. Für ihn gelten außerdem strengere Regeln beim Handelskauf, etwa die sofortige Rüge mangelhafter Ware.</p>
${H.table(['Grenze', 'Umsatz im Jahr', 'Gewinn im Jahr'], [
  ['Bilanz nach HGB (§ 241a)', H.eur(B(H).bilanzUmsatz), H.eur(B(H).bilanzUeberschuss)],
  ['Buchführung nach AO (§ 141)', H.eur(H.M.DE.ao.buchfuehrungUmsatz), H.eur(H.M.DE.ao.buchfuehrungGewinn)],
], 'Wer an zwei aufeinanderfolgenden Abschlussstichtagen eine Grenze überschreitet, bilanziert', ['l', 'r', 'r'])}
<h2>Freiwillig eintragen</h2>
<p>Auch ein Kleingewerbetreibender darf sich eintragen lassen und wird dadurch Kaufmann (§ 2 HGB). Das lohnt sich, wenn Geschäftspartner ein „e.K.“ erwarten oder Sie einen Firmennamen schützen wollen, der nicht Ihr bürgerlicher Name ist. Dafür übernehmen Sie die Pflichten des HGB.</p>`,
    faqs: (H) => [
      { q: 'Gibt es eine Umsatzgrenze, ab der ich kein Kleingewerbe mehr bin?', a: `Nein, nicht im HGB. Die Grenzen von ${H.eur(B(H).bilanzUmsatz)} Umsatz und ${H.eur(B(H).bilanzUeberschuss)} Gewinn betreffen die Bilanzpflicht, nicht die Frage, ob Sie Kaufmann sind. Ein Händler mit wenig Gewinn, aber großem Lager und Personal kann trotzdem Kaufmann sein. Entscheidend ist das Gesamtbild des Betriebs.` },
      { q: 'Wer merkt, dass ich ins Handelsregister müsste?', a: 'Das Registergericht kann Sie mit einem Zwangsgeld zur Anmeldung anhalten, oft auf Hinweis der IHK, die Ihre Daten vom Gewerbeamt erhält. Auch das Finanzamt fordert ab den Grenzen der Abgabenordnung zur Buchführung auf. Unterbleibt die Eintragung, sind Sie trotzdem Kaufmann; die Pflichten gelten auch ohne Eintrag.' },
      { q: 'Ist ein Kleingewerbe automatisch von der Umsatzsteuer befreit?', a: 'Nein. Das ist eine Verwechslung: die Befreiung heißt Kleinunternehmerregelung und steht im Umsatzsteuergesetz. Sie hängt allein vom Umsatz ab und gilt auch für Freiberufler und eingetragene Kaufleute. Ob Sie sie wählen, geben Sie im Fragebogen zur steuerlichen Erfassung an, nicht beim Gewerbeamt.' },
      { q: 'Kann ich vom Kaufmann wieder zum Kleingewerbe werden?', a: 'Ja. Schrumpft der Betrieb so, dass er keinen kaufmännischen Geschäftsbetrieb mehr braucht, können Sie die Löschung der Firma beantragen. Solange Sie eingetragen sind, bleiben Sie Kaufmann. Die Löschung beglaubigt der Notar; eine Registergebühr fällt für das Erlöschen der Firma nicht an.' },
    ],
  },
  en: {
    slug: 'small-trade-or-merchant',
    nav: 'Small trade or merchant',
    card: 'Are you still a small trader, or already a merchant who must be on the commercial register?',
    title: 'Kleingewerbe or Kaufmann 2026: small trade vs merchant test',
    description: 'Kleingewerbe or Kaufmann 2026: check whether your business stays a small trade or must join the commercial register as a merchant, with the accounts thresholds.',
    h1: 'Kleingewerbe or Kaufmann: which applies to your business?',
    intro: 'Kleingewerbe or Kaufmann: German law sorts every business as a small trade or a merchant. Enter turnover, profit and the shape of your business: the calculator classifies it under s. 1 HGB and shows whether accounts and the commercial register follow.',
    resume: (H) => `“Kleingewerbe”, a small trade, is not a form of its own but a classification. Under s. 1 of the German Commercial Code (HGB) every trade is first a commercial business; you are then a merchant (Kaufmann) and must be entered in the commercial register. The exception: your business does not need a commercially organised operation, given its type and size. Then you are a small trader, register only with the trade office and keep simple cash-basis accounts. The HGB sets no fixed turnover limit for this. Courts look at turnover, staff, suppliers, loans, stock and complexity. The limits for a balance sheet are fixed, though: from ${H.eur(B(H).bilanzUmsatz)} turnover or ${H.eur(B(H).bilanzUeberschuss)} profit a year you must draw up a balance sheet, as a merchant under the HGB and, when the tax office asks, under the Fiscal Code. If you stay below and keep things simple, you usually remain a small trade. Note: a small trade is not the same as the small-business VAT scheme.`,
    body: (H) => `<h2>Kleingewerbe or Kaufmann: how a commercial business is recognised</h2>
<p>Under ${H.src('hgb1', 's. 1(2) HGB')} every trade is a commercial business “unless” it needs no commercially organised operation. The burden is on the business owner. In practice, signs of a merchant are: many transactions, several employees, stock, loans, buying from suppliers on credit, several sites. A one-person online office with a few clients is typically a small trade.</p>
<h2>What a merchant does on top</h2>
<p>A merchant must file the business name for registration under ${H.src('hgb29', 's. 29 HGB')}, with the suffix “e.K.”. That means a notary and the register court; ${H.a('einzelunternehmen-gruenden', 'the sole trader cost page')} works out the amount. A merchant keeps books under the HGB and draws up a balance sheet, unless below the limits of ${H.src('hgb241a', 's. 241a HGB')}. Stricter rules on commercial sales apply too, such as the duty to complain about defective goods at once.</p>
${H.table(['Threshold', 'Annual turnover', 'Annual profit'], [
  ['Balance sheet under HGB (§ 241a)', H.eur(B(H).bilanzUmsatz), H.eur(B(H).bilanzUeberschuss)],
  ['Bookkeeping under the Fiscal Code (§ 141 AO)', H.eur(H.M.DE.ao.buchfuehrungUmsatz), H.eur(H.M.DE.ao.buchfuehrungGewinn)],
], 'Exceeding a limit on two consecutive year-ends triggers balance-sheet accounting', ['l', 'r', 'r'])}
<h2>Registering voluntarily</h2>
<p>A small trader may also register and thereby becomes a merchant (s. 2 HGB). It is worth it if partners expect an “e.K.” or you want to protect a business name other than your own name. In return you take on the duties of the HGB.</p>`,
    faqs: (H) => [
      { q: 'Is there a turnover limit above which I am no longer a small trade?', a: `Not in the HGB. The limits of ${H.eur(B(H).bilanzUmsatz)} turnover and ${H.eur(B(H).bilanzUeberschuss)} profit concern the duty to draw up a balance sheet, not whether you are a merchant. A trader with little profit but a large stock and staff may still be a merchant. What counts is the overall picture of the business.` },
      { q: 'Who notices that I should be on the commercial register?', a: 'The register court can compel you to file by imposing a penalty payment, often after a hint from the chamber of commerce, which receives your data from the trade office. The tax office also orders bookkeeping once the Fiscal Code limits are reached. Without the entry you are still a merchant; the duties apply anyway.' },
      { q: 'Is a small trade automatically exempt from VAT?', a: 'No, that is a common mix-up. The exemption is the small-business scheme in the VAT Act. It depends only on turnover and also applies to freelancers and registered merchants. Whether you opt for it is something you state in the tax registration questionnaire, not at the trade office.' },
      { q: 'Can a merchant go back to being a small trade?', a: 'Yes. If the business shrinks so far that it no longer needs a commercial operation, you can apply to delete the business name from the register. As long as you are registered, you remain a merchant. A notary certifies the application; the register charges no fee for the name lapsing.' },
    ],
  },
});
