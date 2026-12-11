/** Page nebenberuflich-selbststaendig : hauptberuflich pour la GKV ? (§ 5 Abs. 5 SGB V, Hinweise GKV-SV 2019). */
import { hauptberuflich, DE } from '../engine';
import { T, eur, type L, yesNoOpts } from './_kit';

const JAHRE = [2026, 2027].map((j) => ({ value: String(j), label: String(j) }));
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bleibt meine Selbstständigkeit nebenberuflich?', 'Does my self-employment stay part-time?'),
  cta: T(l, 'Nebengewerbe anmelden', 'Register a side business'),
  ensuite: { texte: T(l, 'Teilen Sie Ihrer Krankenkasse die Selbstständigkeit sofort mit; sie entscheidet über die Einstufung.', 'Tell your health insurer about the self-employment straight away; it decides how you are classified.') },
  exemple: (v) => T(l, `Beispiel: Job ${v.stundenJob} Stunden mit ${eur(v.lohn, l)} brutto, daneben ${v.stundenSelbst} Stunden selbstständig`, `Example: job of ${v.stundenJob} hours paying ${eur(v.lohn, l)} gross, plus ${v.stundenSelbst} hours self-employed`),
  inputs: [
    { id: 'jahr', label: T(l, 'Jahr', 'Year'), def: 2027, options: JAHRE },
    { id: 'stundenJob', label: T(l, 'Stunden pro Woche im Angestelltenjob (0 = kein Job)', 'Hours per week in your job (0 = no job)'), def: 30, max: 80 },
    { id: 'lohn', label: T(l, 'Bruttolohn im Monat', 'Gross monthly pay'), def: 2800, unit: '€', max: 1000000 }, // toujours affiché : il disparaissait dès qu'on vidait les heures pour les retaper
    { id: 'stundenSelbst', label: T(l, 'Stunden pro Woche selbstständig', 'Hours per week self-employed'), def: 10, max: 100 },
    { id: 'einkommen', label: T(l, 'Gewinn aus der Selbstständigkeit im Monat', 'Monthly profit from self-employment'), def: 800, unit: '€', max: 1000000, showIf: (v) => v.stundenJob === 0 },
    { id: 'mitarbeiter', label: T(l, 'Beschäftigen Sie jemanden über einen Minijob hinaus?', 'Do you employ anyone beyond a mini-job?'), def: 0, options: yesNoOpts(l), avance: true, decisif: true },
  ],
  run: (v) => {
    const r = hauptberuflich({ stundenSelbst: v.stundenSelbst, einkommenSelbstMonat: v.einkommen, stundenJob: v.stundenJob, lohnMonat: v.lohn, vollzeitJob: false, mitarbeiter: v.mitarbeiter === 1, jahr: v.jahr });
    const head = { ja: T(l, 'Hauptberuflich selbstständig', 'Main occupation: self-employed'), nein: T(l, 'Nebenberuflich', 'Part-time'), pruefung: T(l, 'Einzelfall: Kasse prüft', 'Case by case: insurer decides'), vermutung: T(l, 'Vermutet hauptberuflich', 'Presumed main occupation') }[r.ergebnis];
    const grund = { mitarbeiter: T(l, 'Sie beschäftigen jemanden mehr als geringfügig: das Gesetz vermutet Hauptberuflichkeit (widerlegbar).', 'You employ someone beyond a mini-job: the law presumes it is your main occupation (rebuttable).'), vollzeit: '', jobUeber20: T(l, `Job über 20 Stunden und Lohn über ${eur(r.grenze, l, 2)}: daneben bleibt kein Raum für Hauptberuflichkeit.`, `Job over 20 hours and pay over ${eur(r.grenze, l, 2)}: no room left for a main self-employment.`), jobKlein: T(l, `Job bis 20 Stunden und Lohn bis ${eur(r.grenze, l, 2)}: die Selbstständigkeit gilt als Hauptberuf.`, `Job up to 20 hours and pay up to ${eur(r.grenze, l, 2)}: self-employment counts as your main occupation.`), gemischt: T(l, 'Stunden und Lohn zeigen in verschiedene Richtungen: die Kasse wägt Zeit und Einkommen ab.', 'Hours and pay point different ways: the insurer weighs time and income.'), ueber30: T(l, `Über 30 Stunden: hauptberuflich, wenn der Gewinn ${eur(r.grenze, l, 2)} im Monat übersteigt.`, `Over 30 hours: main occupation if profit exceeds ${eur(r.grenze, l, 2)} a month.`), zwischen: T(l, `20 bis 30 Stunden: hauptberuflich, wenn der Gewinn ${eur(r.grenze, l, 2)} im Monat übersteigt.`, `20 to 30 hours: main occupation if profit exceeds ${eur(r.grenze, l, 2)} a month.`), bis20: T(l, `Bis 20 Stunden: nicht hauptberuflich, außer der Gewinn übersteigt ${eur(r.grenze, l, 2)} im Monat.`, `Up to 20 hours: not the main occupation unless profit exceeds ${eur(r.grenze, l, 2)} a month.`) }[r.grund];
    // Étape suivante par issue, tirée de la page (§ 5 Abs. 5 SGB V, Hinweise GKV-SV) : la Kasse décide dans tous les cas.
    const ensuite = r.ergebnis === 'nein'
      ? { texte: T(l, 'Melden Sie die Selbstständigkeit Ihrer Krankenkasse, sobald Sie starten: Sie bleiben über den Job versichert, die Kasse schickt einen Fragebogen.', 'Tell your health insurer about the self-employment as soon as you start: you stay covered through your job, and the insurer sends a questionnaire.') }
      : r.ergebnis === 'pruefung'
        ? { texte: T(l, 'Melden Sie die Selbstständigkeit Ihrer Krankenkasse, sobald Sie starten, und beantworten Sie ihren Fragebogen zu Stunden und Einkommen: danach entscheidet sie.', 'Tell your health insurer about the self-employment as soon as you start and answer its questionnaire on hours and income: it decides after that.') }
        : { texte: T(l, 'Melden Sie die Selbstständigkeit Ihrer Krankenkasse, sobald Sie starten, und wählen Sie: freiwillig gesetzlich oder privat versichert.', 'Tell your health insurer about the self-employment as soon as you start, and choose: voluntary statutory or private cover.') };
    return {
      verdict: true,
      ton: ({ ja: 'defavorable', nein: 'favorable', pruefung: 'attention', vermutung: 'attention' } as const)[r.ergebnis],
      reponse: head,
      ensuite,
      head: [T(l, 'Folge für die Krankenversicherung', 'Consequence for health insurance'), r.ergebnis === 'nein' ? T(l, 'Versicherung über den Job bleibt, kein eigener Beitrag auf den Gewinn', 'Cover through your job stays; no separate contribution on profit') : T(l, 'Eigene Versicherung als Selbstständige, Beitrag auf den Gewinn', 'Own cover as a self-employed person, contributions on profit')],
      rows: [[T(l, 'Warum', 'Why'), grund]],
      note: T(l, `Monatliche Bezugsgröße 2026: ${eur(DE.gkv.bezugsgroesseMonat, l)}; 2027: ${eur(DE.gkv.bezugsgroesseMonat2027, l)} im Monat (vom Bundesrat am 20.11.2026 gebilligt, gilt ab 1.1.2027). Gerechnet mit ${v.jahr}.`, `Monthly reference value 2026: ${eur(DE.gkv.bezugsgroesseMonat, l)}; 2027: ${eur(DE.gkv.bezugsgroesseMonat2027, l)} a month (approved by the Bundesrat on 20 Nov 2026, applies from 1 Jan 2027). Calculated for ${v.jahr}.`),
      sources: T(l, '§ 5 Abs. 5 SGB V; Grundsätzliche Hinweise des GKV-Spitzenverbands vom 20.3.2019; § 1 SVBezGrV 2026 und § 1 SV-Rechengrößenverordnung 2027.', 's. 5(5) SGB V; health insurers’ federal guidance of 20 Mar 2019; reference value ordinances 2026 and 2027.'),
    };
  },
});
