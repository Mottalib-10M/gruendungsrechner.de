import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const G = (H: Helpers) => H.M.DE.gewerbe;

export default defineGuide({
  id: 'gewerbe-anmelden',
  group: 'gewerbe',
  order: 1,
  mini: 'anzeigepflicht',
  tool: 'mini',
  miniHref: 'kosten-gewerbeanmeldung',
  related: ['kosten-gewerbeanmeldung', 'kleingewerbe-anmelden', 'gewerbeschein-beantragen', 'freiberufler-anmelden', 'selbststaendig-machen'],
  sources: ['gewo14', 'gewo146', 'ao138', 'sgb7', 'ihkg2', 'estg18'],
  de: {
    slug: 'gewerbe-anmelden',
    nav: 'Gewerbe anmelden',
    card: 'Müssen Sie ein Gewerbe anmelden? Die Antwort für Ihre Tätigkeit, mit Frist und Folgen.',
    title: 'Gewerbe anmelden 2026: Pflicht, Frist und Ablauf prüfen',
    description: 'Gewerbe anmelden 2026: prüfen Sie, ob Ihre Tätigkeit anzeigepflichtig ist, wann die Anzeige fällig ist und wer danach automatisch informiert wird. Kostenlos.',
    h1: 'Gewerbe anmelden: müssen Sie es überhaupt?',
    intro: 'Wählen Sie Ihre Tätigkeit: der Rechner sagt, ob die Gewerbeordnung eine Anzeige verlangt, und was nach der Anmeldung von selbst passiert.',
    resume: (H) => `Wer ein stehendes Gewerbe beginnt, muss das nach § 14 der Gewerbeordnung gleichzeitig der Gemeinde anzeigen. Gleichzeitig heißt: am Tag des Beginns, nicht Wochen später. Gewerbe ist jede erlaubte, selbstständige, auf Gewinn gerichtete und auf Dauer angelegte Tätigkeit, mit drei großen Ausnahmen: freie Berufe, Land- und Forstwirtschaft und die Verwaltung eigenen Vermögens, etwa das Vermieten einer Wohnung. Wer Waren verkauft, Dienstleistungen anbietet, ein Handwerk ausübt oder online handelt, meldet also an. Wer gar nicht anmeldet, begeht eine Ordnungswidrigkeit; die Geldbuße kann bis zu ${H.eur(G(H).bussgeldMax)} betragen. Die Anmeldung selbst ist eine Formalität: das Gewerbeamt prüft bei den meisten Tätigkeiten nichts, es nimmt die Anzeige entgegen und stellt eine Bescheinigung aus. Danach informiert die Gemeinde von sich aus das Finanzamt, die Industrie- und Handelskammer oder die Handwerkskammer und die Berufsgenossenschaft. Sie selbst müssen danach nur noch den steuerlichen Fragebogen ausfüllen.`,
    body: (H) => `<h2>Was als Gewerbe zählt</h2>
<p>Die Gewerbeordnung definiert das Gewerbe nicht selbst; die Gerichte haben vier Merkmale herausgearbeitet: selbstständig, auf Gewinn gerichtet, auf Dauer angelegt und erlaubt. Wer gelegentlich ein privates Fahrrad verkauft, betreibt kein Gewerbe. Wer regelmäßig gebrauchte Räder kauft und weiterverkauft, schon. Auf die Höhe des Umsatzes kommt es nicht an: auch ein kleiner Nebenverdienst ist ein Gewerbe, wenn er planmäßig betrieben wird.</p>
<h2>Wer nicht anmeldet</h2>
<p>Freie Berufe im Sinne von ${H.src('estg18', '§ 18 EStG')} melden kein Gewerbe an: Ärztinnen, Anwälte, Ingenieure, Journalistinnen, Künstler, Lehrerinnen und ähnliche Berufe. Sie wenden sich direkt an das Finanzamt, wie die Seite ${H.a('freiberufler-anmelden', 'Freiberufler anmelden')} zeigt. Auch wer nur eigenes Vermögen verwaltet, also Wohnungen vermietet oder Wertpapiere hält, ist kein Gewerbetreibender, solange der Umfang nicht den eines Unternehmens erreicht.</p>
<h2>Was nach der Anzeige automatisch geschieht</h2>
<p>Die Gemeinde leitet die Daten nach ${H.src('gewo14', '§ 14 GewO')} an andere Behörden weiter. Das Finanzamt erfährt von der Gründung über ${H.src('ao138', '§ 138 AO')}; es schickt Ihnen keinen Brief, sondern erwartet binnen eines Monats den elektronischen Fragebogen zur steuerlichen Erfassung. Die IHK oder die Handwerkskammer schreibt Ihnen, weil Sie nach ${H.src('ihkg2', '§ 2 IHKG')} kraft Gesetzes Mitglied werden. Die Berufsgenossenschaft erhält die Meldung ebenfalls; damit ist Ihre eigene Meldepflicht nach ${H.src('sgb7', '§ 192 SGB VII')} erfüllt.</p>
<h2>Was es kostet</h2>
<p>Die Gebühr legt jedes Land oder jede Stadt selbst fest. Die Spanne für sechs Städte, deren Gebührenseiten wir gelesen haben, zeigt der ${H.a('kosten-gewerbeanmeldung', 'Rechner für die Kosten der Gewerbeanmeldung')}. Brauchen Sie eine Erlaubnis, etwa als Makler oder im Bewachungsgewerbe, kommt die Seite ${H.a('gewerbeschein-beantragen', 'Gewerbeschein und Erlaubnis')} dazu.</p>`,
    faqs: (H) => [
      { q: 'Darf ich schon arbeiten, bevor die Bescheinigung da ist?', a: 'Ja. Die Gewerbeanzeige ist für die meisten Tätigkeiten keine Erlaubnis, sondern eine Mitteilung. Sie zeigen den Beginn gleichzeitig an, und damit dürfen Sie loslegen. Anders ist es nur bei erlaubnispflichtigen Gewerben wie Maklern, Versicherungsvermittlern oder Bewachung: dort brauchen Sie die Erlaubnis vor dem ersten Auftrag.' },
      { q: 'Ich verkaufe nur ab und zu über eine Plattform. Ist das ein Gewerbe?', a: 'Es kommt auf die Regelmäßigkeit und die Absicht an. Wer eigene, gebrauchte Sachen loswird, betreibt kein Gewerbe. Wer gezielt Ware einkauft, um sie weiterzuverkaufen, oder selbst hergestellte Produkte laufend anbietet, schon. Die Plattformen melden Verkäufer mit vielen Verkäufen ohnehin an das Bundeszentralamt für Steuern.' },
      { q: 'Wer muss bei einer GmbH die Anzeige erstatten?', a: 'Bei einer GmbH oder UG ist die Gesellschaft selbst Gewerbetreibende. Die Anzeige erstattet die Geschäftsführung, in der Regel nach der Eintragung ins Handelsregister. Das Gewerbeamt verlangt dann einen Registerauszug und die Daten jedes Geschäftsführers. In vielen Städten ist die Gebühr für juristische Personen höher.' },
      { q: 'Was passiert, wenn ich die Anmeldung vergessen habe?', a: `Holen Sie die Anzeige sofort nach. Das Versäumnis ist eine Ordnungswidrigkeit nach § 146 GewO, die Geldbuße kann bis zu ${H.eur(G(H).bussgeldMax)} betragen. Viele Ämter verzichten bei einer freiwilligen Nachmeldung auf ein Bußgeld; ein Anspruch darauf besteht nicht. Steuerlich zählt ohnehin der tatsächliche Beginn, nicht das Datum der Anzeige.` },
    ],
  },
  en: {
    slug: 'register-a-trade',
    nav: 'Register a trade',
    card: 'Do you have to register a trade? The answer for your activity, with deadline and what follows.',
    title: 'Trade registration in Germany 2026: who must register',
    description: 'Gewerbeanmeldung in English: check whether your activity must be registered as a trade, when the notice is due and which offices are informed after it. Free.',
    h1: 'Trade registration in Germany: do you actually have to?',
    intro: 'Trade registration in Germany, the Gewerbeanmeldung, is required for most commercial activity. Choose your activity: the calculator tells you whether the Trade Regulation Act requires a notice and what happens automatically afterwards.',
    resume: (H) => `Anyone starting a permanent trade in Germany must notify the municipality at the same time, under section 14 of the Trade Regulation Act (GewO). At the same time means on the day you start, not weeks later. A trade is any lawful, independent activity aimed at profit and carried on for some time, with three big exceptions: the liberal professions, agriculture and forestry, and managing your own assets, such as letting a flat. If you sell goods, offer services, work in a craft or trade online, you register. Failing to register is an administrative offence, with a fine of up to ${H.eur(G(H).bussgeldMax)}. The registration itself is a formality: for most activities the trade office checks nothing, it accepts the notice and issues a certificate. The municipality then informs the tax office, the chamber of commerce or crafts and the statutory accident insurer on its own. All you still have to do is fill in the tax registration questionnaire.`,
    body: (H) => `<h2>Trade registration in Germany: what counts as a trade</h2>
<p>The act does not define a trade itself; the courts have settled on four features: independent, aimed at profit, intended to last and lawful. Selling your own old bicycle now and then is not a trade. Regularly buying used bikes to resell them is. Turnover does not matter: a small side income is a trade if it is run in a planned way.</p>
<h2>Who does not register</h2>
<p>Liberal professions within ${H.src('estg18', 's. 18 EStG')} do not register a trade: doctors, lawyers, engineers, journalists, artists, teachers and similar professions. They go straight to the tax office, as shown on ${H.a('freiberufler-anmelden', 'registering as a freelancer')}. Nor does anyone who only manages their own assets, such as letting flats or holding securities, as long as it does not reach the scale of a business.</p>
<h2>What happens automatically after the notice</h2>
<p>The municipality passes the data on to other authorities under ${H.src('gewo14', 's. 14 GewO')}. The tax office learns of the start via ${H.src('ao138', 's. 138 AO')}; it does not write to you but expects the electronic tax questionnaire within a month. The chamber of commerce or crafts writes to you, because under ${H.src('ihkg2', 's. 2 IHKG')} you become a member by law. The accident insurer is informed too, which fulfils your own duty to report under ${H.src('sgb7', 's. 192 SGB VII')}.</p>
<h2>What it costs</h2>
<p>Each state or city sets its own fee. The range for the six cities whose fee pages we have read is on the ${H.a('kosten-gewerbeanmeldung', 'trade registration cost calculator')}. If you need a licence, for example as a broker or in security services, see ${H.a('gewerbeschein-beantragen', 'trade licences and permits')}.</p>`,
    faqs: (H) => [
      { q: 'May I start working before the certificate arrives?', a: 'Yes. For most activities the trade notice is not a permit but a notification. You file it when you start, and you may begin work. Only licensed trades such as estate brokers, insurance intermediaries or security firms differ: there you need the licence before taking the first job.' },
      { q: 'I only sell now and then on a platform. Is that a trade?', a: 'It depends on regularity and intent. Getting rid of your own used belongings is not a trade. Buying goods on purpose to resell them, or continuously offering things you make yourself, is. Platforms report sellers with many sales to the Federal Central Tax Office in any case.' },
      { q: 'Who files the notice for a GmbH?', a: 'For a GmbH or UG the company itself is the trader. The management files the notice, usually after the company is entered in the commercial register. The trade office then asks for a register extract and the details of each managing director. In many cities the fee for a legal person is higher.' },
      { q: 'What happens if I forgot to register?', a: `File the notice straight away. The omission is an administrative offence under the Trade Regulation Act, with a fine of up to ${H.eur(G(H).bussgeldMax)}. Many offices waive the fine when you report late of your own accord, but there is no right to that. For tax purposes the actual start date counts anyway, not the date of the notice.` },
    ],
  },
});
