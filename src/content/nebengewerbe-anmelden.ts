import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const I = (H: Helpers) => H.M.DE.ihk;
const gewinn = (H: Helpers) => H.M.P.exemple.valeurs.gewinn;
const muc = (H: Helpers, jahr: number, gruender: boolean) => H.M.ihkBeitrag('muenchen', gewinn(H), false, jahr, gruender);

export default defineGuide({
  id: 'nebengewerbe-anmelden',
  group: 'gewerbe',
  order: 5,
  mini: 'ihkbeitrag',
  tool: 'mini',
  miniHref: 'nebenberuflich-selbststaendig',
  related: ['nebenberuflich-selbststaendig', 'gewerbe-anmelden', 'kleingewerbe-anmelden', 'gewerbe-abmelden'],
  sources: ['ihkg2', 'ihkg3', 'ihkMuenchen', 'ihkFrankfurt', 'ihkKoeln'],
  de: {
    slug: 'nebengewerbe-anmelden',
    nav: 'Nebengewerbe und IHK-Beitrag',
    card: 'Was die IHK von Ihrem Nebengewerbe verlangt, mit Befreiung für Kleinbetriebe und Gründer.',
    title: 'Nebengewerbe anmelden 2026: IHK-Beitrag und Befreiungen',
    description: 'Nebengewerbe anmelden 2026: IHK-Beitrag für München, Frankfurt oder Köln berechnen, mit der Befreiung für Kleinbetriebe und den vier Gründerjahren nach IHKG.',
    h1: 'Nebengewerbe: was kostet die IHK im Jahr?',
    intro: (H) => `Wer ein Nebengewerbe anmelden will, wird in der Regel Mitglied der IHK (Industrie- und Handelskammer); bis ${H.eur(I(H).freiNichtHR)} Gewinn im Jahr zahlen Sie ohne Handelsregistereintrag keinen Beitrag. Geben Sie Ihren Gewinn ein und wählen Sie Ihre Kammer: gelesen haben wir die Beitragsregeln von München, Frankfurt und Köln, die Befreiungen gelten bundesweit.`,
    resume: (H) => `Ein Nebengewerbe melden Sie genauso an wie ein Hauptgewerbe: beim Gewerbeamt, am ersten Tag, mit derselben Gebühr. Eine eigene Form „Nebengewerbe“ kennt die Gewerbeordnung nicht. Mit der Anmeldung werden Sie Pflichtmitglied der Industrie- und Handelskammer, und die Kammer erhebt einen Beitrag aus Grundbeitrag und Umlage. Das IHK-Gesetz schützt kleine Betriebe: wer nicht im Handelsregister steht und höchstens ${H.eur(I(H).freiNichtHR)} Gewerbeertrag oder Gewinn im Jahr erzielt, zahlt nichts. Gründer, deren Gewinn ${H.eur(I(H).gruenderGewinnMax)} nicht übersteigt, sind im Jahr der Gründung und im Jahr danach ganz befreit und im dritten und vierten Jahr von der Umlage. Bei der Umlage bleibt ein Freibetrag von ${H.eur(I(H).freibetragUmlage)} außen vor. Mit ${H.eur(gewinn(H))} Gewinn zahlt ein Gründer bei der IHK München deshalb in den ersten beiden Jahren ${H.eur(muc(H, 1, true).summe)}, ab dem fünften Jahr ${H.eur(muc(H, 5, false).summe, 2)}. Die Höhe des Grundbeitrags legt jede Kammer selbst fest.`,
    body: (H) => `<h2>Nebengewerbe anmelden: wie sich der IHK-Beitrag zusammensetzt</h2>
<p>Nach ${H.src('ihkg3', '§ 3 Abs. 3 IHKG')} besteht der Beitrag aus einem gestaffelten Grundbeitrag und einer Umlage in Prozent des Gewerbeertrags, bei Einzelunternehmen und Personengesellschaften gemindert um den Freibetrag. Bemessungsgrundlage ist der Gewerbeertrag nach dem Gewerbesteuergesetz; wird kein Gewerbesteuermessbetrag festgesetzt, der Gewinn aus Gewerbebetrieb. Die Kammer erhält ihn vom Finanzamt und schickt zunächst einen Vorauszahlungsbescheid.</p>
${H.table(['Jahr', 'München, Gründer', 'München, kein Gründer'], [1, 2, 3, 4, 5].map((j) => [String(j), H.eur(muc(H, j, true).summe, 2), H.eur(muc(H, j, false).summe, 2)]), `Gewerbe ohne Handelsregister, ${H.eur(gewinn(H))} Gewinn im Jahr, Beitragsordnung der IHK München`, ['l', 'r', 'r'])}
<h2>Wer als Gründer zählt</h2>
<p>Die Befreiung gilt für natürliche Personen, die ihr Gewerbe neu anmelden, nicht im Handelsregister stehen und in den fünf Jahren davor weder ein Gewerbe noch eine selbstständige Tätigkeit betrieben haben und auch nicht zu mehr als einem Zehntel an einer Kapitalgesellschaft beteiligt waren. Wer vor drei Jahren schon ein Kleingewerbe hatte, ist kein Gründer im Sinne des Gesetzes.</p>
<h2>Kammern, deren Beitragsordnung wir gelesen haben</h2>
<p>Der Rechner kennt die Staffeln der IHK für München und Oberbayern, der IHK Frankfurt am Main und der IHK Köln. Für eingetragene Kaufleute staffelt Köln den Grundbeitrag in drei Stufen nach dem Gewinn. Andere Kammern veröffentlichen ihre Beitragsordnung auf ihrer Website.</p>
<p>Ob das Nebengewerbe Ihre Krankenversicherung berührt, prüft ${H.a('nebenberuflich-selbststaendig', 'der Rechner zur Hauptberuflichkeit')}.</p>`,
    faqs: (H) => [
      { q: 'Muss ich die IHK selbst informieren?', a: 'Nein. Das Gewerbeamt leitet Ihre Anzeige an die Kammer weiter. Die IHK schreibt Ihnen danach, meist mit einem Fragebogen und später mit dem Beitragsbescheid. Auch wenn Sie befreit sind, bleiben Sie Mitglied und erhalten Post. Den Gewinn erfährt die Kammer vom Finanzamt, nicht von Ihnen.' },
      { q: 'Gilt die Befreiung auch, wenn ich im Hauptberuf angestellt bin?', a: 'Ja. Das IHK-Gesetz fragt nicht, ob das Gewerbe Haupt- oder Nebenerwerb ist. Es zählen nur Gewinn, Handelsregister und bei Gründern die fünf Jahre davor. Eine Anstellung ist keine selbstständige Tätigkeit, sie schadet der Gründerbefreiung also nicht. Schädlich wäre nur eine frühere selbstständige Tätigkeit oder eine Beteiligung von mehr als einem Zehntel an einer Kapitalgesellschaft.' },
      { q: 'Warum bekomme ich einen Bescheid, obwohl ich noch keinen Gewinn kenne?', a: 'Die Kammer setzt den Beitrag zunächst vorläufig fest, oft mit dem Grundbeitrag ohne Umlage. Sobald das Finanzamt den Gewinn des Jahres meldet, rechnet sie endgültig ab und erstattet oder fordert nach. Liegen Sie unter der Grenze für Kleinbetriebe, wird der vorläufige Betrag erstattet.' },
      { q: 'Kostet die Handwerkskammer dasselbe?', a: 'Nein. Handwerksbetriebe gehören nicht zur IHK, sondern zur Handwerkskammer, die nach der Handwerksordnung eigene Beiträge erhebt. Die Befreiungen des IHK-Gesetzes gelten dort nicht unmittelbar. Dieser Rechner bildet nur die Industrie- und Handelskammern ab. Fragen Sie bei der Handwerkskammer Ihres Bezirks nach deren Beitragsordnung und den dortigen Ermäßigungen für Existenzgründer.' },
    ],
  },
  en: {
    slug: 'side-business-chamber-fee',
    nav: 'Side business and chamber fee',
    card: 'What the chamber of commerce charges your side business, with exemptions for small firms and founders.',
    title: 'Nebengewerbe 2026: side business chamber of commerce fee',
    description: 'Nebengewerbe in English: the chamber of commerce fee in Munich, Frankfurt or Cologne, with the small-business exemption and the founders’ relief under the IHKG.',
    h1: 'Nebengewerbe: what does the chamber of commerce cost a year?',
    intro: (H) => `A Nebengewerbe, a side business, usually makes you a member of the chamber of commerce (IHK); up to ${H.eur(I(H).freiNichtHR)} profit a year you pay no fee unless you are on the commercial register. Enter your profit and choose your chamber: we read the fee rules of Munich, Frankfurt and Cologne, and the exemptions apply nationwide.`,
    resume: (H) => `You register a side business (Nebengewerbe) exactly like a main one: at the trade office, on day one, with the same fee. The Trade Regulation Act has no separate form for side businesses. Registration makes you a compulsory member of the chamber of industry and commerce (IHK), which charges a fee made up of a basic fee and a levy. The Chambers Act (IHKG) protects small firms: if you are not on the commercial register and earn no more than ${H.eur(I(H).freiNichtHR)} trade income or profit a year, you pay nothing. Founders whose profit does not exceed ${H.eur(I(H).gruenderGewinnMax)} are fully exempt in the year of formation and the year after, and exempt from the levy in years three and four. An allowance of ${H.eur(I(H).freibetragUmlage)} is left out of the levy. With ${H.eur(gewinn(H))} profit, a founder at the Munich chamber therefore pays ${H.eur(muc(H, 1, true).summe)} in the first two years and ${H.eur(muc(H, 5, false).summe, 2)} from year five. Each chamber sets its own basic fee.`,
    body: (H) => `<h2>How the Nebengewerbe chamber fee is made up</h2>
<p>Under ${H.src('ihkg3', 's. 3(3) IHKG')} the fee consists of a tiered basic fee and a levy as a percentage of trade income, reduced by the allowance for sole traders and partnerships. The basis is trade income under the Trade Tax Act or, if no trade tax base amount is set, the profit from the business. The chamber gets it from the tax office and first sends an advance notice.</p>
${H.table(['Year', 'Munich, founder', 'Munich, not a founder'], [1, 2, 3, 4, 5].map((j) => [String(j), H.eur(muc(H, j, true).summe, 2), H.eur(muc(H, j, false).summe, 2)]), `Trade not on the register, ${H.eur(gewinn(H))} annual profit, Munich chamber fee rules`, ['l', 'r', 'r'])}
<h2>Who counts as a founder</h2>
<p>The exemption applies to individuals who newly register a trade, are not on the commercial register and in the five previous years ran neither a trade nor any self-employed activity, nor held more than a tenth of a corporation. If you had a small trade three years ago, you are not a founder in the legal sense.</p>
<h2>Chambers whose fee rules we read</h2>
<p>The calculator knows the scales of the Munich and Upper Bavaria chamber, the Frankfurt chamber and the Cologne chamber. For registered merchants Cologne sets the base fee in three steps by profit. Other chambers publish their fee rules on their websites.</p>
<p>Whether the side business affects your health insurance is checked by ${H.a('nebenberuflich-selbststaendig', 'the main-occupation calculator')}.</p>`,
    faqs: (H) => [
      { q: 'Do I have to inform the chamber myself?', a: 'No. The trade office forwards your notice to the chamber. The chamber then writes to you, usually with a questionnaire and later with the fee notice. Even if you are exempt, you remain a member and receive letters. The chamber learns your profit from the tax office, not from you.' },
      { q: 'Does the exemption apply if I am employed in my main job?', a: 'Yes. The Chambers Act does not ask whether the trade is your main or side income. Only profit, the commercial register and, for founders, the five previous years count. Employment is not self-employment, so it does not cost you the founders’ exemption.' },
      { q: 'Why do I get a fee notice before my profit is known?', a: 'The chamber first sets the fee provisionally, often the basic fee without the levy. Once the tax office reports the year’s profit, it settles the final amount and refunds or claims the difference. If you are below the small-business limit, the provisional amount is refunded.' },
      { q: 'Does the chamber of crafts cost the same?', a: 'No. Craft businesses belong not to the chamber of commerce but to the chamber of crafts, which charges its own fees under the Crafts Code. The exemptions of the Chambers Act do not apply there directly. This calculator covers only the chambers of industry and commerce.' },
    ],
  },
});
