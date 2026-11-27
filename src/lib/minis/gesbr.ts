/** Page gesbr-gruenden : GesbR (aucune inscription) / OG-KG / Einzelunternehmer au Firmenbuch. */
import { atEintragung } from '../engine';
import { T, eur, type L, yesNoOpts } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'GesbR, OG oder Einzelunternehmen: was kostet der Eintrag?', 'GesbR, OG or sole trader: what does registration cost?'),
  cta: T(l, 'Doch eine GmbH in Österreich?', 'A GmbH in Austria instead?'),
  ensuite: { texte: T(l, 'Reichen Sie den Antrag auf Eintragung ins Firmenbuch mit notariell beglaubigten Unterschriften ein, am besten elektronisch (ohne Papierzuschlag).', 'File the company register application with notarially certified signatures, ideally electronically (no paper surcharge).') },
  exemple: T(l, 'Beispiel: elektronische Eingabe', 'Example: filed electronically'),
  inputs: [
    { id: 'form', label: T(l, 'Rechtsform', 'Legal form'), def: 0, choisir: T(l, 'Rechtsform wählen', 'Choose a legal form'), options: [{ value: '1', label: T(l, 'GesbR (Gesellschaft bürgerlichen Rechts)', 'GesbR (civil-law partnership)') }, { value: '2', label: T(l, 'OG oder KG', 'OG or KG') }, { value: '3', label: T(l, 'Einzelunternehmen im Firmenbuch', 'Sole trader on the company register') }] },
    { id: 'elektronisch', label: T(l, 'Elektronisch eingereicht?', 'Filed electronically?'), def: 1, options: yesNoOpts(l), showIf: (v) => v.form !== 1 },
  ],
  run: (v) => {
    const form = v.form === 2 ? 'og' : v.form === 3 ? 'einzel' : 'gesbr';
    const k = atEintragung(form, v.elektronisch === 1);
    return {
      head: [T(l, 'Gerichtsgebühren Firmenbuch', 'Company register court fees'), eur(k.summe, l)],
      rows: form === 'gesbr' ? [[T(l, 'Firmenbuch', 'Company register'), T(l, 'keine Eintragung möglich', 'cannot be registered')]] : [
        [T(l, 'Eintragungsgebühr', 'Registration fee'), eur(k.eintragung, l)],
        [T(l, 'Eingabengebühr', 'Filing fee'), eur(k.eingabe, l)],
      ],
      ensuite: form === 'gesbr' ? { texte: T(l, 'Eine GesbR wird nicht ins Firmenbuch eingetragen: es bleibt die Gewerbeanmeldung, die gebührenfrei ist.', 'A GesbR is not entered in the company register: only the trade registration remains, which is free.') } : undefined,
      alert: form === 'gesbr' ? T(l, 'Wächst das Unternehmen über die Schwelle der Rechnungslegungspflicht, muss die GesbR zur OG oder KG werden.', 'If the business grows past the accounting threshold, the GesbR must become an OG or KG.') : undefined,
      note: T(l, 'Ohne Beglaubigung der Unterschriften beim Notar und ohne Gewerbeanmeldung (die ist gebührenfrei).', 'Excludes notarial certification of signatures; trade registration itself is free.'),
      sources: T(l, 'ABGB §§ 1175, 1176; UGB §§ 8, 189; GGG Tarifpost 10; GewO 1994 § 333a.', 'Civil Code ss. 1175, 1176; Business Code ss. 8, 189; Court Fees Act tariff item 10; Trade Act s. 333a.'),
    };
  },
});
