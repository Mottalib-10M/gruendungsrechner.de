import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const D = (H: Helpers) => H.M.DE.gmbh;
const start = (H: Helpers) => H.M.P.exemple.valeurs.kapitalUG;
const r = (H: Helpers, u: number) => H.M.ugRuecklage(start(H), u);

export default defineGuide({
  id: 'ug-gruenden',
  group: 'kapges',
  order: 31,
  mini: 'ruecklage',
  tool: 'mini',
  miniHref: 'ug-gruendung-kosten',
  related: ['ug-gruendung-kosten', 'gmbh-gruenden', 'stammkapital-gmbh', 'firma-gruenden'],
  sources: ['gmbhg5a', 'gmbhg5', 'gmbhg7'],
  de: {
    slug: 'ug-gruenden',
    nav: 'UG gründen: Rücklage',
    card: 'Wie viele Jahre Ihre UG Rücklagen bilden muss, bis sie zur GmbH werden kann.',
    title: 'UG gründen 2026: Rücklage und Weg zur GmbH berechnen',
    description: 'UG gründen 2026: berechnen Sie die Pflicht-Rücklage von einem Viertel des Jahresüberschusses und das Jahr, in dem Ihre UG das Mindestkapital erreicht.',
    h1: 'UG gründen: in wie vielen Jahren wird sie zur GmbH?',
    intro: 'Eine UG gründen Sie mit wenig Kapital, aber mit der Pflicht zur Rücklage. Geben Sie Stammkapital und erwarteten Jahresüberschuss ein: der Rechner zeigt die Pflicht-Rücklage pro Jahr und wann das Mindestkapital erreicht ist.',
    resume: (H) => `Die Unternehmergesellschaft (haftungsbeschränkt) ist eine GmbH, die mit weniger als ${H.eur(D(H).stammkapitalMin)} Stammkapital startet, ab einem Euro. Der Preis dafür steht in § 5a Abs. 3 GmbHG: die UG muss jedes Jahr ein Viertel ihres Jahresüberschusses, gemindert um einen Verlustvortrag, in eine gesetzliche Rücklage einstellen. Die Rücklage darf nur für eine Kapitalerhöhung aus Gesellschaftsmitteln oder zum Ausgleich von Verlusten verwendet werden, nicht für Ausschüttungen. Die Pflicht endet, wenn das Stammkapital durch eine Erhöhung das Mindestkapital einer GmbH erreicht. Dann darf sich die UG in GmbH umbenennen. Mit ${H.eur(start(H))} Startkapital und ${H.eur(H.M.P.exemple.valeurs.gewinn)} Jahresüberschuss braucht die UG ${r(H, H.M.P.exemple.valeurs.gewinn).jahreBisZiel ?? '–'} Jahre, bis Stammkapital und Rücklage zusammen das Mindestkapital erreichen. Die Rücklage füllt sich nicht von allein ins Stammkapital: die Gesellschafter beschließen die Kapitalerhöhung, ein Notar beurkundet sie, das Register trägt sie ein.`,
    body: (H) => `<h2>UG gründen: Rücklage nach Jahresüberschuss</h2>
${H.table(['Jahresüberschuss', 'Rücklage pro Jahr', 'Jahre bis zum Mindestkapital'], [0.5, 1, 2, 4].map((f) => f * H.M.P.exemple.valeurs.gewinn).map((u) => [H.eur(u), H.eur(u * D(H).ugRuecklageAnteil), String(r(H, u).jahreBisZiel ?? '–')]), `UG mit ${H.eur(start(H))} Startkapital, ohne Verlustvortrag`, ['r', 'r', 'r'])}
<p>Die Rechnung folgt ${H.src('gmbhg5a', '§ 5a Abs. 3 GmbHG')}: ein Viertel des um den Verlustvortrag geminderten Jahresüberschusses. Schüttet die UG den Rest aus, bleibt nur die Rücklage; behält sie ihn ein, wächst das Eigenkapital schneller, aber nur die Rücklage ist gesetzlich gebunden.</p>
<h2>Der schnellere Weg: Bareinlage</h2>
<p>Statt Jahre zu warten, können die Gesellschafter das Kapital jederzeit durch Einzahlung erhöhen. Erreicht das Stammkapital das Mindestkapital, gelten die Regeln der GmbH: bei der Erhöhung genügt dann, wie bei der Gründung einer GmbH, eine teilweise Einzahlung, sofern insgesamt die Hälfte des Mindestkapitals eingezahlt ist (${H.src('gmbhg7', '§ 7 Abs. 2 GmbHG')}). Bei der UG selbst muss jede Einlage voll und in bar geleistet sein.</p>
<h2>Was die Umwandlung kostet</h2>
<p>Die Kapitalerhöhung ist eine Satzungsänderung: Beschluss beim Notar, Anmeldung, Eintragung. Die Gebühren richten sich nach dem Erhöhungsbetrag. Was die erste Gründung kostet, zeigt ${H.a('ug-gruendung-kosten', 'der UG-Kostenrechner')}; ob eine GmbH von Anfang an möglich wäre, ${H.a('gmbh-gruenden', 'der Vergleich UG oder GmbH')}.</p>`,
    faqs: (H) => [
      { q: 'Was passiert, wenn die UG die Rücklage nicht bildet?', a: 'Dann ist der Jahresabschluss fehlerhaft, und ein Gewinnverwendungsbeschluss, der die Rücklage missachtet, ist nichtig. Ausschüttungen müssen die Gesellschafter zurückzahlen. Geschäftsführer, die solche Zahlungen veranlassen, haften der Gesellschaft. In einer Insolvenz prüft der Verwalter genau diesen Punkt und fordert unzulässige Ausschüttungen von den Gesellschaftern zurück.' },
      { q: 'Muss die UG nach Erreichen des Mindestkapitals GmbH heißen?', a: 'Nein. Sie darf den Zusatz „UG (haftungsbeschränkt)“ behalten. Nach der Kapitalerhöhung auf das Mindestkapital gelten aber die Regeln über die Rücklage nicht mehr, und die Gesellschaft kann jederzeit in GmbH umfirmieren. Viele tun das, weil der Name GmbH bei Banken und Kunden mehr Vertrauen weckt.' },
      { q: 'Zählt die Rücklage schon als Stammkapital?', a: 'Nein. Die Rücklage ist Eigenkapital, aber kein Stammkapital. Erst ein Beschluss über die Kapitalerhöhung aus Gesellschaftsmitteln wandelt sie um. Bis dahin steht im Handelsregister weiter das ursprüngliche Stammkapital, und die Sonderregeln der UG gelten fort, auch die Pflicht zur Rücklage und das Verbot von Sacheinlagen.' },
      { q: 'Muss die UG auch in Verlustjahren etwas zurücklegen?', a: 'Nein. Ohne Jahresüberschuss gibt es keine Rücklage. Ein Verlust aus einem Vorjahr wird sogar zuerst vom nächsten Überschuss abgezogen, bevor das Viertel berechnet wird. Der Rechner geht vereinfacht von einem gleichbleibenden Überschuss ohne Verlustvortrag aus. Schwankt Ihr Ergebnis stark, rechnen Sie mit dem Durchschnitt mehrerer Jahre.' },
    ],
  },
  en: {
    slug: 'ug-to-gmbh-reserve',
    nav: 'UG reserve to GmbH',
    card: 'How many years your UG must build reserves before it can become a GmbH.',
    title: 'UG gründen 2026: reserve and path to a full GmbH, calculated',
    description: 'UG gründen in English: work out the compulsory reserve of a quarter of annual surplus and the year your UG reaches the minimum share capital of a German GmbH.',
    h1: 'UG gründen: how many years until it can become a GmbH?',
    intro: 'UG gründen, forming a UG, means building a reserve until it can become a GmbH. Enter share capital and expected annual surplus: the calculator shows the compulsory reserve per year and when minimum capital is reached.',
    resume: (H) => `The Unternehmergesellschaft (haftungsbeschränkt), or UG, is a German GmbH that starts with less than ${H.eur(D(H).stammkapitalMin)} share capital, from one euro. The price is set out in s. 5a(3) of the GmbH Act: every year the UG must put a quarter of its annual surplus, reduced by any loss carried forward, into a statutory reserve. The reserve may only be used for a capital increase from company funds or to offset losses, not for dividends. The duty ends when share capital reaches the GmbH minimum through an increase. The UG may then rename itself a GmbH. With ${H.eur(start(H))} starting capital and ${H.eur(H.M.P.exemple.valeurs.gewinn)} annual surplus, the UG needs ${r(H, H.M.P.exemple.valeurs.gewinn).jahreBisZiel ?? '–'} years until capital and reserve together reach the minimum. The reserve does not flow into share capital by itself: the shareholders resolve the capital increase, a notary records it and the register enters it.`,
    body: (H) => `<h2>UG gründen: reserve by annual surplus</h2>
${H.table(['Annual surplus', 'Reserve per year', 'Years to minimum capital'], [0.5, 1, 2, 4].map((f) => f * H.M.P.exemple.valeurs.gewinn).map((u) => [H.eur(u), H.eur(u * D(H).ugRuecklageAnteil), String(r(H, u).jahreBisZiel ?? '–')]), `UG with ${H.eur(start(H))} starting capital, no loss carried forward`, ['r', 'r', 'r'])}
<p>The calculation follows ${H.src('gmbhg5a', 's. 5a(3) GmbHG')}: a quarter of the annual surplus less any loss carried forward. If the UG distributes the rest, only the reserve remains; if it retains it, equity grows faster, but only the reserve is tied by law.</p>
<h2>The faster route: a cash contribution</h2>
<p>Instead of waiting years, the shareholders can raise capital at any time by paying in. Once share capital reaches the minimum, GmbH rules apply: as at a GmbH formation, partial payment then suffices, as long as half the minimum capital is paid in overall (${H.src('gmbhg7', 's. 7(2) GmbHG')}). For the UG itself, every contribution must be paid in full and in cash.</p>
<h2>What the conversion costs</h2>
<p>The capital increase is an amendment of the articles: resolution before a notary, filing, entry. Fees depend on the amount of the increase. The cost of the original formation is shown by ${H.a('ug-gruendung-kosten', 'the UG cost calculator')}; whether a GmbH would be possible from the start, by ${H.a('gmbh-gruenden', 'the UG or GmbH comparison')}.</p>`,
    faqs: (H) => [
      { q: 'What happens if the UG does not build the reserve?', a: 'The annual accounts are then defective, and a profit appropriation resolution that ignores the reserve is void. Shareholders must repay distributions. Managing directors who arrange such payments are liable to the company. In an insolvency, the administrator checks exactly this point.' },
      { q: 'Must the UG be called a GmbH once it reaches minimum capital?', a: 'No. It may keep the “UG (haftungsbeschränkt)” suffix. After the increase to minimum capital, the reserve rules no longer apply, and the company can change its name to GmbH at any time. Many do, because the GmbH name inspires more trust with banks and customers.' },
      { q: 'Does the reserve already count as share capital?', a: 'No. The reserve is equity but not share capital. Only a resolution on a capital increase from company funds converts it. Until then the commercial register still shows the original share capital, and the special UG rules continue to apply.' },
      { q: 'Must the UG set aside something in loss-making years?', a: 'No. Without an annual surplus there is no reserve. A loss from a previous year is even deducted from the next surplus before the quarter is calculated. For simplicity the calculator assumes a constant surplus with no loss carried forward.' },
    ],
  },
});
