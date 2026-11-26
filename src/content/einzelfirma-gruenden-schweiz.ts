import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const C = (H: Helpers) => H.M.CH;

export default defineGuide({
  id: 'einzelfirma-gruenden-schweiz',
  group: 'alpen',
  order: 53,
  mini: 'einzelfirma',
  tool: 'mini',
  miniHref: 'schweizer-gmbh-gruenden',
  related: ['schweizer-gmbh-gruenden', 'einzelunternehmen-gruenden', 'stammkapital-gmbh', 'gesbr-gruenden'],
  sources: ['chOr', 'chGebv', 'chMwstg', 'chAhvg'],
  de: {
    slug: 'einzelfirma-gruenden-schweiz',
    nav: 'Einzelfirma in der Schweiz',
    card: 'Handelsregister, Mehrwertsteuer und AHV für Ihre Einzelfirma in der Schweiz, mit den Schwellen in Franken.',
    title: 'Einzelfirma gründen Schweiz 2026: Handelsregister, MWST, AHV',
    description: 'Einzelfirma gründen in der Schweiz 2026: ab welchem Umsatz Handelsregister und Mehrwertsteuer Pflicht sind, was der Eintrag kostet und der AHV-Beitragssatz.',
    h1: 'Einzelfirma in der Schweiz: Handelsregister, MWST und AHV',
    intro: 'Eine Einzelfirma in der Schweiz gründen Sie ohne Mindestkapital. Geben Sie Ihren erwarteten Jahresumsatz ein und ob Sie einen freien Beruf ausüben: der Rechner sagt, was Pflicht wird und was der Eintrag kostet.',
    resume: (H) => `Die Einzelfirma, auch Einzelunternehmen genannt, ist in der Schweiz die einfachste Rechtsform: ohne Kapital, ohne Beurkundung, gegründet mit der Aufnahme der Tätigkeit. Ins Handelsregister muss sie nach dem Obligationenrecht erst, wenn sie im letzten Geschäftsjahr einen Umsatzerlös von mindestens ${H.chf(C(H).einzelHrPflichtUmsatz)} erzielt hat. Die Eintragung kostet beim Handelsregister ${H.chf(C(H).hr.einzel)} nach der Gebührenverordnung des Bundes. Unabhängig davon wird die Mehrwertsteuer Pflicht, sobald der Umsatz aus steuerbaren Leistungen ${H.chf(C(H).mwstGrenze)} im Jahr erreicht; darunter ist die Einzelfirma befreit, kann aber freiwillig optieren. Als Selbständige zahlen Sie Beiträge an die Alters- und Hinterlassenenversicherung über Ihre kantonale Ausgleichskasse; der Satz für die AHV allein beträgt ${H.pct(C(H).ahvSatz, 1)} des Einkommens, dazu kommen Invaliden- und Erwerbsersatzversicherung. Für tiefe Einkommen gilt eine sinkende Skala, für hohe ein fester Satz. Die Anmeldung bei der Ausgleichskasse ist der erste Schritt: sie entscheidet, ob Sie als selbständig anerkannt werden.`,
    body: (H) => `<h2>Einzelfirma in der Schweiz gründen: drei Schwellen</h2>
${H.table(['Pflicht', 'Schwelle', 'Quelle'], [
  ['Eintrag ins Handelsregister', `${H.chf(C(H).einzelHrPflichtUmsatz)} Umsatzerlös im letzten Geschäftsjahr`, H.src('chOr', 'Obligationenrecht')],
  ['Mehrwertsteuer', `${H.chf(C(H).mwstGrenze)} Umsatz im Jahr`, H.src('chMwstg', 'Art. 10 MWSTG')],
  ['AHV als Selbständige', 'ab dem ersten Franken, mit sinkender Skala', H.src('chAhvg', 'Art. 8 AHVG')],
], 'Schweizer Bundesrecht, Stand des Lesetags', ['l', 'l', 'l'])}
<h2>Was der Eintrag kostet</h2>
<p>Die ${H.src('chGebv', 'Gebührenverordnung zum Handelsregister')} nennt für die Eintragung eines Einzelunternehmens ${H.chf(C(H).hr.einzel)} und für die Löschung ${H.chf(C(H).hr.einzelLoeschung)}. Auslagen, etwa Übermittlungskosten, sind nach der Verordnung Teil der Gebühr und werden gesondert berechnet; die Rechnung des Handelsregisteramts kann deshalb höher ausfallen als dieser Ansatz. Eine Beurkundung ist nicht nötig, wohl aber eine beglaubigte Unterschrift auf der Anmeldung; beglaubigt das Handelsregisteramt selbst, kostet das ${H.chf(C(H).hr.beglaubigungVon)} bis ${H.chf(C(H).hr.beglaubigungBis)}.</p>
<h2>Freie Berufe</h2>
<p>Für Ärztinnen, Anwälte, Architektinnen und andere freie Berufe gilt die Eintragungspflicht des Obligationenrechts nicht in gleicher Weise; der Rechner zeigt für sie „freiwillig“. Sie können sich trotzdem eintragen lassen, etwa um einen Firmennamen zu schützen.</p>
<h2>Haftung</h2>
<p>Wie in Deutschland haftet die Inhaberin einer Einzelfirma mit ihrem ganzen Vermögen. Wer das vermeiden will, gründet eine GmbH; was sie kostet, zeigt ${H.a('schweizer-gmbh-gruenden', 'der Rechner für die Schweizer GmbH')}.</p>`,
    faqs: (H) => [
      { q: 'Muss der Firmenname meinen Namen enthalten?', a: 'Ja. Die Firma einer Einzelunternehmung muss nach dem Obligationenrecht den Familiennamen der Inhaberin enthalten, mit oder ohne Vornamen. Zusätze zur Tätigkeit oder Fantasiebezeichnungen sind erlaubt, solange sie nicht täuschen. Ein Zusatz wie „AG“ oder „GmbH“ ist für eine Einzelfirma verboten.' },
      { q: 'Was passiert, wenn ich die Schwelle für das Handelsregister überschreite?', a: 'Dann melden Sie die Einzelfirma beim Handelsregisteramt Ihres Kantons an, nachdem das Geschäftsjahr abgeschlossen ist, in dem Sie die Schwelle erreicht haben. Mit dem Eintrag kommen Buchführungspflichten nach dem Obligationenrecht. Das Amt kann eine unterlassene Anmeldung von Amtes wegen nachholen und eine Busse verhängen.' },
      { q: 'Ab wann rechne ich Mehrwertsteuer ab?', a: 'Sobald absehbar ist, dass der Umsatz in den nächsten zwölf Monaten die Schwelle erreicht, melden Sie sich bei der Eidgenössischen Steuerverwaltung an. Bei einer Neugründung schätzen Sie den Umsatz des ersten Jahres. Darunter können Sie freiwillig optieren, etwa um Vorsteuern auf Investitionen zurückzuholen.' },
      { q: 'Wer entscheidet, ob ich selbständig bin?', a: 'Die AHV-Ausgleichskasse, nicht das Steueramt und nicht das Handelsregister. Sie prüft, ob Sie auf eigene Rechnung und mit eigenem Risiko arbeiten, mehrere Auftraggeber haben und eigene Mittel einsetzen. Wer nur für einen Auftraggeber arbeitet, gilt schnell als unselbständig erwerbend, auch wenn er eine Einzelfirma angemeldet hat.' },
    ],
  },
  en: {
    slug: 'swiss-sole-proprietorship',
    nav: 'Swiss sole proprietorship',
    card: 'Commercial register, VAT and social insurance for your Swiss sole proprietorship, with thresholds in francs.',
    title: 'Einzelfirma Schweiz 2026: register, VAT and AHV thresholds',
    description: 'Einzelfirma in Switzerland in 2026: from which turnover the register entry and VAT become compulsory, what the entry costs and the old-age insurance rate.',
    h1: 'Einzelfirma Schweiz: register, VAT and old-age insurance thresholds',
    intro: 'An Einzelfirma in der Schweiz, a Swiss sole proprietorship, needs no minimum capital. Enter your expected annual turnover and whether you practise a liberal profession: the calculator says what becomes compulsory and what the entry costs.',
    resume: (H) => `The sole proprietorship (Einzelfirma) is the simplest legal form in Switzerland: no capital, no public deed, created when you start trading. It only has to be entered in the commercial register under the Code of Obligations once it has earned turnover of at least ${H.chf(C(H).einzelHrPflichtUmsatz)} in the last financial year. Entry costs ${H.chf(C(H).hr.einzel)} at the commercial register under the federal fee ordinance. Separately, VAT becomes compulsory once turnover from taxable supplies reaches ${H.chf(C(H).mwstGrenze)} a year; below that the business is exempt but may opt in. As self-employed people you pay old-age and survivors’ insurance (AHV) contributions through your cantonal compensation office; the rate for AHV alone is ${H.pct(C(H).ahvSatz, 1)} of income, with disability and income compensation insurance on top. Lower incomes pay on a sliding scale. Registering with the compensation office is the first step: it decides whether you are recognised as self-employed.`,
    body: (H) => `<h2>Einzelfirma Schweiz: three thresholds, three duties</h2>
${H.table(['Duty', 'Threshold', 'Source'], [
  ['Entry in the commercial register', `${H.chf(C(H).einzelHrPflichtUmsatz)} turnover in the last financial year`, H.src('chOr', 'Code of Obligations')],
  ['VAT', `${H.chf(C(H).mwstGrenze)} turnover a year`, H.src('chMwstg', 'art. 10 VAT Act')],
  ['Old-age insurance as self-employed', 'from the first franc, with a sliding scale', H.src('chAhvg', 'art. 8 AHVG')],
], 'Swiss federal law, as of the date read', ['l', 'l', 'l'])}
<h2>What the entry costs</h2>
<p>The ${H.src('chGebv', 'commercial register fee ordinance')} sets ${H.chf(C(H).hr.einzel)} for entering a sole proprietorship and ${H.chf(C(H).hr.einzelLoeschung)} for deleting it. Under the ordinance, expenses such as transmission costs are part of the fee and are charged separately, so the register office’s invoice can be higher than this rate. No public deed is needed, but the signature on the filing must be certified; if the register office certifies it, that costs ${H.chf(C(H).hr.beglaubigungVon)} to ${H.chf(C(H).hr.beglaubigungBis)}.</p>
<h2>Liberal professions</h2>
<p>For doctors, lawyers, architects and other liberal professions, the duty to register under the Code of Obligations does not apply in the same way; the calculator shows “optional” for them. They may still register, for instance to protect a business name.</p>
<h2>Liability</h2>
<p>As in Germany, the owner of a sole proprietorship is liable with all their assets. To avoid this, form a GmbH; its cost is shown by ${H.a('schweizer-gmbh-gruenden', 'the Swiss GmbH calculator')}.</p>`,
    faqs: (H) => [
      { q: 'Must the business name include my name?', a: 'Yes. Under the Code of Obligations, the business name of a sole proprietorship must contain the owner’s surname, with or without first name. Additions describing the activity or invented terms are allowed as long as they are not misleading. Suffixes such as “AG” or “GmbH” are forbidden for a sole proprietorship.' },
      { q: 'What happens when I exceed the register threshold?', a: 'You then file the business with your canton’s commercial register office after the financial year in which you reached the threshold has closed. Registration brings bookkeeping duties under the Code of Obligations. The office can make an omitted entry of its own motion and impose a fine.' },
      { q: 'When do I start accounting for VAT?', a: 'As soon as it is foreseeable that turnover will reach the threshold within the next twelve months, register with the Federal Tax Administration. For a new business you estimate the first year’s turnover. Below the threshold you can opt in voluntarily, for instance to reclaim input tax on investments.' },
      { q: 'Who decides whether I am self-employed?', a: 'The AHV compensation office, not the tax office or the commercial register. It checks whether you work on your own account and at your own risk, have several clients and use your own resources. Anyone working for a single client is quickly treated as employed.' },
    ],
  },
});
