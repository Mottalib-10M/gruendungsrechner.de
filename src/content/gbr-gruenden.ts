import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const k = (H: Helpers, n: number) => H.M.eintragungPersGes(n);

export default defineGuide({
  id: 'gbr-gruenden',
  group: 'start',
  order: 16,
  mini: 'egbr',
  tool: 'mini',
  miniHref: 'firma-gruenden',
  related: ['firma-gruenden', 'freiberufler-anmelden', 'holding-gruenden', 'handelsregistereintrag', 'gewerbe-anmelden'],
  sources: ['bgb705', 'bgb707', 'bgb707a', 'gbo47', 'gnotkg105', 'hreggebv'],
  de: {
    slug: 'gbr-gruenden',
    nav: 'GbR gründen',
    card: 'Muss Ihre GbR ins Gesellschaftsregister? Wann die eGbR nötig ist und was die Eintragung kostet.',
    title: 'GbR gründen 2026: eGbR und Gesellschaftsregister, Kosten',
    description: 'GbR gründen 2026: wann die Eintragung als eGbR ins Gesellschaftsregister nötig ist, etwa für Grundstücke oder GmbH-Anteile, und was Notar und Register kosten.',
    h1: 'GbR gründen: wann muss sie ins Gesellschaftsregister?',
    intro: 'Wer eine GbR gründen will, muss sie nur dann ins Gesellschaftsregister eintragen lassen, wenn sie ein Grundstück kaufen oder Anteile an einer anderen Gesellschaft halten soll. Sagen Sie, was die GbR vorhat und wie viele Gesellschafter sie hat: der Rechner sagt, ob die Eintragung nötig ist, und rechnet die Kosten.',
    resume: (H) => `Seit 2024 gibt es für die Gesellschaft bürgerlichen Rechts ein eigenes Register, das Gesellschaftsregister beim Amtsgericht. Die Eintragung ist nach § 707 BGB freiwillig: eine GbR entsteht weiterhin durch einen formlosen Vertrag. Faktisch erzwungen wird sie, sobald die GbR in ein anderes Register soll. Das Grundbuch trägt eine GbR nur noch ein, wenn sie im Gesellschaftsregister steht (§ 47 Abs. 2 GBO); wer mit einer GbR eine Wohnung kauft, braucht also zuerst die eGbR. Dasselbe gilt, wenn die GbR Anteile an einer GmbH erwirbt oder Gesellschafterin einer anderen eingetragenen Gesellschaft wird. Für eine Büro-GbR, eine Praxisgemeinschaft oder ein Projekt ohne Grundbesitz bleibt die Eintragung freiwillig. Sie kostet einen Notar, der die Anmeldung beglaubigt, und das Registergericht. Mit zwei Gesellschaftern ergibt der Rechner ${H.eur(k(H, 2).gesamt, 2)}, mit vier ${H.eur(k(H, 4).gesamt, 2)}. Nach der Eintragung trägt die GbR den Zusatz „eGbR“ im Namen.`,
    body: (H) => `<h2>GbR gründen: wann die eGbR nötig ist</h2>
${H.table(['Vorhaben', 'Eintragung'], [
  ['Grundstück, Wohnung, Erbbaurecht erwerben', 'faktisch Pflicht (Grundbuch)'],
  ['GmbH-Anteile erwerben, Kommanditistin werden', 'faktisch Pflicht (Gesellschafterliste, Handelsregister)'],
  ['Freiberufler-Praxis, Agentur, Projekt', 'freiwillig'],
  ['Gelegenheitsgesellschaft (etwa eine Fahrgemeinschaft)', 'meist sinnlos'],
], 'Nach § 707 und § 707a BGB, § 47 Abs. 2 GBO', ['l', 'l'])}
<p>Wer einmal eingetragen ist, kann nicht zurück: die eGbR kann sich nur durch Auflösung und Liquidation oder durch Umwandlung in eine andere Rechtsform aus dem Register lösen (${H.src('bgb707a', '§ 707a BGB')}).</p>
<h2>Was die Eintragung kostet</h2>
${H.table(['Gesellschafter', 'Notar mit Umsatzsteuer', 'Register', 'Zusammen'], [2, 3, 4, 5].map((n) => [String(n), H.eur(k(H, n).notarBrutto, 2), H.eur(k(H, n).registerSumme, 2), H.eur(k(H, n).gesamt, 2)]), 'Gerechnet mit dem Rechner dieser Seite', ['l', 'r', 'r', 'r'])}
<p>Den Geschäftswert der Anmeldung setzt ${H.src('gnotkg105', '§ 105 Abs. 3 Nr. 2 GNotKG')} fest: einen Grundwert für zwei Gesellschafter und einen Zuschlag für jeden weiteren. Die Registergebühr steigt ab dem vierten Gesellschafter ebenfalls (${H.src('hreggebv', 'HRegGebV')}).</p>
<h2>Haftung bleibt unbeschränkt</h2>
<p>Die Eintragung ändert nichts an der Haftung: alle Gesellschafter haften weiter persönlich und unbeschränkt. Wer das vermeiden will, wählt eine UG oder GmbH, wie ${H.a('firma-gruenden', 'der Rechtsform-Rechner')} zeigt.</p>`,
    faqs: (H) => [
      { q: 'Muss eine bestehende GbR mit Wohnung jetzt eingetragen werden?', a: 'Nicht sofort. Eine GbR, die schon im Grundbuch steht, bleibt dort eingetragen. Sobald sich aber am Grundstück etwas ändert, etwa ein Verkauf, eine neue Grundschuld oder ein Gesellschafterwechsel, verlangt das Grundbuchamt die vorherige Eintragung im Gesellschaftsregister. Planen Sie die Eintragung deshalb vor solchen Vorhaben ein.' },
      { q: 'Was steht im Gesellschaftsregister über uns?', a: 'Name und Sitz der GbR, die Anschrift, die Gesellschafter mit Namen, Geburtsdatum und Wohnort und die Vertretungsbefugnis. Der Gesellschaftsvertrag wird nicht eingereicht. Das Register ist öffentlich, jeder kann die Angaben online einsehen. Änderungen bei den Gesellschaftern müssen Sie zur Eintragung anmelden.' },
      { q: 'Braucht die GbR für die Eintragung einen Notar?', a: 'Ja. Die Anmeldung muss öffentlich beglaubigt werden, also unterschreiben alle Gesellschafter vor einem Notar oder per Video. Den Text der Anmeldung entwirft meist der Notar; das ist in den Kosten des Rechners enthalten. Einen notariellen Gesellschaftsvertrag braucht die GbR dagegen nicht.' },
      { q: 'Wird die GbR durch die Eintragung zur OHG?', a: 'Nein. Eine GbR wird zur OHG, wenn sie ein Handelsgewerbe betreibt, unabhängig vom Gesellschaftsregister. Betreibt sie eins, gehört sie ins Handelsregister, nicht ins Gesellschaftsregister. Die eGbR ist für Gesellschaften gedacht, die kein Handelsgewerbe führen, etwa Freiberufler oder Vermögensverwaltung, und für Gesellschaften, die Grundbesitz halten.' },
    ],
  },
  en: {
    slug: 'gbr-partnership-registration',
    nav: 'GbR registration',
    card: 'Must your partnership join the partnership register? When the eGbR is needed and what it costs.',
    title: 'GbR gründen 2026: eGbR partnership register and its cost',
    description: 'GbR gründen in English: when a civil-law partnership must register as an eGbR, for example to buy land or GmbH shares, and what notary and register charge.',
    h1: 'Forming a GbR: when must it go on the partnership register?',
    intro: 'GbR gründen, forming a civil-law partnership, needs a register entry only if the partnership is to buy land or hold shares in another company. Say what the partnership plans and how many partners it has: the calculator tells you whether registration is needed and works out the cost.',
    resume: (H) => `Since 2024 the German civil-law partnership (GbR) has its own register, the partnership register (Gesellschaftsregister) at the local court. Registration is voluntary under § 707 of the Civil Code: a GbR still comes into being through an informal agreement. In practice it is forced once the GbR needs to appear in another register. The land register only records a GbR that is on the partnership register (s. 47(2) of the Land Register Code); so to buy a flat through a GbR, you first need the eGbR. The same applies when the GbR acquires GmbH shares or becomes a partner in another registered company. For an office partnership, a shared practice or a project without property, registration stays optional. It costs a notary to certify the filing and the register court. With two partners the calculator gives ${H.eur(k(H, 2).gesamt, 2)}, with four ${H.eur(k(H, 4).gesamt, 2)}. Once registered, the GbR carries the suffix “eGbR” in its name.`,
    body: (H) => `<h2>GbR gründen: when the eGbR is needed</h2>
${H.table(['Plan', 'Registration'], [
  ['Acquire land, a flat or a leasehold', 'compulsory in practice (land register)'],
  ['Acquire GmbH shares, become a limited partner', 'compulsory in practice (shareholder list, commercial register)'],
  ['Freelance practice, agency, project', 'optional'],
  ['Occasional partnership (such as a car pool)', 'usually pointless'],
], 'Under § 707 and § 707a BGB and s. 47(2) GBO', ['l', 'l'])}
<p>Once registered, there is no way back: an eGbR can only leave the register by dissolution and liquidation or by converting into another legal form (${H.src('bgb707a', 's. 707a BGB')}).</p>
<h2>What registration costs</h2>
${H.table(['Partners', 'Notary incl. VAT', 'Register', 'Total'], [2, 3, 4, 5].map((n) => [String(n), H.eur(k(H, n).notarBrutto, 2), H.eur(k(H, n).registerSumme, 2), H.eur(k(H, n).gesamt, 2)]), 'Computed with this page’s calculator', ['l', 'r', 'r', 'r'])}
<p>The value of the filing is set by ${H.src('gnotkg105', 's. 105(3) no. 2 GNotKG')}: a base value for two partners and a supplement for each further one. The register fee also rises from the fourth partner (${H.src('hreggebv', 'HRegGebV')}).</p>
<h2>Liability stays unlimited</h2>
<p>Registration changes nothing about liability: all partners remain personally and fully liable. If you want to avoid that, choose a UG or GmbH, as shown by ${H.a('firma-gruenden', 'the legal form calculator')}.</p>`,
    faqs: (H) => [
      { q: 'Must an existing GbR that owns a flat register now?', a: 'Not immediately. A GbR already in the land register stays there. But as soon as something changes regarding the property, such as a sale, a new land charge or a change of partners, the land registry requires prior entry in the partnership register. So plan the registration before such steps.' },
      { q: 'What does the partnership register show about us?', a: 'The name and seat of the GbR, its address, the partners with name, date of birth and place of residence, and who may represent it. The partnership agreement is not filed. The register is public; anyone can view the entries online. Changes among the partners must be filed for registration.' },
      { q: 'Does the GbR need a notary to register?', a: 'Yes. The filing must be publicly certified, so all partners sign before a notary or by video. The notary usually drafts the filing; that is included in the calculator’s costs. The GbR does not, however, need a notarised partnership agreement.' },
      { q: 'Does registration turn the GbR into an OHG?', a: 'No. A GbR becomes an OHG when it runs a commercial business, regardless of the partnership register. If it does, it belongs in the commercial register, not the partnership register. The eGbR is meant for partnerships without a commercial business, such as freelancers or asset management.' },
    ],
  },
});
