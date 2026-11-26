import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const D = (H: Helpers) => H.M.DE.gmbh;
const e = (H: Helpers, n: number) => H.M.mindestEinzahlung('de', D(H).stammkapitalMin, n);

export default defineGuide({
  id: 'gmbh-gruenden',
  group: 'kapges',
  order: 32,
  mini: 'ugodergmbh',
  tool: 'mini',
  miniHref: 'gmbh-gruendung-kosten',
  related: ['gmbh-gruendung-kosten', 'ug-gruenden', 'stammkapital-gmbh', 'ug-gruendung-kosten', 'firma-gruenden'],
  sources: ['gmbhg5', 'gmbhg5a', 'gmbhg7'],
  de: {
    slug: 'gmbh-gruenden',
    nav: 'GmbH oder UG?',
    card: 'Reicht Ihr Geld für eine GmbH, oder wird es eine UG? Die Mindesteinzahlung vor der Anmeldung.',
    title: 'GmbH gründen 2026: reicht Ihr Geld, oder wird es eine UG?',
    description: 'GmbH gründen 2026: prüfen Sie, ob Ihr verfügbares Geld für die Mindesteinzahlung einer GmbH vor der Anmeldung reicht oder ob Sie mit einer UG starten.',
    h1: 'GmbH gründen: reicht das Geld, das Sie haben?',
    intro: 'Geben Sie ein, wie viel Geld Sie vor der Eintragung einzahlen können und wie viele Gesellschafter es gibt: der Rechner sagt, ob es für eine GmbH reicht.',
    resume: (H) => `Für eine GmbH brauchen Sie nicht das ganze Stammkapital auf dem Konto. Das Gesetz verlangt mindestens ${H.eur(D(H).stammkapitalMin)} Stammkapital, aber vor der Anmeldung zum Handelsregister muss nur ein Teil eingezahlt sein: auf jeden Geschäftsanteil ein Viertel, und insgesamt mindestens die Hälfte des Mindestkapitals, also ${H.eur(D(H).einzahlungGesamtMin)} (§ 7 Abs. 2 GmbHG). Wer so viel Geld nicht flüssig hat, gründet eine UG (haftungsbeschränkt): sie startet ab einem Euro, verlangt aber die volle Einzahlung in bar und schließt Sacheinlagen aus. Die Entscheidung zwischen GmbH und UG ist deshalb vor allem eine Frage der Liquidität, nicht der Kosten: Notar und Register verlangen für die GmbH zwar mehr, weil der Geschäftswert höher ist, der Unterschied bleibt aber überschaubar. Der Rest des Stammkapitals, der bei der GmbH nicht eingezahlt wird, bleibt geschuldet: die Gesellschaft kann ihn jederzeit einfordern, und in der Insolvenz tut es der Verwalter. Wer die Haftung ernst nimmt, rechnet ihn also mit.`,
    body: (H) => `<h2>GmbH gründen: die Mindesteinzahlung nach Gesellschaftern</h2>
${H.table(['Gesellschafter', 'Mindesteinzahlung gesamt', 'je Gesellschafter'], [1, 2, 3, 4].map((n) => [String(n), H.eur(e(H, n).gesamt), H.eur(e(H, n).jeAnteil)]), `GmbH mit ${H.eur(D(H).stammkapitalMin)} Stammkapital und gleichen Anteilen, nach ${H.src('gmbhg7', '§ 7 Abs. 2 GmbHG')}`, ['l', 'r', 'r'])}
<p>Ein Viertel je Anteil allein reicht bei kleinem Kapital nicht: bei ${H.eur(D(H).stammkapitalMin)} ergibt ein Viertel weniger als die Hälfte des Mindestkapitals, also gilt die Hälfte. Wer ein höheres Stammkapital wählt, kann mit einem Viertel je Anteil auskommen, sobald die Summe die Untergrenze übersteigt.</p>
<h2>UG als Alternative</h2>
<p>Die UG nach ${H.src('gmbhg5a', '§ 5a GmbHG')} ist die Lösung, wenn das Geld nicht reicht. Ihr Nachteil: sie muss jedes Jahr ein Viertel ihres Überschusses zurücklegen und trägt den Zusatz „haftungsbeschränkt“ im Namen, der bei manchen Geschäftspartnern auf wenig Kapital schließen lässt. Wie lange der Weg zur GmbH dauert, zeigt ${H.a('ug-gruenden', 'der Rücklagenrechner')}.</p>
<h2>Sacheinlage statt Geld</h2>
<p>Bei der GmbH können Sie Einlagen auch in Sachen leisten, etwa ein Fahrzeug, Maschinen oder ein bestehendes Unternehmen. Sacheinlagen müssen vor der Anmeldung vollständig geleistet sein und brauchen einen Sachgründungsbericht. Das Musterprotokoll ist dann ausgeschlossen, und die Registergebühr ist höher; den Unterschied zeigt ${H.a('gmbh-gruendung-kosten', 'der GmbH-Kostenrechner')}.</p>`,
    faqs: (H) => [
      { q: 'Darf ich das eingezahlte Stammkapital sofort ausgeben?', a: 'Ja, für Zwecke der Gesellschaft. Der Geschäftsführer versichert bei der Anmeldung nur, dass die Einlagen bewirkt sind und ihm endgültig zur freien Verfügung stehen. Danach darf das Geld für Miete, Material oder Gehälter verwendet werden. Verboten ist nur, es an die Gesellschafter zurückzuzahlen, etwa als verdeckte Rückzahlung über ein Darlehen.' },
      { q: 'Kann ich das Stammkapital über einen Kredit finanzieren?', a: 'Ja, privat. Sie können sich das Geld leihen und als Einlage einzahlen; die Gesellschaft schuldet dann nichts. Problematisch ist es, wenn die GmbH selbst den Kredit aufnimmt oder besichert, um Ihnen die Einlage zu ermöglichen. Das kann eine verbotene Rückzahlung sein, und die Einlage gilt als nicht geleistet.' },
      { q: 'Wann fordert die GmbH den Rest des Stammkapitals ein?', a: 'Wenn die Gesellschafter es beschließen, meist weil die Gesellschaft Geld braucht. Einen festen Termin gibt es nicht. In der Insolvenz fordert der Verwalter den Rest ein, auch Jahre nach der Gründung. Verkaufen Sie Ihren Anteil, haften Sie für die offene Einlage neben dem Erwerber weiter.' },
      { q: 'Lohnt sich die UG, wenn ich das Geld für eine GmbH habe?', a: 'Selten. Wer die Mindesteinzahlung leisten kann, spart mit der UG nur wenig an Notar- und Registerkosten und kauft sich dafür die Rücklagenpflicht und den Namenszusatz ein. Die UG lohnt vor allem, wenn das Geld nicht reicht oder wenn das Unternehmen zunächst nur getestet werden soll.' },
    ],
  },
  en: {
    slug: 'ug-or-gmbh-capital',
    nav: 'GmbH or UG?',
    card: 'Is your cash enough for a GmbH, or will it be a UG? The minimum payment before registration.',
    title: 'GmbH gründen 2026: enough cash for a GmbH, or a UG instead?',
    description: 'GmbH gründen in English: check whether your available cash covers the minimum GmbH payment before filing with the register, or whether to start with a UG.',
    h1: 'Forming a GmbH: is the cash you have enough?',
    intro: 'Enter how much cash you can pay in before registration and how many shareholders there are: the calculator says whether it is enough for a GmbH.',
    resume: (H) => `For a German GmbH you do not need all the share capital in the bank. The law requires at least ${H.eur(D(H).stammkapitalMin)} share capital, but only part must be paid in before filing with the commercial register: a quarter on each share, and at least half of the minimum capital in total, i.e. ${H.eur(D(H).einzahlungGesamtMin)} (§ 7(2) GmbHG). If you do not have that much cash available, you form a UG (haftungsbeschränkt): it starts from one euro but requires full payment in cash and excludes contributions in kind. The choice between GmbH and UG is therefore mainly about liquidity, not cost: the notary and the register charge more for a GmbH because the value is higher, but the difference stays modest. The rest of the GmbH’s share capital that is not paid in remains owed: the company can call it in at any time, and an insolvency administrator will. If you take liability seriously, count it in.`,
    body: (H) => `<h2>GmbH gründen: minimum payment by number of shareholders</h2>
${H.table(['Shareholders', 'Minimum payment in total', 'per shareholder'], [1, 2, 3, 4].map((n) => [String(n), H.eur(e(H, n).gesamt), H.eur(e(H, n).jeAnteil)]), `GmbH with ${H.eur(D(H).stammkapitalMin)} share capital and equal stakes, under ${H.src('gmbhg7', '§ 7(2) GmbHG')}`, ['l', 'r', 'r'])}
<p>A quarter per share is not enough with small capital: with ${H.eur(D(H).stammkapitalMin)}, a quarter is less than half the minimum capital, so the half applies. If you choose higher share capital, a quarter per share can suffice once the total exceeds the floor.</p>
<h2>The UG as an alternative</h2>
<p>The UG under ${H.src('gmbhg5a', '§ 5a GmbHG')} is the answer when the cash is not enough. Its downside: it must set aside a quarter of its surplus each year and carries “haftungsbeschränkt” in its name, which some partners read as a sign of little capital. How long the road to a GmbH takes is shown by ${H.a('ug-gruenden', 'the reserve calculator')}.</p>
<h2>Assets instead of cash</h2>
<p>A GmbH can also accept contributions in kind, such as a vehicle, machines or an existing business. Contributions in kind must be made in full before filing and require a formation report. The model protocol is then excluded and the register fee is higher; the difference is shown by ${H.a('gmbh-gruendung-kosten', 'the GmbH cost calculator')}.</p>`,
    faqs: (H) => [
      { q: 'May I spend the paid-in capital straight away?', a: 'Yes, for the company’s purposes. When filing, the managing director only confirms that the contributions have been made and are at their final free disposal. After that the money may go on rent, materials or salaries. What is forbidden is paying it back to the shareholders, for instance disguised as a loan.' },
      { q: 'Can I finance the share capital with a loan?', a: 'Yes, privately. You can borrow the money and pay it in as your contribution; the company then owes nothing. It becomes a problem if the GmbH itself takes out or secures the loan to enable your contribution. That can be a prohibited repayment, and the contribution is treated as not made.' },
      { q: 'When does the GmbH call in the rest of the share capital?', a: 'When the shareholders resolve to, usually because the company needs money. There is no fixed date. In an insolvency the administrator calls in the rest, even years after formation. If you sell your share, you remain liable for the unpaid contribution alongside the buyer.' },
      { q: 'Is a UG worth it if I have the cash for a GmbH?', a: 'Rarely. If you can make the minimum payment, a UG saves only a little in notary and register fees and brings the reserve duty and the name suffix with it. A UG mainly pays off when cash is short or the business is only being tested at first.' },
    ],
  },
});
