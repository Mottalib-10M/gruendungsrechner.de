/**
 * Hauptseite (Pillar-Seite) « Gründungsrechner »: Text rund um den Gründungs-Wegweiser.
 * Alle Beträge kommen aus params oder werden mit dem Motor gerechnet (H.M); keine Zahl von Hand.
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';

const EX = (H: Helpers) => H.M.P.exemple.valeurs;
const D = (H: Helpers) => H.M.DE;
const ug = (H: Helpers) => H.M.gruendungKapGes({ kapital: EX(H).kapitalUG, gesellschafter: 1, muster: true });
const gmbhM = (H: Helpers) => H.M.gruendungKapGes({ kapital: EX(H).kapitalGmbH, gesellschafter: 1, muster: true });
const gmbhS = (H: Helpers) => H.M.gruendungKapGes({ kapital: EX(H).kapitalGmbH, gesellschafter: 2, muster: false });
const ek = (H: Helpers) => H.M.eintragungEk();
const egbr = (H: Helpers) => H.M.eintragungPersGes(2);
const at = (H: Helpers) => H.M.atGmbh({ neufoeg: true, elektronisch: true });
const ch = (H: Helpers) => H.M.chGruendung('gmbh', EX(H).kapitalCH, 'zh');
const start = (H: Helpers) => H.M.isoAus(EX(H).startJahr, EX(H).startMonat, 1);

function kostenTabelle(H: Helpers) {
  const de = H.lang === 'de';
  const rows: Array<[string, string, string]> = [
    [de ? 'Einzelunternehmen, Kleingewerbe (Köln)' : 'Sole trader, small trade (Cologne)', de ? 'Gewerbeamt' : 'Trade office', H.spanne(H.M.anmeldeGebuehr('koeln', 'person'))],
    [de ? 'Freier Beruf' : 'Liberal profession', de ? 'keine Behörde mit Gebühr' : 'no authority charging a fee', H.eur(0)],
    [de ? 'Eingetragener Kaufmann (e.K.)' : 'Registered merchant (e.K.)', de ? 'Notar und Register' : 'Notary and register', H.eur(ek(H).gesamt, 2)],
    [de ? 'GbR, eingetragen als eGbR (zwei Gesellschafter)' : 'GbR registered as eGbR (two partners)', de ? 'Notar und Register' : 'Notary and register', H.eur(egbr(H).gesamt, 2)],
    [de ? `UG, Musterprotokoll, ${H.eur(EX(H).kapitalUG)}` : `UG, model protocol, ${H.eur(EX(H).kapitalUG)}`, de ? 'Notar und Register' : 'Notary and register', H.eur(ug(H).gesamt, 2)],
    [de ? `GmbH, Musterprotokoll, ${H.eur(EX(H).kapitalGmbH)}` : `GmbH, model protocol, ${H.eur(EX(H).kapitalGmbH)}`, de ? 'Notar und Register' : 'Notary and register', H.eur(gmbhM(H).gesamt, 2)],
    [de ? 'GmbH, eigene Satzung, zwei Gesellschafter' : 'GmbH, custom articles, two shareholders', de ? 'Notar und Register' : 'Notary and register', H.eur(gmbhS(H).gesamt, 2)],
    [de ? 'GmbH in Österreich, NeuFöG, elektronisch' : 'GmbH in Austria, NeuFöG, electronic', de ? 'Firmenbuch (ohne Notar)' : 'Company register (no notary)', H.eur(at(H).firmenbuch)],
    [de ? `GmbH in der Schweiz, ${H.chf(EX(H).kapitalCH)}, Zürich` : `GmbH in Switzerland, ${H.chf(EX(H).kapitalCH)}, Zurich`, de ? 'Beurkundung und Handelsregister' : 'Deed and commercial register', H.spanne(ch(H).summe, 'chf')],
  ];
  return H.table(de ? ['Rechtsform', 'Wer kassiert', 'Gründungskosten'] : ['Legal form', 'Who charges', 'Formation cost'], rows, de ? 'Gerechnet mit den Rechnern dieser Website aus den gelesenen Gebührentabellen' : 'Computed with this site’s calculators from the fee tables we read', ['l', 'l', 'r']);
}
function laenderTabelle(H: Helpers) {
  const de = H.lang === 'de';
  const e = (l: 'de' | 'at' | 'ch') => H.M.mindestEinzahlung(l, H.M.mindestkapital(l), 1).gesamt;
  return H.table(de ? ['', 'Deutschland', 'Österreich', 'Schweiz'] : ['', 'Germany', 'Austria', 'Switzerland'], [
    [de ? 'Mindestkapital GmbH' : 'GmbH minimum capital', H.eur(H.M.mindestkapital('de')), H.eur(H.M.mindestkapital('at')), H.chf(H.M.mindestkapital('ch'))],
    [de ? 'Vor der Eintragung einzuzahlen' : 'To pay in before registration', H.eur(e('de')), H.eur(e('at')), H.chf(e('ch'))],
    [de ? 'Gründung ohne Kapital' : 'Formation without capital', de ? 'UG ab einem Euro' : 'UG from one euro', de ? 'nein' : 'no', de ? 'nein' : 'no'],
    [de ? 'Notar oder Urkundsperson' : 'Notary', de ? 'immer' : 'always', de ? 'nicht bei § 9a GmbHG' : 'not under § 9a GmbHG', de ? 'immer' : 'always'],
    [de ? 'Sperrfrist bei Auflösung' : 'Blocking period on dissolution', de ? '12 Monate' : '12 months', de ? '3 Monate' : '3 months', de ? '12 Monate (3 mit Bestätigung)' : '12 months (3 with confirmation)'],
  ], de ? 'GmbH mit dem gesetzlichen Mindestkapital, eine Gesellschafterin' : 'GmbH with the statutory minimum capital, one shareholder', ['l', 'l', 'l', 'l']);
}

const de: PageText = {
  slug: '',
  nav: 'Gründungs-Wegweiser',
  card: 'Welche Rechtsform, welche Schritte, welche Kosten: Ihre Gründung in Deutschland, Österreich oder der Schweiz.',
  title: 'Gründungsrechner 2026: Gewerbe, UG, GmbH, Notar, Register',
  description: 'Gründungsrechner 2026: Rechtsform, Schritte und Kosten Ihrer Gründung, von der Gewerbeanmeldung über UG und GmbH bis Österreich und Schweiz, amtlich gerechnet.',
  h1: 'Gründungsrechner: Ihre Gründung Schritt für Schritt',
  intro: 'Beantworten Sie vier oder fünf Fragen: der Wegweiser nennt die passende Rechtsform, die Stellen, bei denen Sie sich melden, und was die Gründung kostet.',
  resume: (H) => `Eine Gründung besteht aus wenigen Entscheidungen und einer Reihe von Meldungen, und jede davon hat eine Frist und oft eine Gebühr. Zuerst klären Sie, ob Sie ein Gewerbe betreiben oder einen freien Beruf ausüben, dann wählen Sie die Rechtsform. Ein Einzelunternehmen kostet nur die Gewerbeanmeldung, in Köln etwa ${H.spanne(H.M.anmeldeGebuehr('koeln', 'person'))}. Eine UG mit Musterprotokoll kostet bei Notar und Register ${H.eur(ug(H).gesamt, 2)}, eine GmbH mit dem Mindestkapital von ${H.eur(D(H).gmbh.stammkapitalMin)} ab ${H.eur(gmbhM(H).gesamt, 2)}. Die Beträge auf dieser Website stammen nicht aus Schätzungen oder Umfragen, sondern aus den Gebührentabellen selbst: dem Gerichts- und Notarkostengesetz, der Handelsregistergebührenverordnung, den Gebührenseiten der Städte und der Kammern, dem österreichischen Gerichtsgebührengesetz und den Schweizer Tarifen. Wo wir eine Quelle nicht lesen konnten, zeigen wir keinen Betrag. Jeder Rechner nennt seine Rechtsgrundlage, und alle Werte gelten für 2026 und, soweit veröffentlicht, für 2027.`,
  body: (H) => `<h2>Die Gründung in fünf Schritten</h2>
<ol>
<li><strong>Tätigkeit einordnen.</strong> Gewerbe oder freier Beruf? Davon hängt ab, ob Sie zum Gewerbeamt gehen und Mitglied der IHK werden. ${H.a('gewerbe-anmelden', 'Der Gewerbe-Test')} und ${H.a('freiberufler-anmelden', 'der Freiberufler-Rechner')} klären das.</li>
<li><strong>Erlaubnis prüfen.</strong> Makler, Versicherungsvermittler, Bewachung und zulassungspflichtige Handwerke brauchen vor dem Start eine Erlaubnis oder einen Eintrag; ${H.a('gewerbeschein-beantragen', 'die Seite zum Gewerbeschein')} zeigt welche.</li>
<li><strong>Rechtsform wählen.</strong> Allein oder zu mehreren, mit oder ohne Haftungsbeschränkung, mit wie viel Geld: ${H.a('firma-gruenden', 'der Rechtsform-Rechner')} nennt die passende Form.</li>
<li><strong>Gründen und eintragen.</strong> Notar, Einzahlung des Kapitals, Handelsregister bei UG, GmbH und e.K.; nur die Gewerbeanmeldung beim Einzelunternehmen.</li>
<li><strong>Melden.</strong> Gewerbeamt am ersten Tag, Berufsgenossenschaft binnen ${D(H).gewerbe.berufsgenossenschaftTage} Tagen, Fragebogen ans Finanzamt binnen ${D(H).gewerbe.fragebogenMonate} Monat, Krankenkasse sofort. ${H.a('selbststaendig-machen', 'Der Fahrplan')} setzt die Daten.</li>
</ol>
<h2>Was die Gründung kostet</h2>
<p>Die Tabelle fasst die typischen Fälle zusammen. Alle Beträge sind mit den Rechnern dieser Website aus den Gebührentabellen gerechnet; die Rechner der einzelnen Seiten zeigen jeden Posten.</p>
${kostenTabelle(H)}
<p>Auffällig ist der niedrige Betrag der UG. Er folgt aus einer Ausnahme im Gesetz: beim Musterprotokoll gilt der Mindestwert von ${H.eur(D(H).notar.wertGesellschaftsvertragMin)} nicht, den das Gerichts- und Notarkostengesetz sonst für Gesellschaftsverträge vorschreibt (${H.src('gnotkg107', '§ 107 Abs. 1 GNotKG')}). Der Notar rechnet mit dem echten Stammkapital, und bei kleinem Kapital greifen die Mindestgebühren. Die Gebühr des Registergerichts ist dagegen für UG und GmbH gleich (${H.src('hreggebv', 'HRegGebV')}). Ausführlich: ${H.a('ug-gruendung-kosten', 'UG-Gründung: Kosten')} und ${H.a('gmbh-gruendung-kosten', 'GmbH-Gründung: Kosten')}.</p>
<h2>Deutschland, Österreich, Schweiz im Vergleich</h2>
${laenderTabelle(H)}
<p>Die drei Länder haben die GmbH gemeinsam, aber nicht die Regeln. Deutschland erlaubt mit der UG eine Gründung fast ohne Kapital. Österreich hat das Mindestkapital 2024 gesenkt und kennt eine vereinfachte Gründung ohne Notariatsakt für Ein-Personen-Gesellschaften; mit dem Neugründungs-Förderungsgesetz entfällt die Eintragungsgebühr, und es bleiben ${H.eur(at(H).firmenbuch)}. Die Schweiz verlangt die volle Einzahlung auf ein Sperrkonto und überlässt die Notarkosten den Kantonen. Schweizer Beträge zeigt diese Website in Franken, die übrigen in Euro. Mehr: ${H.a('gmbh-gruenden-oesterreich', 'GmbH in Österreich')}, ${H.a('schweizer-gmbh-gruenden', 'GmbH oder AG in der Schweiz')}, ${H.a('stammkapital-gmbh', 'Stammkapital im Vergleich')}.</p>
<h2>Fristen nach dem Start</h2>
<p>Wer am ${H.date(start(H))} beginnt, meldet das Gewerbe am selben Tag an, die Berufsgenossenschaft bis zum ${H.date(H.M.plusTage(start(H), D(H).gewerbe.berufsgenossenschaftTage))} und gibt den Fragebogen zur steuerlichen Erfassung bis zum ${H.date(H.M.fristEnde(start(H), D(H).gewerbe.fragebogenMonate))} ab (${H.src('ao138', '§ 138 AO')}). Die Gemeinde informiert Finanzamt, Kammer und Berufsgenossenschaft von sich aus (${H.src('gewo14', '§ 14 GewO')}); die Krankenkasse informieren Sie selbst, weil sich Ihr Status ändern kann. Ob die Selbstständigkeit neben einem Job Hauptberuf wird, prüft ${H.a('nebenberuflich-selbststaendig', 'der Rechner zur Hauptberuflichkeit')}.</p>
<h2>Gewerbeanmeldung: Gebühren der Städte</h2>
${H.table(['Stadt', 'Einzelperson', 'GmbH oder UG'], H.M.STAEDTE.map((s) => [H.M.stadt(s).name, H.spanne(H.M.anmeldeGebuehr(s, 'person')), H.spanne(H.M.anmeldeGebuehr(s, 'jp'))]), `Gebührenseiten der Städte, gelesen am ${H.date(H.P.retrieved_at)}`, ['l', 'r', 'r'])}
<p>Für Frankfurt am Main, Hannover, Dresden und Düsseldorf haben wir die Gebührenseite nicht lesen können; diese Städte zeigen wir deshalb nicht. Für Hamburg nennt die Stadt keinen Betrag für Einzelunternehmen. ${H.a('kosten-gewerbeanmeldung', 'Der Gebührenrechner')} zeigt die Werte nach Rechtsform und Zahl der Gesellschafter.</p>
<h2>Nach der Gründung</h2>
<p>Die IHK erhebt einen Beitrag, von dem kleine Betriebe und Gründer in den ersten Jahren befreit sind: wer nicht im Handelsregister steht und höchstens ${H.eur(D(H).ihk.freiNichtHR)} Gewinn erzielt, zahlt nichts (${H.src('ihkg3', '§ 3 Abs. 3 IHKG')}); ${H.a('nebengewerbe-anmelden', 'der IHK-Rechner')} rechnet den Rest. Eine UG legt jedes Jahr ein Viertel ihres Überschusses zurück, bis sie GmbH werden kann (${H.a('ug-gruenden', 'Rücklagenrechner')}). Jede Änderung im Handelsregister kostet Notar und Gericht, ${H.a('handelsregistereintrag', 'der Registerrechner')} zeigt wie viel. Wer mehrere Gesellschaften hält, prüft ${H.a('holding-gruenden', 'die Holding')}. Und wer aufhört, meldet ${H.a('gewerbe-abmelden', 'das Gewerbe ab')} oder löst ${H.a('gmbh-aufloesen', 'die GmbH auf')}, mit Sperrjahr.</p>
<h2>Die Rechtsformen im Überblick</h2>
${H.table(['Rechtsform', 'Haftung', 'Kapital', 'Register', 'Geeignet für'], [
  ['Einzelunternehmen', 'privat, unbeschränkt', 'keins', 'nein (Kleingewerbe)', 'den Start allein mit wenig Risiko'],
  ['e.K.', 'privat, unbeschränkt', 'keins', 'Handelsregister', 'Kaufleute mit größerem Betrieb'],
  ['GbR', 'alle Gesellschafter, unbeschränkt', 'keins', 'freiwillig (eGbR)', 'Teams, Praxen, Projekte'],
  ['UG (haftungsbeschränkt)', 'Gesellschaftsvermögen', `ab ${H.eur(D(H).gmbh.anteilMin)}`, 'Handelsregister', 'Gründung mit wenig Geld'],
  ['GmbH', 'Gesellschaftsvermögen', H.eur(D(H).gmbh.stammkapitalMin), 'Handelsregister', 'Betriebe mit Risiko oder Partnern'],
], 'Deutsches Recht', ['l', 'l', 'l', 'l', 'l'])}
<p>Die Wahl ist selten endgültig. Viele starten als Einzelunternehmen und gründen eine GmbH, sobald Umsatz, Haftungsrisiko oder Partner es verlangen. Der Wechsel kostet aber eine neue Gründung, eine Abmeldung und eine neue Gewerbeanmeldung. Wer von Anfang an mit Partnern oder größerem Risiko arbeitet, spart sich diesen Umweg. Ob eine eingetragene GbR nötig ist, etwa für den Kauf einer Immobilie, zeigt ${H.a('gbr-gruenden', 'die Seite zur GbR')}; ob Ihr Betrieb schon kaufmännisch ist, ${H.a('kleingewerbe-anmelden', 'der Kaufmann-Test')}.</p>
<h2>Häufige Fehler bei der Gründung</h2>
<p><strong>Zu spät anmelden.</strong> Die Gewerbeanzeige ist am ersten Tag fällig, nicht nach dem ersten Monat. Wer erst Wochen später anmeldet, begeht eine Ordnungswidrigkeit, und das Finanzamt rechnet trotzdem ab dem tatsächlichen Beginn.</p>
<p><strong>Den Fragebogen vergessen.</strong> Die Gewerbeanmeldung ersetzt ihn nicht. Ohne Fragebogen keine Steuernummer, und ohne Steuernummer bleiben Rechnungen unvollständig.</p>
<p><strong>Das Stammkapital falsch einzahlen.</strong> Das Geld muss auf ein Konto der Gesellschaft, nicht auf das private Konto des Geschäftsführers, und es darf nicht sofort an die Gesellschafter zurückfließen. Sonst gilt die Einlage als nicht geleistet, und die Gesellschafter schulden sie noch einmal.</p>
<p><strong>Die Rücklage der UG übersehen.</strong> Eine UG darf nicht ihren ganzen Gewinn ausschütten. Ein Viertel ist gesetzlich gebunden, bis das Mindestkapital erreicht ist.</p>
<p><strong>Die Erlaubnis vergessen.</strong> Wer als Makler oder Versicherungsvermittler ohne Erlaubnis arbeitet, riskiert Bußgeld, Untersagung und den Verlust seiner Provision.</p>
<h2>Was diese Website nicht rechnet</h2>
<p>Einkommensteuer, Gewerbesteuer und Sozialversicherung im laufenden Betrieb sind nicht Thema dieser Website; hier geht es um die Gründung, ihre Schritte, Fristen und Gebühren. Ebenso fehlen Honorare, die nicht gesetzlich festgelegt sind: Beratung, Gründungsdienste, Bankgebühren, das Honorar österreichischer Notare und Gebühren für Erlaubnisse, die jede Behörde nach Aufwand festsetzt. Wo ein solcher Betrag fehlt, sagt der Rechner es ausdrücklich, statt eine Zahl zu erfinden.</p>
<h2>Die Schritte in Österreich und der Schweiz</h2>
<p><strong>Österreich.</strong> Ein Einzelunternehmen beginnt mit der Gewerbeanmeldung, die gebührenfrei ist und meist online über das Gewerbeinformationssystem erfolgt. Wer neu gründet, lässt sich von der Wirtschaftskammer das NeuFöG-Formular bestätigen; damit entfallen bestimmte Gebühren und Abgaben der Gründung. Eine GmbH oder FlexCo wird mit Notariatsakt gegründet, bei einer einzigen Gesellschafterin, die zugleich Geschäftsführerin ist, auch vereinfacht über die Bank. Danach folgen die Einzahlung des Stammkapitals, die Anmeldung zum Firmenbuch und die Gewerbeanmeldung der Gesellschaft. Eine GesbR entsteht formlos und kommt nicht ins Firmenbuch; wer als Personengesellschaft eingetragen werden will, gründet eine OG oder KG (${H.a('gesbr-gruenden', 'Kosten im Firmenbuch')}).</p>
<p><strong>Schweiz.</strong> Eine Einzelfirma entsteht mit der Aufnahme der Tätigkeit; die Ausgleichskasse anerkennt die Selbständigkeit, und ab einem bestimmten Umsatz folgen Handelsregister und Mehrwertsteuer (${H.a('einzelfirma-gruenden-schweiz', 'Schwellen in Franken')}). Eine GmbH oder AG braucht Statuten, ein Sperrkonto bei einer Bank, die öffentliche Beurkundung und die Eintragung im Handelsregister des Sitzkantons. Die Publikation im Handelsamtsblatt ist in der Registergebühr enthalten. Die Beurkundung kann in jedem Kanton stattfinden, die Tarife unterscheiden sich deutlich.</p>
<p>In beiden Ländern gelten eigene Steuer- und Sozialversicherungsregeln, die diese Website nur dort nennt, wo sie die Gründung selbst betreffen, etwa die Mindestkörperschaftsteuer in Österreich. Wer grenzüberschreitend gründet, etwa mit Wohnsitz in Deutschland und Gesellschaft in der Schweiz, sollte die Besteuerung vorher mit einer Beraterin klären, die beide Rechtsordnungen kennt. Die Gründungskosten selbst rechnen unsere Rechner für jedes der drei Länder getrennt aus, jeweils in der Landeswährung und mit dem Tarif, den wir dafür gelesen haben.</p>
<h2>Warum Sie unseren Zahlen trauen können</h2>
<p>Wir verkaufen keine Gründung, keine Kontoeröffnung und keine Beratung, und wir erhalten keine Provision von Notaren, Banken oder Gründungsdiensten. Jeder Betrag auf dieser Website wird aus einer einzigen Datei mit Parametern berechnet, in der jeder Wert mit seiner Fundstelle steht: Gesetz, Verordnung, Tarif oder Gebührenseite einer Stadt oder Kammer. Die Notargebühren rechnen wir mit der Formel der Tabelle B des Gerichts- und Notarkostengesetzes, nicht mit einer Schätzung; die Testfälle sind von Hand nachgerechnet. Werte, die wir nur aus einer Zusammenfassung kennen, kennzeichnen wir; Werte, die wir nicht lesen konnten, lassen wir weg. Für 2027 übernehmen wir nur Beträge, die beschlossen und veröffentlicht sind. ${H.a('method', 'Unsere Methode')} listet alle Werte und ihre Quellen.</p>
<p>Diese Website ersetzt keine Rechts- oder Steuerberatung. Sie rechnet die gesetzlichen Gebühren und Fristen aus, damit Sie vor dem Notartermin wissen, was auf Sie zukommt, und Angebote von Gründungsdiensten vergleichen können.</p>`,
  faqs: (H) => [
    { q: 'Was ist die günstigste Art zu gründen?', a: `Das Einzelunternehmen als Kleingewerbe oder der freie Beruf: keine Notarkosten, kein Kapital, nur die Gewerbeanmeldung oder gar keine Gebühr. Der Preis ist die unbeschränkte Haftung mit dem Privatvermögen. Die günstigste Form mit beschränkter Haftung ist die UG mit Musterprotokoll, mit ${H.eur(ug(H).gesamt, 2)} bei Notar und Register.` },
    { q: 'Wie lange dauert eine Gründung?', a: 'Ein Einzelunternehmen ist mit der Gewerbeanmeldung am selben Tag gegründet. Eine UG oder GmbH braucht den Notartermin, die Einzahlung des Kapitals und die Eintragung ins Handelsregister; das dauert meist zwei bis vier Wochen. In der Schweiz kommt das Sperrkonto dazu, in Österreich bei der vereinfachten Gründung die Bank.' },
    { q: 'Brauche ich für die Gründung einen Steuerberater?', a: 'Gesetzlich nicht. Gewerbeanmeldung, Fragebogen und Notartermin können Sie selbst erledigen. Ein Steuerberater lohnt sich, wenn die Rechtsform steuerlich abgewogen werden muss, wenn Sie ein bestehendes Unternehmen einbringen oder wenn Sie Angestellte haben. Diese Website ersetzt keine Beratung, aber sie zeigt Ihnen die gesetzlichen Kosten vorab.' },
    { q: 'Warum zeigen Sie für meine Stadt keine Gebühr?', a: 'Weil wir nur Beträge zeigen, deren Quelle wir gelesen haben. Die Gebühren der Gewerbeanmeldung setzt jedes Land und teils jede Stadt fest. Wir haben die Gebührenseiten von sechs Großstädten gelesen; für andere Städte finden Sie den Betrag auf der Seite „Gewerbeanmeldung“ Ihrer Stadt oder in der Gebührenordnung Ihres Landes.' },
    { q: 'Sind Gründungsdienste im Internet günstiger als der Notar?', a: 'Nein, die Notar- und Registergebühren sind gesetzlich fest und für alle gleich. Gründungsdienste verlangen zusätzlich eine eigene Gebühr für Vorbereitung und Begleitung. Das kann sich lohnen, wenn Sie Zeit sparen wollen. Vergleichen Sie deren Gesamtpreis mit den gesetzlichen Gebühren, die unsere Rechner ausweisen.' },
    { q: 'Gelten die Beträge auch für 2027?', a: `Für Notar, Handelsregister und Gewerbeanmeldung ist bis heute keine Änderung für 2027 veröffentlicht; die Beträge gelten weiter. Die Bezugsgröße der Sozialversicherung für 2027 beträgt ${H.eur(H.M.DE.gkv.bezugsgroesseMonat2027)} im Monat (vom Bundesrat am 20.11.2026 gebilligt, gilt ab 1.1.2027); der Rechner zur Nebenberuflichkeit rechnet damit. Neue Beitragsordnungen der Kammern für 2027 sind noch nicht verkündet. Sobald sie veröffentlicht sind, passen wir die Rechner an und nennen das Datum.` },
    { q: 'Kann ich als Ausländerin in Deutschland gründen?', a: 'Ja. Für die Gründung einer GmbH oder UG gibt es keine Staatsangehörigkeitsvoraussetzung, und auch die Gewerbeanmeldung steht allen offen. Wer nicht aus der EU kommt, braucht aber einen Aufenthaltstitel, der die selbstständige Tätigkeit erlaubt. Das prüft die Ausländerbehörde, nicht das Gewerbeamt oder der Notar.' },
    { q: 'Wer steht hinter dieser Website?', a: 'Die Website wird von Radif Partners herausgegeben, unabhängig von Notaren, Banken und Kammern. Wir sind weder Notar noch Rechtsanwalt und verkaufen keine Gründungsleistung. Die Rechenwege und Quellen stehen auf der Seite Methode; Fehler melden Sie über das Kontaktformular, und wir korrigieren sie mit Datum.' },
  ],
};

const en: PageText = {
  slug: '',
  nav: 'Start-up guide',
  card: 'Which legal form, which steps, which costs: your start-up in Germany, Austria or Switzerland.',
  title: 'Gründungsrechner 2026: start a business in Germany, AT, CH',
  description: 'Gründungsrechner in English: legal form, steps and costs of starting up, from trade registration to UG and GmbH, Austria and Switzerland, from official tables.',
  h1: 'Gründungsrechner: your formation step by step',
  intro: 'The Gründungsrechner covers Germany, Austria and Switzerland. Answer four or five questions: the guide names the right legal form, the offices to report to and what formation costs.',
  resume: (H) => `Starting a business in Germany comes down to a few decisions and a series of reports, each with a deadline and often a fee. First you settle whether you run a trade or practise a liberal profession, then you choose the legal form. A sole trader business costs only the trade registration, ${H.spanne(H.M.anmeldeGebuehr('koeln', 'person'))} in Cologne, for example. A UG with the model protocol costs ${H.eur(ug(H).gesamt, 2)} at the notary and the register, a GmbH with the minimum capital of ${H.eur(D(H).gmbh.stammkapitalMin)} from ${H.eur(gmbhM(H).gesamt, 2)}. The amounts on this site come not from estimates or surveys but from the fee tables themselves: the Court and Notary Fees Act, the commercial register fee ordinance, the fee pages of cities and chambers, the Austrian Court Fees Act and the Swiss tariffs. Where we could not read a source, we show no amount. Every calculator names its legal basis, and all values apply for 2026 and, where published, for 2027.`,
  body: (H) => `<h2>Starting up with the Gründungsrechner in five steps</h2>
<ol>
<li><strong>Classify your activity.</strong> Trade or liberal profession? That decides whether you go to the trade office and join the chamber of commerce. ${H.a('gewerbe-anmelden', 'The trade test')} and ${H.a('freiberufler-anmelden', 'the freelancer calculator')} settle it.</li>
<li><strong>Check for a licence.</strong> Brokers, insurance intermediaries, security firms and licensed crafts need a licence or an entry before starting; ${H.a('gewerbeschein-beantragen', 'the trade licence page')} shows which.</li>
<li><strong>Choose the legal form.</strong> Alone or with others, with or without limited liability, with how much cash: ${H.a('firma-gruenden', 'the legal form calculator')} names the right form.</li>
<li><strong>Form and register.</strong> Notary, paying in capital and the commercial register for a UG, GmbH or e.K.; only the trade registration for a sole trader.</li>
<li><strong>Report.</strong> Trade office on day one, accident insurer within ${D(H).gewerbe.berufsgenossenschaftTage} days, tax questionnaire within ${D(H).gewerbe.fragebogenMonate} month, health insurer straight away. ${H.a('selbststaendig-machen', 'The timeline')} sets the dates.</li>
</ol>
<h2>What formation costs</h2>
<p>The table sums up the typical cases. All amounts are computed with this site’s calculators from the fee tables; the calculators on each page show every item.</p>
${kostenTabelle(H)}
<p>The low figure for the UG stands out. It follows from an exception in the law: with the model protocol, the ${H.eur(D(H).notar.wertGesellschaftsvertragMin)} minimum value that the Court and Notary Fees Act otherwise sets for articles of association does not apply (${H.src('gnotkg107', '§ 107(1) GNotKG')}). The notary works from the real share capital, and with small capital the minimum fees apply. The register court fee, by contrast, is the same for a UG and a GmbH (${H.src('hreggebv', 'HRegGebV')}). In detail: ${H.a('ug-gruendung-kosten', 'UG formation cost')} and ${H.a('gmbh-gruendung-kosten', 'GmbH formation cost')}.</p>
<h2>Germany, Austria and Switzerland compared</h2>
${laenderTabelle(H)}
<p>The three countries share the GmbH but not its rules. Germany allows formation almost without capital through the UG. Austria cut its minimum capital in 2024 and offers simplified formation without a notarial deed for single-member companies; under the New Business Promotion Act the registration fee lapses, leaving ${H.eur(at(H).firmenbuch)}. Switzerland requires full payment into a blocked account and leaves notary fees to the cantons. This site shows Swiss amounts in francs and the others in euros. More: ${H.a('gmbh-gruenden-oesterreich', 'GmbH in Austria')}, ${H.a('schweizer-gmbh-gruenden', 'GmbH or AG in Switzerland')}, ${H.a('stammkapital-gmbh', 'share capital compared')}.</p>
<h2>Deadlines after the start</h2>
<p>If you start on ${H.date(start(H))}, you register the trade the same day, report to the accident insurer by ${H.date(H.M.plusTage(start(H), D(H).gewerbe.berufsgenossenschaftTage))} and file the tax registration questionnaire by ${H.date(H.M.fristEnde(start(H), D(H).gewerbe.fragebogenMonate))} (${H.src('ao138', '§ 138 AO')}). The municipality informs the tax office, the chamber and the accident insurer on its own (${H.src('gewo14', '§ 14 GewO')}); you inform your health insurer yourself, because your status may change. Whether self-employment alongside a job becomes your main occupation is checked by ${H.a('nebenberuflich-selbststaendig', 'the main-occupation calculator')}.</p>
<h2>Trade registration: city fees</h2>
${H.table(['City', 'Individual', 'GmbH or UG'], H.M.STAEDTE.map((s) => [H.M.stadt(s).name, H.spanne(H.M.anmeldeGebuehr(s, 'person')), H.spanne(H.M.anmeldeGebuehr(s, 'jp'))]), `City fee pages, read on ${H.date(H.P.retrieved_at)}`, ['l', 'r', 'r'])}
<p>We could not read the fee pages of Frankfurt am Main, Hanover, Dresden and Düsseldorf, so we do not show those cities. Hamburg gives no amount for sole traders. ${H.a('kosten-gewerbeanmeldung', 'The fee calculator')} shows the values by legal form and number of partners.</p>
<h2>After formation</h2>
<p>The chamber of commerce charges a fee from which small firms and founders are exempt in the early years: if you are not on the commercial register and make no more than ${H.eur(D(H).ihk.freiNichtHR)} profit, you pay nothing (${H.src('ihkg3', '§ 3(3) IHKG')}); ${H.a('nebengewerbe-anmelden', 'the chamber fee calculator')} works out the rest. A UG sets aside a quarter of its surplus every year until it can become a GmbH (${H.a('ug-gruenden', 'reserve calculator')}). Every change in the commercial register costs a notary and the court; ${H.a('handelsregistereintrag', 'the register calculator')} shows how much. Anyone holding several companies can look at ${H.a('holding-gruenden', 'a holding')}. And anyone stopping deregisters ${H.a('gewerbe-abmelden', 'the trade')} or dissolves ${H.a('gmbh-aufloesen', 'the GmbH')}, with a blocking year.</p>
<h2>The legal forms at a glance</h2>
${H.table(['Legal form', 'Liability', 'Capital', 'Register', 'Suited to'], [
  ['Sole trader', 'private, unlimited', 'none', 'no (small trade)', 'starting alone with little risk'],
  ['e.K.', 'private, unlimited', 'none', 'commercial register', 'merchants with a larger business'],
  ['GbR', 'all partners, unlimited', 'none', 'optional (eGbR)', 'teams, practices, projects'],
  ['UG (limited liability)', 'company assets', `from ${H.eur(D(H).gmbh.anteilMin)}`, 'commercial register', 'starting with little cash'],
  ['GmbH', 'company assets', H.eur(D(H).gmbh.stammkapitalMin), 'commercial register', 'businesses with risk or partners'],
], 'German law', ['l', 'l', 'l', 'l', 'l'])}
<p>The choice is rarely final. Many start as sole traders and form a GmbH once turnover, liability risk or partners call for it. The switch costs a new formation, a deregistration and a new trade registration, though. If you work with partners or higher risk from the outset, you avoid that detour. Whether a registered GbR is needed, for instance to buy property, is shown on ${H.a('gbr-gruenden', 'the GbR page')}; whether your business is already commercial, by ${H.a('kleingewerbe-anmelden', 'the merchant test')}.</p>
<h2>Common mistakes when starting up</h2>
<p><strong>Registering too late.</strong> The trade notice is due on day one, not after the first month. Registering weeks later is an administrative offence, and the tax office counts from the actual start anyway.</p>
<p><strong>Forgetting the questionnaire.</strong> The trade registration does not replace it. No questionnaire, no tax number; no tax number, incomplete invoices.</p>
<p><strong>Paying in share capital wrongly.</strong> The money must go to a company account, not the director’s private account, and must not flow straight back to the shareholders. Otherwise the contribution counts as not made, and the shareholders owe it again.</p>
<p><strong>Overlooking the UG reserve.</strong> A UG may not distribute all its profit. A quarter is tied by law until minimum capital is reached.</p>
<p><strong>Forgetting the licence.</strong> Working as a broker or insurance intermediary without a licence risks fines, prohibition and losing your commission.</p>
<h2>What this site does not calculate</h2>
<p>Income tax, trade tax and social insurance during ongoing business are not the subject of this site; it is about formation, its steps, deadlines and fees. Fees not fixed by law are also missing: advice, formation services, bank charges, Austrian notaries’ fees and licence fees that each authority sets by effort. Where such an amount is missing, the calculator says so explicitly instead of inventing a figure.</p>
<h2>The steps in Austria and Switzerland</h2>
<p><strong>Austria.</strong> A sole trader starts with the trade registration, which is free and usually done online through the trade information system. New founders have the economic chamber confirm the NeuFöG form, which waives certain formation fees and charges. A GmbH or FlexCo is formed by notarial deed, or through the simplified route via the bank when a single shareholder is also the managing director. Then come the capital payment, the filing with the company register and the company’s trade registration. A GesbR arises informally and is not registered; partnerships that want to be registered form an OG or KG (${H.a('gesbr-gruenden', 'company register costs')}).</p>
<p><strong>Switzerland.</strong> A sole proprietorship arises when trading starts; the compensation office recognises self-employment, and above a certain turnover the register and VAT follow (${H.a('einzelfirma-gruenden-schweiz', 'thresholds in francs')}). A GmbH or AG needs articles, a blocked bank account, a public deed and entry in the register of the canton of its seat. Publication in the commercial gazette is included in the register fee. The deed can be recorded in any canton, and tariffs differ markedly.</p>
<h2>Why you can trust our figures</h2>
<p>We sell no formation package, no bank account and no advice, and we receive no commission from notaries, banks or formation services. Every amount on this site is computed from a single parameter file in which each value carries its source: statute, ordinance, tariff or the fee page of a city or chamber. We compute notary fees with the Table B formula of the Court and Notary Fees Act, not an estimate; the test cases are checked by hand. Values we only know from a summary are marked; values we could not read are left out. For 2027 we use only amounts that have been adopted and published. ${H.a('method', 'Our method')} lists every value and its source.</p>
<p>This site does not replace legal or tax advice. It computes the statutory fees and deadlines so that you know what to expect before the notary appointment and can compare offers from formation services.</p>`,
  faqs: (H) => [
    { q: 'What is the cheapest way to start a business?', a: `A sole trader as a small trade, or a liberal profession: no notary costs, no capital, only the trade registration or no fee at all. The price is unlimited liability with your private assets. The cheapest form with limited liability is the UG with the model protocol, at ${H.eur(ug(H).gesamt, 2)} for notary and register.` },
    { q: 'How long does formation take?', a: 'A sole trader business exists the day you register the trade. A UG or GmbH needs the notary appointment, the capital payment and entry in the commercial register, usually two to four weeks. In Switzerland the blocked account adds a step, in Austria the bank for the simplified formation.' },
    { q: 'Do I need a tax adviser to start a business?', a: 'Not by law. You can handle the trade registration, the questionnaire and the notary appointment yourself. A tax adviser pays off when the legal form needs a tax comparison, when you contribute an existing business or when you employ staff. This site does not replace advice, but it shows you the statutory costs up front.' },
    { q: 'Why is there no fee for my city?', a: 'Because we only show amounts whose source we have read. Each state, and sometimes each city, sets the trade registration fee. We read the fee pages of six large cities; for other cities the amount is on your city’s “Gewerbeanmeldung” page or in your state’s fee rules.' },
    { q: 'Are online formation services cheaper than a notary?', a: 'No, notary and register fees are fixed by law and the same for everyone. Formation services charge their own fee on top for preparation and support. That can be worth it if you want to save time. Compare their total price with the statutory fees our calculators show.' },
    { q: 'Do the amounts apply in 2027?', a: `For the notary, the commercial register and trade registration, no change for 2027 has been published so far; the amounts continue to apply. The 2027 social insurance reference value is ${H.eur(H.M.DE.gkv.bezugsgroesseMonat2027)} a month (approved by the Bundesrat on 20 November 2026, applies from 1 January 2027); the part-time calculator uses it. New chamber fee rules for 2027 have not been promulgated yet. Once they are published, we update the calculators and give the date.` },
    { q: 'Can I start a business in Germany as a foreigner?', a: 'Yes. There is no nationality requirement for forming a GmbH or UG, and trade registration is open to everyone. Non-EU nationals, however, need a residence permit that allows self-employment. The immigration office checks that, not the trade office or the notary.' },
    { q: 'Who is behind this site?', a: 'The site is published by Radif Partners, independently of notaries, banks and chambers. We are neither notaries nor lawyers and sell no formation services. The calculations and sources are on the method page; report errors through the contact page and we will correct them with a date.' },
  ],
};

export const HOME: { de: PageText; en: PageText; sources: SourceKey[] } = {
  de, en,
  sources: ['gewo14', 'ao138', 'sgb7', 'gnotkg34', 'gnotkg105', 'gnotkg107', 'gnotkgKV', 'hreggebv', 'gmbhg5', 'gmbhg5a', 'gmbhg7', 'ihkg3', 'atGgg', 'atNeufoeg', 'atGmbhg', 'chOr', 'chGebv'],
};
