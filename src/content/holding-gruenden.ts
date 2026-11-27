import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const S = (H: Helpers) => H.M.DE.steuer;
const div = (H: Helpers) => H.M.P.exemple.valeurs.gewinn;
const heb = (H: Helpers) => S(H).hebesatzMin * 2;
const h = (H: Helpers, b: number) => H.M.holding(div(H), heb(H), b);

export default defineGuide({
  id: 'holding-gruenden',
  group: 'spaeter',
  order: 41,
  mini: 'holding',
  tool: 'mini',
  miniHref: 'gmbh-gruendung-kosten',
  related: ['gmbh-gruendung-kosten', 'gmbh-gruenden', 'handelsregistereintrag', 'gbr-gruenden'],
  sources: ['kstg8b', 'kstg23', 'solzg4', 'gewstg8', 'gewstg9', 'gewstg11', 'estg32d'],
  de: {
    slug: 'holding-gruenden',
    nav: 'Holding gründen',
    card: 'Was eine Holding-GmbH auf eine Dividende ihrer Tochter zahlt, verglichen mit dem Zufluss privat.',
    title: 'Holding gründen 2026: Steuer auf Dividenden im Vergleich',
    description: 'Holding gründen 2026: berechnen Sie Körperschaft- und Gewerbesteuer einer Holding-GmbH auf die Dividende ihrer Tochter, mit Beteiligungsgrenzen und Vergleich.',
    h1: 'Holding gründen: wie viel Steuer bleibt auf der Dividende?',
    intro: 'Bevor Sie eine Holding gründen, lohnt der Blick auf die Steuer, die auf der Dividende bleibt. Geben Sie die Ausschüttung, den Gewerbesteuer-Hebesatz Ihrer Gemeinde und die Höhe der Beteiligung ein: der Rechner zeigt, wie viel Steuer die Holding darauf zahlt.',
    resume: (H) => `Eine Holding ist eine GmbH, die Anteile an einer anderen GmbH hält. Ihr Vorteil liegt in der Besteuerung von Dividenden: schüttet die Tochter an die Holding aus, sind 95 Prozent der Dividende bei der Körperschaftsteuer steuerfrei, weil § 8b KStG nur fünf Prozent als nicht abziehbare Betriebsausgabe behandelt. Bei der Gewerbesteuer gilt dasselbe, wenn die Holding zu Beginn des Jahres mit mindestens 15 Prozent beteiligt ist. Auf eine Dividende von ${H.eur(div(H))} zahlt die Holding bei einem Hebesatz von ${heb(H)} Prozent und voller Beteiligung ${H.eur(h(H, 1).inHolding, 2)}, eine Belastung von ${H.pct(h(H, 1).quoteHolding, 2)}. Flösse dieselbe Dividende direkt an Sie privat, fielen Abgeltungsteuer und Solidaritätszuschlag von ${H.eur(h(H, 1).privat, 2)} an. Der Unterschied ist ein Aufschub, kein endgültiger Gewinn: sobald die Holding an Sie weiter ausschüttet, wird privat besteuert. Er lohnt sich, wenn das Geld in der Holding bleibt und dort neu investiert wird. Unter zehn Prozent Beteiligung entfällt die Befreiung auch bei der Körperschaftsteuer.`,
    body: (H) => `<h2>Die Rechnung im Einzelnen</h2>
${H.table(['Posten', 'mind. 15 %', '10 bis unter 15 %', 'unter 10 %'], [
  ['Körperschaftsteuer', H.eur(h(H, 1).kst, 2), H.eur(h(H, 0.12).kst, 2), H.eur(h(H, 0.05).kst, 2)],
  ['Solidaritätszuschlag', H.eur(h(H, 1).soli, 2), H.eur(h(H, 0.12).soli, 2), H.eur(h(H, 0.05).soli, 2)],
  ['Gewerbesteuer', H.eur(h(H, 1).gewst, 2), H.eur(h(H, 0.12).gewst, 2), H.eur(h(H, 0.05).gewst, 2)],
  ['<strong>Steuer in der Holding</strong>', `<strong>${H.eur(h(H, 1).inHolding, 2)}</strong>`, `<strong>${H.eur(h(H, 0.12).inHolding, 2)}</strong>`, `<strong>${H.eur(h(H, 0.05).inHolding, 2)}</strong>`],
], `Dividende ${H.eur(div(H))}, Hebesatz ${heb(H)} %, Beteiligung zu Jahresbeginn; ohne Kirchensteuer`, ['l', 'r', 'r', 'r'])}
<p>Körperschaftsteuer: ${H.pct(S(H).kst, 0)} nach ${H.src('kstg23', '§ 23 KStG')} auf den steuerpflichtigen Teil, dazu ${H.pct(S(H).soli, 1)} Solidaritätszuschlag (${H.src('solzg4', '§ 4 SolZG')}). Gewerbesteuer: Steuermesszahl ${H.pct(S(H).gewstMesszahl, 1)} (${H.src('gewstg11', '§ 11 Abs. 2 GewStG')}) mal Hebesatz. Bei weniger als 15 Prozent rechnet ${H.src('gewstg8', '§ 8 Nr. 5 GewStG')} die steuerfreie Dividende wieder hinzu; ab 15 Prozent kürzt ${H.src('gewstg9', '§ 9 Nr. 2a GewStG')} sie heraus.</p>
<h2>Gründung einer Holding</h2>
<p>Die Holding selbst gründen Sie wie jede GmbH oder UG, mit Notar und Registergericht; die Kosten zeigt ${H.a('gmbh-gruendung-kosten', 'der GmbH-Kostenrechner')}. Die Anteile an der Tochter bringen Sie entweder bei der Gründung als Sacheinlage ein oder verkaufen sie später an die Holding. Beide Wege haben steuerliche Folgen, die über diese Seite hinausgehen.</p>
<h2>Was die Rechnung nicht zeigt</h2>
<p>Die laufenden Kosten der Holding, also Buchhaltung, Jahresabschluss und Offenlegung, fallen jedes Jahr an. Sie lohnen sich erst ab einer gewissen Höhe der Dividenden.</p>`,
    faqs: (H) => [
      { q: 'Gilt die Befreiung auch für Gewinne aus dem Verkauf der Tochter?', a: 'Ja, im Grundsatz. Auch Veräußerungsgewinne aus Anteilen an Kapitalgesellschaften sind nach § 8b Abs. 2 KStG steuerfrei, mit fünf Prozent nicht abziehbarer Betriebsausgaben. Eine Mindestbeteiligung verlangt das Gesetz dafür nicht. Ausnahmen gelten für Anteile, die innerhalb von sieben Jahren nach einer Einbringung verkauft werden.' },
      { q: 'Spielt der Hebesatz der Holding eine große Rolle?', a: `Bei voller Beteiligung kaum: die Gewerbesteuer trifft nur die fünf Prozent nicht abziehbarer Betriebsausgaben. Bei einer Beteiligung unter 15 Prozent dagegen fällt Gewerbesteuer auf die ganze Dividende an, und dann zählt jeder Punkt des Hebesatzes. Der Mindesthebesatz liegt bei ${S(H).hebesatzMin} Prozent.` },
      { q: 'Muss die Beteiligung das ganze Jahr bestehen?', a: 'Für die Gewerbesteuer zählt die Beteiligung zu Beginn des Erhebungszeitraums, also meist am 1. Januar. Für die Körperschaftsteuer zählt bei der Grenze von zehn Prozent ebenfalls der Beginn des Kalenderjahres. Wer Anteile im Lauf des Jahres aufstockt, profitiert erst im Folgejahr.' },
      { q: 'Kann eine Holding auch ein Einzelunternehmen halten?', a: 'Nein, nicht im Sinne dieser Rechnung. Die Befreiung gilt für Dividenden aus Kapitalgesellschaften. Gewinne aus einer Beteiligung an einer Personengesellschaft werden der Holding anteilig zugerechnet und normal besteuert. Wer sein Einzelunternehmen in eine Holding-Struktur bringen will, wandelt es zuerst in eine GmbH um.' },
    ],
  },
  en: {
    slug: 'holding-company-dividend-tax',
    nav: 'Holding company',
    card: 'What a holding GmbH pays on a dividend from its subsidiary, compared with receiving it privately.',
    title: 'Holding gründen 2026: holding company dividend tax compared',
    description: 'Holding gründen in English: work out the corporate and trade tax a German holding GmbH pays on a subsidiary’s dividend, with stake thresholds and comparison.',
    h1: 'Forming a holding: how much tax is left on the dividend?',
    intro: 'Holding gründen, forming a holding company, is judged by the tax left on the dividend. Enter the dividend, your municipality’s trade tax multiplier and the size of the stake: the calculator shows how much tax the holding pays on it.',
    resume: (H) => `A holding company is a GmbH that holds shares in another GmbH. Its advantage lies in how dividends are taxed: when the subsidiary pays the holding, 95 per cent of the dividend is exempt from corporate tax, because § 8b of the Corporate Tax Act treats only five per cent as a non-deductible expense. The same applies for trade tax if the holding owns at least 15 per cent at the start of the year. On a dividend of ${H.eur(div(H))}, with a multiplier of ${heb(H)} per cent and a full stake, the holding pays ${H.eur(h(H, 1).inHolding, 2)}, a burden of ${H.pct(h(H, 1).quoteHolding, 2)}. If the same dividend went straight to you privately, flat-rate tax and solidarity surcharge of ${H.eur(h(H, 1).privat, 2)} would be due. The difference is a deferral, not a final saving: as soon as the holding pays on to you, it is taxed privately. It pays off if the money stays in the holding and is reinvested there. Below a ten per cent stake, the corporate tax exemption is lost too.`,
    body: (H) => `<h2>The calculation in detail</h2>
${H.table(['Item', 'at least 15%', '10% to below 15%', 'below 10%'], [
  ['Corporate tax', H.eur(h(H, 1).kst, 2), H.eur(h(H, 0.12).kst, 2), H.eur(h(H, 0.05).kst, 2)],
  ['Solidarity surcharge', H.eur(h(H, 1).soli, 2), H.eur(h(H, 0.12).soli, 2), H.eur(h(H, 0.05).soli, 2)],
  ['Trade tax', H.eur(h(H, 1).gewst, 2), H.eur(h(H, 0.12).gewst, 2), H.eur(h(H, 0.05).gewst, 2)],
  ['<strong>Tax in the holding</strong>', `<strong>${H.eur(h(H, 1).inHolding, 2)}</strong>`, `<strong>${H.eur(h(H, 0.12).inHolding, 2)}</strong>`, `<strong>${H.eur(h(H, 0.05).inHolding, 2)}</strong>`],
], `Dividend ${H.eur(div(H))}, multiplier ${heb(H)}%, stake at the start of the year; excluding church tax`, ['l', 'r', 'r', 'r'])}
<p>Corporate tax: ${H.pct(S(H).kst, 0)} under ${H.src('kstg23', '§ 23 KStG')} on the taxable part, plus ${H.pct(S(H).soli, 1)} solidarity surcharge (${H.src('solzg4', '§ 4 SolZG')}). Trade tax: base rate ${H.pct(S(H).gewstMesszahl, 1)} (${H.src('gewstg11', '§ 11(2) GewStG')}) times the multiplier. Below 15 per cent, ${H.src('gewstg8', '§ 8 no. 5 GewStG')} adds the exempt dividend back; from 15 per cent, ${H.src('gewstg9', '§ 9 no. 2a GewStG')} deducts it.</p>
<h2>Forming a holding</h2>
<p>You form the holding like any GmbH or UG, with a notary and the register court; the cost is shown by ${H.a('gmbh-gruendung-kosten', 'the GmbH cost calculator')}. You either contribute the subsidiary’s shares at formation as a contribution in kind or sell them to the holding later. Both routes have tax consequences beyond the scope of this page.</p>
<h2>What the calculation does not show</h2>
<p>The holding’s running costs, such as bookkeeping, annual accounts and publication, arise every year. They only pay off above a certain level of dividends.</p>`,
    faqs: (H) => [
      { q: 'Does the exemption also cover gains on selling the subsidiary?', a: 'In principle, yes. Gains on selling shares in corporations are also exempt under § 8b(2) KStG, with five per cent treated as non-deductible expenses. The law requires no minimum stake for this. Exceptions apply to shares sold within seven years of being contributed in a reorganisation.' },
      { q: 'Does the holding’s multiplier matter much?', a: `With a full stake, hardly: trade tax only hits the five per cent of non-deductible expenses. With a stake below 15 per cent, however, trade tax falls on the whole dividend, and then every point of the multiplier counts. The minimum multiplier is ${S(H).hebesatzMin} per cent.` },
      { q: 'Must the stake be held all year?', a: 'For trade tax, what counts is the stake at the start of the assessment period, usually 1 January. For corporate tax, the ten per cent threshold is also tested at the start of the calendar year. If you increase your stake during the year, you benefit only from the following year.' },
      { q: 'Can a holding hold a sole trader business?', a: 'No, not in the sense of this calculation. The exemption applies to dividends from corporations. Profits from a stake in a partnership are attributed to the holding pro rata and taxed normally. If you want to bring your sole business into a holding structure, convert it into a GmbH first.' },
    ],
  },
});
