import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const e = (H: Helpers, l: 'de' | 'at' | 'ch') => H.M.mindestEinzahlung(l, H.M.mindestkapital(l), 1);
const zeilen = (H: Helpers, de: boolean) => [
  [de ? 'Deutschland (GmbH)' : 'Germany (GmbH)', H.eur(H.M.mindestkapital('de')), H.eur(e(H, 'de').gesamt), de ? 'ein Viertel je Anteil, insgesamt die Hälfte des Mindestkapitals' : 'a quarter per share, half the minimum in total'],
  [de ? 'Österreich (GmbH)' : 'Austria (GmbH)', H.eur(H.M.mindestkapital('at')), H.eur(e(H, 'at').gesamt), de ? 'ein Viertel je Einlage, insgesamt mindestens die Hälfte in bar' : 'a quarter per contribution, at least half in cash overall'],
  [de ? 'Schweiz (GmbH)' : 'Switzerland (GmbH)', H.chf(H.M.mindestkapital('ch')), H.chf(e(H, 'ch').gesamt), de ? 'voll, auf ein Sperrkonto' : 'in full, to a blocked account'],
];

export default defineGuide({
  id: 'stammkapital-gmbh',
  group: 'kapges',
  order: 34,
  mini: 'einzahlung',
  tool: 'mini',
  miniHref: 'gmbh-gruendung-kosten',
  related: ['gmbh-gruenden', 'gmbh-gruendung-kosten', 'gmbh-gruenden-oesterreich', 'schweizer-gmbh-gruenden', 'ug-gruenden'],
  sources: ['gmbhg5', 'gmbhg7', 'atGmbhg', 'chOr'],
  de: {
    slug: 'stammkapital-gmbh',
    nav: 'Stammkapital einzahlen',
    card: 'Wie viel Stammkapital vor der Eintragung auf dem Konto sein muss: Deutschland, Österreich, Schweiz.',
    title: 'Stammkapital GmbH 2026: wie viel vor dem Eintrag einzahlen?',
    description: 'Stammkapital GmbH 2026: wie viel Sie vor der Eintragung einzahlen müssen, je Gesellschafter und insgesamt, für Deutschland, Österreich und die Schweiz.',
    h1: 'Stammkapital: wie viel muss vor der Eintragung eingezahlt sein?',
    intro: 'Wählen Sie das Land, das Stammkapital und die Zahl der Gesellschafter: der Rechner zeigt die Mindesteinzahlung vor der Anmeldung und was später einforderbar bleibt.',
    resume: (H) => `Stammkapital und Einzahlung sind zwei verschiedene Beträge. Das Stammkapital steht in der Satzung und im Register; die Einzahlung ist das Geld, das vor der Anmeldung tatsächlich auf dem Konto der Gesellschaft liegen muss. In Deutschland beträgt das Mindestkapital ${H.eur(H.M.mindestkapital('de'))}; eingezahlt sein muss ein Viertel jedes Geschäftsanteils und insgesamt mindestens die Hälfte des Mindestkapitals, also ${H.eur(e(H, 'de').gesamt)}. Österreich verlangt ${H.eur(H.M.mindestkapital('at'))} Stammkapital und mindestens ${H.eur(e(H, 'at').gesamt)} in bar. Die Schweiz verlangt für die GmbH ${H.chf(H.M.mindestkapital('ch'))} und die volle Einzahlung, die auf ein Sperrkonto bei einer Bank geht und erst nach der Eintragung frei wird. Der Rest des Stammkapitals, der in Deutschland und Österreich nicht sofort eingezahlt wird, bleibt eine Schuld der Gesellschafter gegenüber der Gesellschaft. Bei mehreren Gesellschaftern rechnet der Rechner mit gleichen Anteilen; bei ungleichen Anteilen gilt das Viertel je Anteil.`,
    body: (H) => `<h2>Stammkapital der GmbH: drei Länder im Vergleich</h2>
${H.table(['Land', 'Mindestkapital', 'Mindesteinzahlung', 'Regel'], zeilen(H, true), `Eine Gesellschafterin mit dem Mindestkapital; ${H.src('gmbhg7', '§ 7 Abs. 2 GmbHG')}, ${H.src('atGmbhg', 'GmbHG Österreich')}, ${H.src('chOr', 'Obligationenrecht')}`, ['l', 'r', 'r', 'l'])}
<h2>Deutschland: Viertel oder Hälfte</h2>
<p>Beide Regeln gelten nebeneinander. Bei kleinem Kapital greift die Hälfte des Mindestkapitals, bei großem das Viertel je Anteil. Mit dem Vierfachen des Mindestkapitals und zwei gleichen Anteilen genügt ein Viertel: ${H.eur(H.M.mindestEinzahlung('de', H.M.mindestkapital('de') * 4, 2).gesamt)}. Sacheinlagen müssen dagegen immer vollständig vor der Anmeldung geleistet sein.</p>
<h2>Österreich: Mindestbetrag in bar</h2>
<p>In Österreich muss jede bar zu leistende Einlage zu einem Viertel eingezahlt sein, mindestens aber so, dass die Barzahlungen zusammen die Hälfte des Mindeststammkapitals erreichen. Die Kosten der Gründung zeigt ${H.a('gmbh-gruenden-oesterreich', 'der Rechner für Österreich')}.</p>
<h2>Schweiz: volle Liberierung</h2>
<p>Die Schweizer GmbH muss ihr Stammkapital bei der Gründung voll einzahlen. Die Bank bestätigt die Einzahlung auf dem Sperrkonto, die Urkundsperson nimmt die Bestätigung in die Gründungsurkunde auf. Bei der AG genügt eine Teilliberierung. Die Kosten im Kanton rechnet ${H.a('schweizer-gmbh-gruenden', 'der Rechner für die Schweiz')}.</p>`,
    faqs: (H) => [
      { q: 'Muss das Geld auf einem Konto der Gesellschaft liegen?', a: 'Ja. Die Einzahlung muss an die Gesellschaft gehen, in Deutschland meist auf ein Konto, das auf die GmbH in Gründung lautet. Eine Zahlung auf das Privatkonto des Geschäftsführers genügt nicht. Viele Banken eröffnen das Konto nach der Beurkundung gegen Vorlage der Urkunde; manche verlangen dafür eine Gebühr.' },
      { q: 'Wer prüft, ob das Kapital eingezahlt ist?', a: 'In Deutschland versichert der Geschäftsführer in der Anmeldung, dass die Einlagen bewirkt sind. Eine falsche Versicherung ist strafbar. Das Gericht kann Nachweise verlangen, etwa einen Kontoauszug. In der Schweiz ist die Bankbestätigung Pflicht, ohne sie beurkundet die Urkundsperson die Gründung nicht.' },
      { q: 'Wie lange bleibt das Geld in der Schweiz gesperrt?', a: 'Bis die Gesellschaft im Handelsregister eingetragen ist. Die Bank gibt das Kapital frei, sobald ihr der Registereintrag nachgewiesen wird, meist einige Tage nach der Publikation. Kommt die Gründung nicht zustande, zahlt die Bank das Geld an die Einzahler zurück, abzüglich ihrer Spesen.' },
      { q: 'Kann ich das Stammkapital später senken?', a: 'Ja, durch eine Kapitalherabsetzung, aber nicht unter das Mindestkapital. In Deutschland verlangt das Gesetz dafür einen Gläubigeraufruf und eine Wartefrist von einem Jahr, bevor die Herabsetzung eingetragen wird. Einfacher ist es meist, gleich mit dem Kapital zu gründen, das man wirklich braucht.' },
    ],
  },
  en: {
    slug: 'gmbh-share-capital-payment',
    nav: 'Share capital payment',
    card: 'How much share capital must be in the bank before registration: Germany, Austria, Switzerland.',
    title: 'Stammkapital GmbH 2026: what to pay in before registration',
    description: 'Stammkapital GmbH in English: how much share capital to pay in before registration, per shareholder and in total, for Germany, Austria and Switzerland.',
    h1: 'Stammkapital of a GmbH: how much must be paid in before registration?',
    intro: 'Stammkapital is a GmbH’s share capital; how much of it must be paid in before registration depends on the country. Choose the country, share capital and number of shareholders: the calculator shows the minimum payment before filing and what can be called in later.',
    resume: (H) => `Share capital and the payment are two different amounts. Share capital (Stammkapital) is stated in the articles and the register; the payment is the money that must actually be in the company’s account before filing. In Germany the minimum capital is ${H.eur(H.M.mindestkapital('de'))}; a quarter of each share must be paid in, and at least half the minimum capital in total, i.e. ${H.eur(e(H, 'de').gesamt)}. Austria requires ${H.eur(H.M.mindestkapital('at'))} share capital and at least ${H.eur(e(H, 'at').gesamt)} in cash. Switzerland requires ${H.chf(H.M.mindestkapital('ch'))} for a GmbH, paid in full into a blocked bank account that is released only after registration. The rest of the share capital not paid in at once in Germany and Austria remains a debt of the shareholders to the company. With several shareholders the calculator assumes equal stakes; with unequal stakes the quarter per share applies.`,
    body: (H) => `<h2>GmbH Stammkapital: three countries compared</h2>
${H.table(['Country', 'Minimum capital', 'Minimum payment', 'Rule'], zeilen(H, false), `One shareholder with minimum capital; ${H.src('gmbhg7', '§ 7(2) GmbHG')}, ${H.src('atGmbhg', 'Austrian GmbH Act')}, ${H.src('chOr', 'Swiss Code of Obligations')}`, ['l', 'r', 'r', 'l'])}
<h2>Germany: a quarter or a half</h2>
<p>Both rules apply side by side. With small capital the half of the minimum applies, with large capital the quarter per share. With four times the minimum capital and two equal shares, a quarter is enough: ${H.eur(H.M.mindestEinzahlung('de', H.M.mindestkapital('de') * 4, 2).gesamt)}. Contributions in kind, however, must always be made in full before filing.</p>
<h2>Austria: a minimum in cash</h2>
<p>In Austria each cash contribution must be paid in by a quarter, but at least enough for the cash payments together to reach half the minimum share capital. The cost of formation is shown by ${H.a('gmbh-gruenden-oesterreich', 'the Austria calculator')}.</p>
<h2>Switzerland: paid in full</h2>
<p>A Swiss GmbH must pay its share capital in full at formation. The bank confirms the payment into the blocked account, and the notary includes the confirmation in the deed of formation. For an AG partial payment is enough. The cost by canton is calculated by ${H.a('schweizer-gmbh-gruenden', 'the Switzerland calculator')}.</p>`,
    faqs: (H) => [
      { q: 'Must the money be in a company account?', a: 'Yes. The payment must go to the company, in Germany usually to an account in the name of the GmbH in formation. Paying into the director’s private account is not enough. Many banks open the account after the deed on presentation of the document; some charge a fee for it.' },
      { q: 'Who checks that the capital has been paid in?', a: 'In Germany the managing director declares in the filing that the contributions have been made. A false declaration is a criminal offence. The court may ask for proof, such as a bank statement. In Switzerland the bank confirmation is compulsory; without it the notary will not record the formation.' },
      { q: 'How long does the money stay blocked in Switzerland?', a: 'Until the company is entered in the commercial register. The bank releases the capital once the entry is shown to it, usually a few days after publication. If the formation does not go ahead, the bank pays the money back to those who paid it in.' },
      { q: 'Can I reduce the share capital later?', a: 'Yes, by a capital reduction, but not below the minimum. In Germany the law requires a call to creditors and a waiting period of one year before the reduction is registered. It is usually simpler to form the company with the capital you really need from the start.' },
    ],
  },
});
