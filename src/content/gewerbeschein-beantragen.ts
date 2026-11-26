import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const G = (H: Helpers) => H.M.DE.gewerbe;

export default defineGuide({
  id: 'gewerbeschein-beantragen',
  group: 'gewerbe',
  order: 4,
  mini: 'erlaubnis',
  tool: 'mini',
  miniHref: 'kosten-gewerbeanmeldung',
  related: ['gewerbe-anmelden', 'kosten-gewerbeanmeldung', 'kleingewerbe-anmelden', 'selbststaendig-machen'],
  sources: ['gewo14', 'gewoIndex', 'hwoA', 'jvkostg', 'gwg20'],
  de: {
    slug: 'gewerbeschein-beantragen',
    nav: 'Gewerbeschein und Erlaubnis',
    card: 'Reicht der Gewerbeschein, oder brauchen Sie eine Erlaubnis, die Handwerksrolle oder Nachweise?',
    title: 'Gewerbeschein beantragen 2026: welche Erlaubnis Sie brauchen',
    description: 'Gewerbeschein beantragen 2026: prüfen Sie, ob Ihr Gewerbe eine Erlaubnis, die Handwerksrolle oder ein Führungszeugnis braucht, und was die Nachweise kosten.',
    h1: 'Gewerbeschein: reicht die Anmeldung, oder brauchen Sie mehr?',
    intro: 'Einen Gewerbeschein beantragen Sie mit der Gewerbeanmeldung; manche Branchen brauchen vorher eine Erlaubnis. Wählen Sie Ihre Branche: der Rechner zeigt, ob eine Erlaubnis oder ein Eintrag vor dem Start nötig ist und welche Nachweise das Amt verlangt.',
    resume: (H) => `„Gewerbeschein“ nennt man umgangssprachlich die Bescheinigung, die das Gewerbeamt nach § 15 GewO über Ihre Anzeige ausstellt. Sie ist keine Genehmigung: für die allermeisten Tätigkeiten bekommen Sie sie ohne Prüfung. Anders ist es bei Gewerben, die die Gewerbeordnung unter Erlaubnisvorbehalt stellt. Makler und Bauträger, Versicherungs- und Finanzanlagenvermittler, Darlehensvermittler, das Bewachungsgewerbe, Versteigerer, Pfandleiher und Spielhallen dürfen erst arbeiten, wenn die Erlaubnis erteilt ist. Dafür prüft die Behörde Zuverlässigkeit, Vermögensverhältnisse und teils Sachkunde und eine Berufshaftpflicht. Ein zulassungspflichtiges Handwerk nach Anlage A der Handwerksordnung braucht stattdessen die Eintragung in die Handwerksrolle, meist mit Meisterbrief. Für überwachungsbedürftige Gewerbe nach § 38 GewO prüft das Amt nach der Anzeige. Das Führungszeugnis kostet ${H.eur(G(H).fuehrungszeugnis)}, die Auskunft aus dem Gewerbezentralregister ebenso ${H.eur(G(H).gewerbezentralregister)}; beides beantragen Sie beim Bundesamt für Justiz, auch online mit Ausweis.`,
    body: (H) => `<h2>Gewerbeschein beantragen: drei Stufen der Kontrolle</h2>
${H.table(['Stufe', 'Beispiele', 'Wann Sie starten dürfen'], [
  ['Nur Anzeige', 'Handel, Onlineshop, Beratung, Agentur', 'am Tag der Anzeige'],
  ['Überwachungsbedürftig (§ 38 GewO)', 'Gebrauchtwagenhandel, Detekteien, Schlüsseldienste', 'nach der Anzeige; das Amt prüft danach'],
  ['Erlaubnis (§§ 30 ff. GewO)', 'Makler, Versicherungsvermittler, Bewachung, Pfandleiher', 'erst mit der Erlaubnis'],
], 'Einordnung nach der Gewerbeordnung', ['l', 'l', 'l'])}
<p>Die vollständige Liste der Paragrafen steht im ${H.src('gewoIndex', 'Inhaltsverzeichnis der Gewerbeordnung')}. Für Handwerke gilt die ${H.src('hwoA', 'Anlage A der Handwerksordnung')}: wer dort aufgeführt ist, braucht vor der Gewerbeanmeldung den Eintrag in die Handwerksrolle der Handwerkskammer.</p>
<h2>Was die Nachweise kosten</h2>
<p>Für Erlaubnis und überwachungsbedürftige Gewerbe verlangt das Amt ein Führungszeugnis zur Vorlage bei einer Behörde und eine Auskunft aus dem Gewerbezentralregister. Die Gebühren stehen im ${H.src('jvkostg', 'Justizverwaltungskostengesetz')}: je ${H.eur(G(H).fuehrungszeugnis)}. Die Erlaubnis selbst kostet eine eigene Verwaltungsgebühr, die jedes Land festlegt; wir zeigen sie nicht, weil sie je Behörde und Aufwand schwankt.</p>
<h2>Pflichten nach dem Geldwäschegesetz</h2>
<p>Makler, Güterhändler und einige Finanzvermittler sind zugleich Verpflichtete nach dem Geldwäschegesetz. Für Gesellschaften kommt die Mitteilung an das Transparenzregister nach ${H.src('gwg20', '§ 20 GwG')} hinzu. Das ist unabhängig von der Gewerbeerlaubnis.</p>
<p>Was die einfache Anmeldung in Ihrer Stadt kostet, zeigt ${H.a('kosten-gewerbeanmeldung', 'der Gebührenrechner')}.</p>`,
    faqs: (H) => [
      { q: 'Kann ich die Erlaubnis gleichzeitig mit der Gewerbeanmeldung beantragen?', a: 'Ja, und das ist der übliche Weg. Viele Ämter nehmen Anzeige und Erlaubnisantrag zusammen an. Arbeiten dürfen Sie in den erlaubnispflichtigen Bereichen aber erst, wenn der Bescheid vorliegt. Planen Sie dafür mehrere Wochen ein, weil das Amt Auskünfte bei Bundesamt und Finanzamt einholt.' },
      { q: 'Wie lange ist ein Führungszeugnis für das Gewerbeamt gültig?', a: 'Das Gesetz nennt keine Frist. Die meisten Behörden verlangen, dass das Zeugnis bei Vorlage nicht älter als drei Monate ist. Beantragen Sie es deshalb erst, wenn der Erlaubnisantrag fertig ist. Das Zeugnis geht direkt an die Behörde, nicht an Sie, wenn Sie die Belegart für Behörden wählen.' },
      { q: 'Ich bin Handwerkerin ohne Meisterbrief. Darf ich trotzdem gründen?', a: 'In einem zulassungsfreien oder handwerksähnlichen Gewerbe ja: dafür genügt die Anzeige, die Handwerkskammer trägt Sie in ein Verzeichnis ein. In einem zulassungspflichtigen Handwerk der Anlage A gibt es Ausnahmen, etwa für erfahrene Gesellen nach sechs Jahren Berufspraxis. Darüber entscheidet die Handwerkskammer.' },
      { q: 'Was passiert, wenn ich ohne Erlaubnis arbeite?', a: 'Das ist eine Ordnungswidrigkeit, in schweren Fällen eine Straftat. Das Amt kann den Betrieb untersagen und schließen. Verträge, etwa über eine Maklerprovision, können angreifbar werden. Für Versicherungsvermittler kommt hinzu, dass sie ohne Eintrag ins Vermittlerregister bei der IHK keine Provision verlangen dürfen.' },
    ],
  },
  en: {
    slug: 'trade-licence-permits',
    nav: 'Trade licence and permits',
    card: 'Is the trade certificate enough, or do you need a licence, the crafts register or records?',
    title: 'Gewerbeschein 2026: which trade licence or permit you need',
    description: 'Gewerbeschein in English: check whether your trade needs a licence, the crafts register or a certificate of good conduct, and what the federal records cost.',
    h1: 'Gewerbeschein: is registering enough, or do you need more?',
    intro: 'A Gewerbeschein is the receipt for your trade registration; some trades also need a permit first. Choose your sector: the calculator shows whether a licence or an entry is needed before you start, and which records the office asks for.',
    resume: (H) => `“Gewerbeschein” is the everyday name for the certificate the trade office issues on your notice under s. 15 of the Trade Regulation Act. It is not a permit: for most activities you get it without any check. Trades that the act makes subject to a licence are different. Estate brokers and developers, insurance and investment intermediaries, credit brokers, security firms, auctioneers, pawnbrokers and gaming arcades may only work once the licence is granted. The authority checks reliability, financial situation and, for some, expertise and professional liability insurance. A licensed craft listed in Annex A of the Crafts Code needs an entry in the crafts register instead, usually with a master craftsman’s certificate. For supervised trades under s. 38 GewO the office checks after the notice. The certificate of good conduct costs ${H.eur(G(H).fuehrungszeugnis)}, the extract from the central trade register also ${H.eur(G(H).gewerbezentralregister)}; you apply for both at the Federal Office of Justice, also online with your ID card.`,
    body: (H) => `<h2>Gewerbeschein and permits: three levels of control</h2>
${H.table(['Level', 'Examples', 'When you may start'], [
  ['Notice only', 'Retail, online shop, consulting, agency', 'on the day of the notice'],
  ['Supervised (s. 38 GewO)', 'Used car dealers, detective agencies, locksmiths', 'after the notice; the office checks later'],
  ['Licence (ss. 30 ff. GewO)', 'Brokers, insurance intermediaries, security, pawnbrokers', 'only once licensed'],
], 'Classification under the Trade Regulation Act', ['l', 'l', 'l'])}
<p>The full list of sections is in the ${H.src('gewoIndex', 'table of contents of the act')}. Crafts follow ${H.src('hwoA', 'Annex A of the Crafts Code')}: anything listed there needs an entry in the crafts register of the chamber of crafts before the trade notice.</p>
<h2>What the records cost</h2>
<p>For licensed and supervised trades the office asks for a certificate of good conduct for submission to an authority and an extract from the central trade register. The fees are in the ${H.src('jvkostg', 'Judicial Administration Costs Act')}: ${H.eur(G(H).fuehrungszeugnis)} each. The licence has its own administrative fee, set by each state; we do not show it because it varies by authority and workload.</p>
<h2>Anti-money-laundering duties</h2>
<p>Brokers, goods dealers and some financial intermediaries are also obliged entities under the Money Laundering Act. Companies must also report to the transparency register under ${H.src('gwg20', 's. 20 GwG')}. That is separate from the trade licence.</p>
<p>The basic registration fee in your city is on ${H.a('kosten-gewerbeanmeldung', 'the fee calculator')}.</p>`,
    faqs: (H) => [
      { q: 'Can I apply for the licence together with the trade notice?', a: 'Yes, that is the usual route. Many offices accept the notice and the licence application together. In the licensed field you may only work once the decision has been issued, though. Allow several weeks, because the office obtains records from the federal office and the tax office.' },
      { q: 'How long is a certificate of good conduct valid for the trade office?', a: 'The law sets no period. Most authorities require the certificate to be no older than three months when submitted. So apply only once your licence application is ready. If you choose the version for authorities, the certificate goes straight to the office, not to you.' },
      { q: 'I am a craftswoman without a master’s certificate. Can I still start?', a: 'In a craft that is not subject to a licence, yes: the notice is enough, and the chamber of crafts lists you in a register. In a licensed craft under Annex A there are exceptions, for instance for experienced journeymen after six years in the trade. The chamber of crafts decides.' },
      { q: 'What happens if I work without a licence?', a: 'It is an administrative offence, in serious cases a criminal one. The office can prohibit and close the business. Contracts, for instance over a broker’s commission, may be open to challenge. Insurance intermediaries also may not charge commission without an entry in the intermediary register.' },
    ],
  },
});
