import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const K = (H: Helpers) => H.M.DE.gkv;
const g = (H: Helpers, a: number) => H.eur(K(H).bezugsgroesseMonat * a, 2);
const g27 = (H: Helpers, a: number) => H.eur(K(H).bezugsgroesseMonat2027 * a, 2);

export default defineGuide({
  id: 'nebenberuflich-selbststaendig',
  group: 'start',
  order: 14,
  mini: 'hauptberuflich',
  tool: 'mini',
  miniHref: 'nebengewerbe-anmelden',
  related: ['nebengewerbe-anmelden', 'selbststaendig-machen', 'freiberufler-anmelden', 'gewerbe-anmelden'],
  sources: ['sgb5', 'gkvHinweise', 'svbezgrv', 'svbezgrv2027'],
  de: {
    slug: 'nebenberuflich-selbststaendig',
    nav: 'Nebenberuflich selbstständig',
    card: 'Bleibt Ihre Selbstständigkeit für die Krankenkasse ein Nebenberuf? Stunden und Einkommen entscheiden.',
    title: 'Nebenberuflich selbstständig 2026: Haupt- oder Nebenberuf?',
    description: 'Nebenberuflich selbstständig 2026: prüfen Sie nach den Hinweisen des GKV-Spitzenverbands, ob Ihre Tätigkeit für die Krankenkasse Haupt- oder Nebenberuf ist.',
    h1: 'Nebenberuflich selbstständig: was sagt die Krankenkasse?',
    intro: 'Geben Sie Stunden und Einkommen aus Job und Selbstständigkeit ein: der Rechner wendet die Grundannahmen der Krankenkassen an.',
    resume: (H) => `Für die gesetzliche Krankenversicherung ist eine Frage entscheidend: ist die Selbstständigkeit Ihr Hauptberuf? Nach § 5 Abs. 5 SGB V ist nicht pflichtversichert, wer hauptberuflich selbstständig ist, auch wenn er nebenher angestellt ist. Hauptberuflich ist die Tätigkeit, die nach Zeit und Einkommen deutlich überwiegt und den Mittelpunkt der Erwerbstätigkeit bildet. Der GKV-Spitzenverband hat dafür 2019 Grundannahmen beschlossen, die alle Kassen anwenden. Mit einem Job über 20 Wochenstunden und einem Lohn über der Hälfte der monatlichen Bezugsgröße, 2026 also über ${g(H, K(H).anteilLohn)}, bleibt die Selbstständigkeit Nebenberuf. Ohne Job zählt der Umfang der Selbstständigkeit: über 30 Stunden ist sie hauptberuflich, wenn der Gewinn ein Viertel der Bezugsgröße übersteigt, also ${g(H, K(H).anteilUeber30)} im Monat. Beschäftigen Sie selbst jemanden mehr als geringfügig, vermutet das Gesetz Hauptberuflichkeit. 2027: ${H.eur(K(H).bezugsgroesseMonat2027)} im Monat (vom Bundesrat am 20.11.2026 gebilligt, gilt ab 1.1.2027); die Lohngrenze steigt dann auf ${g27(H, K(H).anteilLohn)}, die Gewinngrenze über 30 Stunden auf ${g27(H, K(H).anteilUeber30)}. Im Rechner wählen Sie das Jahr.`,
    body: (H) => `<h2>Nebenberuflich selbstständig: die Grundannahmen der Krankenkassen</h2>
${H.table(['Lage', 'Hauptberuflich selbstständig, wenn'], [
  ['Job über 20 Stunden, Lohn über ' + g(H, K(H).anteilLohn), 'nie (Grundannahme: Nebenberuf)'],
  ['Job bis 20 Stunden, Lohn bis ' + g(H, K(H).anteilLohn), 'immer (Grundannahme: Hauptberuf)'],
  ['Nur selbstständig, über 30 Stunden', `Gewinn über ${g(H, K(H).anteilUeber30)} im Monat`],
  ['Nur selbstständig, 20 bis 30 Stunden', `Gewinn über ${g(H, K(H).anteil20bis30)} im Monat`],
  ['Nur selbstständig, bis 20 Stunden', `nur bei Gewinn über ${g(H, K(H).anteilBis20)} im Monat`],
], `${H.src('gkvHinweise', 'Grundsätzliche Hinweise des GKV-Spitzenverbands vom 20.3.2019')}, Bezugsgröße 2026 nach ${H.src('svbezgrv', 'Sozialversicherungs-Rechengrößenverordnung')}`, ['l', 'l'])}
<p>Die Grundannahmen sind widerlegbar: wer andere Umstände belegt, kann eine abweichende Einstufung erreichen. Liegen Job und Selbstständigkeit in verschiedenen Richtungen, entscheidet die Kasse im Einzelfall.</p>
<h2>Warum die Einstufung zählt</h2>
<p>Bleibt die Selbstständigkeit Nebenberuf, sind Sie über Ihren Job versichert, und auf den Gewinn fällt kein eigener Krankenkassenbeitrag an. Wird sie Hauptberuf, endet die Pflichtversicherung als Angestellter; Sie versichern sich freiwillig gesetzlich oder privat und zahlen Beiträge auf das gesamte Einkommen. Auch die Familienversicherung endet, wenn der Gewinn die Einkommensgrenze übersteigt.</p>
<h2>Was Sie tun</h2>
<p>Teilen Sie Ihrer Krankenkasse die Selbstständigkeit mit, sobald Sie starten. Die Kasse schickt einen Fragebogen zu Stunden und Einkommen. Kammerbeitrag und Gewerbeanmeldung für die Nebentätigkeit zeigt ${H.a('nebengewerbe-anmelden', 'die Seite zum Nebengewerbe')}.</p>`,
    faqs: (H) => [
      { q: 'Zählen Fahrzeiten und Büroarbeit zu den Stunden?', a: 'Ja. Gemeint ist der gesamte zeitliche Aufwand der Selbstständigkeit, nicht nur die Stunden, die Sie Kunden in Rechnung stellen. Dazu gehören Akquise, Buchhaltung, Fahrten und Vorbereitung. Wer hier zu niedrig angibt, riskiert eine spätere Umstufung mit Beitragsnachforderung, wenn die Kasse nachprüft.' },
      { q: 'Was gilt für Studierende mit einer Selbstständigkeit?', a: 'Für Studierende gelten eigene Regeln: entscheidend ist dort, ob das Studium nach Zeit und Aufwand im Vordergrund steht. Die Grundannahmen dieser Seite betreffen Selbstständige neben oder ohne eine Beschäftigung. Studierende klären ihre Lage am besten direkt mit der Kasse, bevor sie starten.' },
      { q: 'Kann ich als Hauptberufliche in der gesetzlichen Kasse bleiben?', a: 'Ja, als freiwilliges Mitglied, wenn Sie vorher gesetzlich versichert waren. Der Beitrag richtet sich dann nach Ihrem gesamten Einkommen, mit einer Mindestbemessung. Alternativ können Sie in die private Krankenversicherung wechseln; eine Rückkehr in die gesetzliche Kasse ist später nur eingeschränkt möglich.' },
      { q: 'Prüft die Kasse die Einstufung jedes Jahr neu?', a: 'Die Kasse prüft, wenn sich etwas ändert, und fordert regelmäßig den Einkommensteuerbescheid an. Steigen Stunden oder Gewinn, kann aus dem Nebenberuf ein Hauptberuf werden, auch rückwirkend ab dem Zeitpunkt der Änderung. Melden Sie deshalb jede wesentliche Änderung selbst und zeitnah.' },
    ],
  },
  en: {
    slug: 'part-time-self-employed-health-insurance',
    nav: 'Part-time self-employed',
    card: 'Does your self-employment stay a side job for health insurance? Hours and income decide.',
    title: 'Nebenberuflich selbstständig 2026: health insurance test',
    description: 'Part-time self-employed in Germany in 2026: check under the health insurers’ guidance whether your self-employment counts as your main or side occupation.',
    h1: 'Nebenberuflich selbstständig: what does your health insurer say?',
    intro: 'Nebenberuflich selbstständig means self-employed alongside a job, and your health insurer decides which comes first. Enter hours and income from your job and your self-employment: the calculator applies the health insurers’ standard assumptions.',
    resume: (H) => `For statutory health insurance in Germany one question decides: is your self-employment your main occupation? Under s. 5(5) of Social Code Book V, anyone whose main occupation is self-employment is not compulsorily insured, even with a job on the side. The main occupation is the one that clearly outweighs the other in time and income and forms the centre of your working life. The insurers’ federal association adopted standard assumptions for this in 2019, which all insurers apply. With a job of more than 20 hours a week paying more than half the monthly reference value, i.e. more than ${g(H, K(H).anteilLohn)} in 2026, self-employment remains a side occupation. Without a job, the size of the self-employment counts: above 30 hours it is your main occupation if profit exceeds a quarter of the reference value, i.e. ${g(H, K(H).anteilUeber30)} a month. If you employ someone beyond a mini-job, the law presumes it is your main occupation. 2027: ${H.eur(K(H).bezugsgroesseMonat2027)} a month (approved by the Bundesrat on 20 Nov 2026, applies from 1 Jan 2027); the pay limit then rises to ${g27(H, K(H).anteilLohn)} and the profit limit above 30 hours to ${g27(H, K(H).anteilUeber30)}. In the calculator you choose the year.`,
    body: (H) => `<h2>Nebenberuflich selbstständig: the insurers’ standard assumptions</h2>
${H.table(['Situation', 'Main occupation is self-employment if'], [
  ['Job over 20 hours, pay over ' + g(H, K(H).anteilLohn), 'never (assumption: side occupation)'],
  ['Job up to 20 hours, pay up to ' + g(H, K(H).anteilLohn), 'always (assumption: main occupation)'],
  ['Self-employed only, over 30 hours', `profit over ${g(H, K(H).anteilUeber30)} a month`],
  ['Self-employed only, 20 to 30 hours', `profit over ${g(H, K(H).anteil20bis30)} a month`],
  ['Self-employed only, up to 20 hours', `only if profit exceeds ${g(H, K(H).anteilBis20)} a month`],
], `${H.src('gkvHinweise', 'Federal guidance of the health insurers, 20 March 2019')}, 2026 reference value under the ${H.src('svbezgrv', 'social insurance values ordinance')}`, ['l', 'l'])}
<p>The assumptions can be rebutted: if you show other circumstances, you can obtain a different classification. Where job and self-employment point different ways, the insurer decides case by case.</p>
<h2>Why the classification matters</h2>
<p>If self-employment stays a side occupation, you are insured through your job, and no separate health contribution is charged on your profit. If it becomes your main occupation, compulsory cover as an employee ends; you insure yourself voluntarily in the statutory scheme or privately and pay contributions on your whole income. Free family cover also ends once profit exceeds the income limit.</p>
<h2>What to do</h2>
<p>Tell your health insurer about the self-employment as soon as you start. The insurer sends a questionnaire on hours and income. The chamber fee and trade registration for a side business are on ${H.a('nebengewerbe-anmelden', 'the side business page')}.</p>`,
    faqs: (H) => [
      { q: 'Do travel time and office work count towards the hours?', a: 'Yes. What counts is the total time spent on the self-employment, not just the hours billed to clients. That includes winning clients, bookkeeping, travel and preparation. If you state too little, you risk a later reclassification with back contributions when the insurer checks.' },
      { q: 'What applies to students who are self-employed?', a: 'Students have their own rules: what counts is whether studying is in the foreground in time and effort. The assumptions on this page concern self-employed people alongside or without a job. Students should clarify their situation with the insurer directly before starting.' },
      { q: 'Can I stay in the statutory scheme if self-employment is my main occupation?', a: 'Yes, as a voluntary member if you were statutorily insured before. Contributions are then based on your whole income, with a minimum assessment base. Alternatively you can switch to private health insurance; returning to the statutory scheme later is possible only in limited cases.' },
      { q: 'Does the insurer review the classification every year?', a: 'The insurer reviews it when something changes and regularly asks for your income tax assessment. If hours or profit rise, a side occupation can become a main one, even retroactively from the date of the change. So report any significant change yourself and promptly.' },
    ],
  },
});
