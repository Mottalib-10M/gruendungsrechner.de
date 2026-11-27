import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Fälle des Textes, alle mit dem Motor gerechnet (keine Beträge von Hand).
const muster = (H: Helpers) => H.M.gruendungKapGes({ kapital: H.M.P.exemple.valeurs.kapitalUG, gesellschafter: 1, muster: true });
const satzung = (H: Helpers) => H.M.gruendungKapGes({ kapital: H.M.P.exemple.valeurs.kapitalUG, gesellschafter: 1, muster: false });
const zwei = (H: Helpers) => H.M.gruendungKapGes({ kapital: H.M.P.exemple.valeurs.kapitalUG, gesellschafter: 2, muster: true });
const drei = (H: Helpers) => H.M.gruendungKapGes({ kapital: H.M.P.exemple.valeurs.kapitalUG, gesellschafter: 3, muster: true });
const online = (H: Helpers) => H.M.gruendungKapGes({ kapital: H.M.P.exemple.valeurs.kapitalUG, gesellschafter: 1, muster: true, online: true });
const N = (H: Helpers) => H.M.DE.notar;

export default defineGuide({
  id: 'ug-gruendung-kosten',
  group: 'kapges',
  order: 30,
  mini: 'ugkosten',
  tool: 'mini',
  miniHref: 'ug-gruenden',
  related: ['ug-gruenden', 'gmbh-gruendung-kosten', 'gmbh-gruenden', 'stammkapital-gmbh', 'firma-gruenden'],
  sources: ['gnotkg34', 'gnotkg105', 'gnotkg107', 'gnotkgKV', 'hreggebv', 'gmbhg2', 'gmbhg5a'],
  de: {
    slug: 'ug-gruendung-kosten',
    nav: 'UG-Gründung: Kosten',
    card: 'Notar und Handelsregister für Ihre UG, mit Musterprotokoll, eigener Satzung oder per Video.',
    title: 'UG Gründung Kosten 2026: Notar und Register, kostenlos',
    description: 'UG Gründung Kosten 2026 berechnen: Notar nach GNotKG und Handelsregister nach HRegGebV, Musterprotokoll oder Satzung, bis drei Gesellschafter, ohne Anmeldung.',
    h1: 'UG gründen: was Notar und Handelsregister kosten',
    intro: (H) => `Eine UG mit ${H.eur(H.M.P.exemple.valeurs.kapitalUG)} Stammkapital und Musterprotokoll kostet bei Notar und Registergericht zusammen ${H.eur(muster(H).gesamt, 2)}, wenn eine Gründerin allein gründet, und ${H.eur(zwei(H).gesamt, 2)} zu zweit. Geben Sie Ihr Stammkapital, die Zahl der Gesellschafter und den Gründungsweg ein: der Rechner zeigt jeden Posten Ihrer Rechnung.`,
    resume: (H) => `Eine UG (haftungsbeschränkt) kostet bei der Gründung zwei Rechnungen: die des Notars und die des Registergerichts. Mit Musterprotokoll und ${H.eur(H.M.P.exemple.valeurs.kapitalUG)} Stammkapital ergibt der Rechner dieser Seite für eine einzige Gesellschafterin ${H.eur(muster(H).gesamt, 2)} insgesamt (zu zweit ${H.eur(zwei(H).gesamt, 2)}), davon ${H.eur(muster(H).notarBrutto, 2)} für den Notar mit Umsatzsteuer und ${H.eur(muster(H).registerSumme)} für das Register. Der Grund für den niedrigen Notarbetrag: beim Musterprotokoll gilt der sonst übliche Mindestwert von ${H.eur(N(H).wertGesellschaftsvertragMin)} nicht, gerechnet wird mit dem echten Stammkapital, und dann greifen die Mindestgebühren des Kostenverzeichnisses. Wer eine eigene Satzung beurkunden lässt, zahlt mehr, weil der Mindestwert gilt und die Bestellung der Geschäftsführerin als eigener Beschluss zählt. Das Register verlangt für jede UG dieselbe Eintragungsgebühr wie für eine GmbH, plus ein Drittel für die Bereitstellung der Daten. Das Stammkapital selbst ist kein Kostenpunkt, es bleibt Vermögen der Gesellschaft. Die Werte gelten 2026 und 2027 unverändert.`,
    body: (H) => {
      const m = muster(H), s = satzung(H), d = drei(H), o = online(H);
      return `<h2>Die Rechnung des Notars, Posten für Posten</h2>
<p>Der Notar rechnet nach dem Gerichts- und Notarkostengesetz. Jede Gebühr ist ein Vielfaches einer Grundgebühr aus Tabelle B, die vom Geschäftswert abhängt (${H.src('gnotkg34', '§ 34 GNotKG')}). Für die Gründung einer UG fallen an: die Beurkundung des Gründungsprotokolls, der Entwurf der Anmeldung zum Handelsregister samt Beglaubigung, die Aufbereitung der Daten als XML für das Gericht und eine Pauschale für Porto und Telefon. Gründet eine Person allein, ist das Protokoll eine einseitige Erklärung mit dem Satz 1,0; gründen mehrere, ist es ein Vertrag mit dem Satz 2,0 (${H.src('gnotkgKV', 'KV 21200 und 21100')}). Auf alles kommt die Umsatzsteuer.</p>
${H.table(['Posten', 'Musterprotokoll, allein', 'Eigene Satzung, allein'], [
  ['Notar netto', H.eur(m.notarNetto, 2), H.eur(s.notarNetto, 2)],
  ['Umsatzsteuer', H.eur(m.ust, 2), H.eur(s.ust, 2)],
  ['Registergericht', H.eur(m.registerSumme, 2), H.eur(s.registerSumme, 2)],
  ['<strong>Zusammen</strong>', `<strong>${H.eur(m.gesamt, 2)}</strong>`, `<strong>${H.eur(s.gesamt, 2)}</strong>`],
], `UG mit ${H.eur(H.M.P.exemple.valeurs.kapitalUG)} Stammkapital, eine Gesellschafterin, gerechnet mit dem Rechner dieser Seite`, ['l', 'r', 'r'])}
<h2>Warum das Musterprotokoll so viel günstiger ist</h2>
<p>Für Gesellschaftsverträge schreibt ${H.src('gnotkg107', '§ 107 Abs. 1 GNotKG')} einen Mindestwert von ${H.eur(N(H).wertGesellschaftsvertragMin)} vor. Satz 2 derselben Vorschrift nimmt die Gründung mit Musterprotokoll ausdrücklich aus, und ${H.src('gnotkg105', '§ 105 Abs. 6 GNotKG')} tut dasselbe für die Anmeldung. Bei einer UG mit kleinem Kapital rechnet der Notar daher mit dem tatsächlichen Stammkapital; die Gebühren fallen bis auf die Mindestbeträge des Kostenverzeichnisses. Dazu kommt, dass das Musterprotokoll zugleich als Gesellschafterliste gilt (${H.src('gmbhg2', '§ 2 Abs. 1a GmbHG')}): die gesonderte Vollzugsgebühr für die Liste entfällt.</p>
<p>Der Preis dafür: höchstens drei Gesellschafter, nur eine Geschäftsführerin oder ein Geschäftsführer, keine eigenen Regeln zu Gewinnverteilung, Vorkaufsrechten oder Nachfolge. Wer solche Regeln braucht, lässt eine eigene Satzung beurkunden. Dann gilt der Mindestwert, die Bestellung der Geschäftsführung ist ein eigener Beschluss und die Liste kostet extra.</p>
<h2>Zwei oder drei Gesellschafter</h2>
<p>Mit drei Gesellschaftern und Musterprotokoll ergibt der Rechner ${H.eur(d.gesamt, 2)}: das Protokoll ist nun ein Vertrag mit dem doppelten Satz, aber weiterhin ohne Mindestwert. Ab vier Gesellschaftern ist das Musterprotokoll gesetzlich ausgeschlossen.</p>
<h2>Gründung per Video</h2>
<p>Seit 2022 lässt sich eine UG mit Bareinlage online gründen, über das Videosystem der Bundesnotarkammer. Das Kostenverzeichnis sieht dafür eine Pauschale für das Beurkundungsverfahren und eine kleinere für die Beglaubigung der Anmeldung vor. Im Beispiel steigt die Summe auf ${H.eur(o.gesamt, 2)}.</p>
<h2>Die Gebühr des Registergerichts</h2>
<p>Das Amtsgericht trägt die UG ein und berechnet dafür nach dem ${H.src('hreggebv', 'Gebührenverzeichnis der HRegGebV')} dieselbe Gebühr wie für eine GmbH. Ein Drittel dieser Gebühr kommt für die Bereitstellung der Registerdaten zum Abruf hinzu, die sogenannte Bereitstellungsgebühr. Für die erste Gesellschafterliste fällt bei Gründung keine eigene Registergebühr an. Was nach der Eintragung kommt, zeigt die Seite ${H.a('handelsregistereintrag', 'Handelsregistereintrag')}.</p>`;
    },
    faqs: (H) => [
      { q: 'Kostet eine UG beim Notar weniger als eine GmbH?', a: `Ja, wenn beide mit Musterprotokoll gegründet werden: der Geschäftswert ist dann das Stammkapital, und eine UG hat meist sehr wenig davon. Mit eigener Satzung verschwindet der Unterschied fast, weil für beide der Mindestwert von ${H.eur(N(H).wertGesellschaftsvertragMin)} gilt. Beim Registergericht zahlen UG und GmbH dieselbe Gebühr.` },
      { q: 'Muss ich das Stammkapital zu den Kosten rechnen?', a: 'Nein. Das Stammkapital zahlen Sie auf ein Konto der Gesellschaft ein; es bleibt ihr Vermögen und darf für Ausgaben der UG verwendet werden. Die UG muss es allerdings voll und in bar einzahlen, bevor sie angemeldet wird. Sacheinlagen wie ein Laptop oder ein Auto sind bei der UG ausgeschlossen.' },
      { q: 'Wer zahlt die Gründungskosten, ich oder die UG?', a: `Im Musterprotokoll steht eine Klausel, nach der die Gesellschaft die Gründungskosten bis zu einem festen Betrag trägt, höchstens aber bis zur Höhe ihres Stammkapitals. Bei sehr kleinem Kapital zahlen Sie den Rest also selbst. Mit eigener Satzung legen Sie die Obergrenze frei fest.` },
      { q: 'Kommen noch weitere Kosten nach der Eintragung?', a: 'Ja, aber nicht vom Notar. Die UG meldet ihr Gewerbe beim Gewerbeamt an, meldet sich beim Transparenzregister und erhält Post von der Industrie- und Handelskammer. Für die Buchhaltung braucht sie eine Bilanz. Diese Kosten hängen von Stadt, Kammer und Steuerberater ab und stehen nicht in diesem Rechner.' },
      { q: 'Gelten die Gebühren auch 2027?', a: 'Ja. Für das Gerichts- und Notarkostengesetz und die Handelsregistergebührenverordnung ist bis heute keine Änderung für 2027 veröffentlicht. Die letzte Erhöhung der Registergebühren trat 2025 in Kraft. Ändert sich ein Wert, passen wir den Rechner am Tag der Verkündung im Bundesgesetzblatt an.' },
    ],
  },
  en: {
    slug: 'ug-formation-cost',
    nav: 'UG formation cost',
    card: 'Notary and commercial register for your UG: model protocol, custom articles or video call.',
    title: 'UG Gründung Kosten 2026: German mini-GmbH formation cost',
    description: 'UG Gründung Kosten 2026 in English: German notary fees under the GNotKG and register fees, model protocol or custom articles, up to three shareholders, free.',
    h1: 'UG Gründung Kosten: what the notary and the register charge',
    intro: (H) => `UG Gründung Kosten, the costs of forming a UG: with ${H.eur(H.M.P.exemple.valeurs.kapitalUG)} share capital and the model protocol, notary and register court together charge ${H.eur(muster(H).gesamt, 2)} for a single founder and ${H.eur(zwei(H).gesamt, 2)} for two. Enter your share capital, the number of shareholders and the route: the calculator shows every item of your bill.`,
    resume: (H) => `A UG (haftungsbeschränkt), the German mini-GmbH, comes with two bills at formation: the notary’s and the register court’s. With the model protocol (Musterprotokoll) and ${H.eur(H.M.P.exemple.valeurs.kapitalUG)} share capital, this page’s calculator gives ${H.eur(muster(H).gesamt, 2)} in total for a single shareholder (${H.eur(zwei(H).gesamt, 2)} for two), of which ${H.eur(muster(H).notarBrutto, 2)} goes to the notary including VAT and ${H.eur(muster(H).registerSumme)} to the register. The notary’s bill is low because the usual minimum value of ${H.eur(N(H).wertGesellschaftsvertragMin)} does not apply to the model protocol: the fee is based on the real share capital, and the minimum fees of the cost schedule kick in. If you have custom articles notarised you pay more, because the minimum value applies and appointing the managing director counts as a separate resolution. The register charges a UG the same entry fee as a GmbH, plus one third for making the data available online. The share capital itself is not a cost; it stays with the company. The figures apply unchanged in 2026 and 2027.`,
    body: (H) => {
      const m = muster(H), s = satzung(H), d = drei(H), o = online(H);
      return `<h2>UG Gründung Kosten: the notary’s bill, item by item</h2>
<p>German notaries charge under the Court and Notary Fees Act (GNotKG). Each fee is a multiple of a basic fee from Table B, which depends on the value of the transaction (${H.src('gnotkg34', 's. 34 GNotKG')}). Forming a UG involves notarising the formation protocol, drafting and certifying the register filing, preparing the data as XML for the court, and a flat fee for post and phone. If one person forms the company alone, the protocol is a unilateral declaration at a 1.0 rate; with several founders it is a contract at 2.0 (${H.src('gnotkgKV', 'cost schedule nos. 21200 and 21100')}). VAT is added to everything.</p>
${H.table(['Item', 'Model protocol, alone', 'Custom articles, alone'], [
  ['Notary, net', H.eur(m.notarNetto, 2), H.eur(s.notarNetto, 2)],
  ['VAT', H.eur(m.ust, 2), H.eur(s.ust, 2)],
  ['Register court', H.eur(m.registerSumme, 2), H.eur(s.registerSumme, 2)],
  ['<strong>Total</strong>', `<strong>${H.eur(m.gesamt, 2)}</strong>`, `<strong>${H.eur(s.gesamt, 2)}</strong>`],
], `UG with ${H.eur(H.M.P.exemple.valeurs.kapitalUG)} share capital, one shareholder, computed with this page’s calculator`, ['l', 'r', 'r'])}
<h2>Why the model protocol is so much cheaper</h2>
<p>For articles of association, ${H.src('gnotkg107', 's. 107(1) GNotKG')} sets a minimum value of ${H.eur(N(H).wertGesellschaftsvertragMin)}. The second sentence of that provision expressly exempts formations using the model protocol, and ${H.src('gnotkg105', 's. 105(6) GNotKG')} does the same for the register filing. For a UG with little capital the notary therefore works from the actual share capital, and the fees drop to the minimum amounts of the cost schedule. On top of that, the model protocol doubles as the shareholder list (${H.src('gmbhg2', 's. 2(1a) GmbHG')}), so there is no separate completion fee for the list.</p>
<p>The trade-off: at most three shareholders, a single managing director, and no custom rules on profit sharing, pre-emption or succession. If you need such rules, you have bespoke articles notarised. Then the minimum value applies, the director’s appointment is a separate resolution and the list costs extra.</p>
<h2>Two or three shareholders</h2>
<p>With three shareholders and the model protocol, the calculator gives ${H.eur(d.gesamt, 2)}: the protocol is now a contract at the double rate, but still without the minimum value. From four shareholders upwards the model protocol is not allowed by law.</p>
<h2>Forming by video call</h2>
<p>Since 2022 a UG with cash contributions can be formed online through the federal notary chamber’s video system. The cost schedule adds a flat charge for the notarisation and a smaller one for certifying the filing. In the example the total rises to ${H.eur(o.gesamt, 2)}.</p>
<h2>The register court fee</h2>
<p>The local court enters the UG in the commercial register and charges the same fee as for a GmbH under the ${H.src('hreggebv', 'HRegGebV fee schedule')}. One third of that fee is added for making the register data available online, the so-called provision fee. The first shareholder list carries no separate register fee at formation. What follows after registration is covered on ${H.a('handelsregistereintrag', 'register entries')}.</p>`;
    },
    faqs: (H) => [
      { q: 'Does a UG cost less at the notary than a GmbH?', a: `Yes, if both use the model protocol: the value is then the share capital, and a UG usually has very little of it. With custom articles the difference almost disappears, because the ${H.eur(N(H).wertGesellschaftsvertragMin)} minimum value applies to both. At the register court a UG and a GmbH pay the same fee.` },
      { q: 'Should I count the share capital as a cost?', a: 'No. You pay the share capital into the company’s account; it remains the company’s money and can be spent on the UG’s expenses. A UG must, however, pay it in full and in cash before the filing. Contributions in kind, such as a laptop or a car, are not allowed for a UG.' },
      { q: 'Who pays the formation costs, me or the UG?', a: 'The model protocol contains a clause under which the company bears the formation costs up to a fixed amount, but never more than its share capital. With very little capital you pay the rest yourself. With custom articles you set the cap freely, within what the courts accept.' },
      { q: 'Are there more costs after registration?', a: 'Yes, but not from the notary. The UG registers its trade with the local trade office, files with the transparency register and hears from the chamber of commerce. It also needs annual accounts with a balance sheet. Those costs depend on the city, the chamber and your accountant and are not part of this calculator.' },
      { q: 'Do these fees still apply in 2027?', a: 'Yes. No amendment for 2027 has been published for the Court and Notary Fees Act or the commercial register fee ordinance. The last increase in register fees took effect in 2025. If a figure changes, we update the calculator on the day it is published in the federal gazette.' },
    ],
  },
});
